#!/usr/bin/env bash
# Pilot Wonen/betaalbaarheid-huur, ronde 2: van inventaristoets tot doorrekening, zonder tussenkomst.
# Stopt met een melding bij elke onverwachte uitkomst. Log: onderzoek/runner/pilot-ronde2.log
set -uo pipefail

REPO=/data/jgharmsma/projects/politiek-correct
BLIND=/data/jgharmsma/projects/politiek-correct-blind
D=$REPO/onderzoek/wonen/betaalbaarheid-huur
API=http://127.0.0.1:3015/v1
TOK=/data/jgharmsma/specialist-runner/token
LOG=$REPO/onderzoek/runner/pilot-ronde2.log
cd "$REPO" || exit 1

log() { echo "$(date '+%F %H:%M') $*" | tee -a "$LOG"; }
stop() { log "GESTOPT: $*"; exit 1; }
auth() { echo "Authorization: Bearer $(cat "$TOK")"; }
status() { curl -s "$API/tasks/$1" -H "$(auth)" | python3 -c 'import sys,json; print(json.load(sys.stdin)["task"]["status"])'; }
taak_op_titel() {
  curl -s "$API/tasks?limit=50" -H "$(auth)" | python3 -c '
import sys,json
t=[x for x in json.load(sys.stdin)["tasks"] if x["title"]==sys.argv[1] and x["status"]!="cancelled"]
print(t[0]["id"] if t else "")' "$1"
}
wacht() {
  local id=$1 s
  while true; do
    s=$(status "$id")
    case "$s" in succeeded) return 0 ;; failed|cancelled) stop "taak $id eindigde met $s" ;; esac
    sleep 60
  done
}
start() {
  curl -s -X POST "$API/tasks" -H "$(auth)" -H "Content-Type: application/json" -d "$1" |
    python3 -c 'import sys,json; d=json.load(sys.stdin); print(d.get("id") or "")'
}
merge() { git merge -q --no-edit "task/$1" || { git merge --abort; stop "mergeconflict met task/$1"; }; git push -q; }

# 1. Toets inventaris afwachten
id=""
for i in $(seq 1 30); do id=$(taak_op_titel "PolitiekCorrect: toets inventaris pilot v2 ronde 2"); [ -n "$id" ] && break; sleep 30; done
[ -n "$id" ] || stop "toets inventaris niet gevonden"
log "wacht op toets inventaris ($id)"
wacht "$id"; merge "$id"
st=$(python3 -c "import json; print(json.load(open('$D/inventaris.json'))['status'])")
[ "$st" = goedgekeurd ] || stop "inventaris is $st (zie $D/inventaris.toets.md)"
log "inventaris goedgekeurd"

# 2. Nieuw sjabloon via Codex
mkdir -p "$D/ronde-1"
git mv -k "$D"/scoring-*.json "$D"/bronnen-scoring-*.json "$D"/dossier.json "$D"/resultaat.json "$D"/sjabloon.json "$D"/sjabloon-sleutel.json "$D"/spiegel.json "$D/ronde-1/" 2>/dev/null
git commit -qm "Pilot ronde 1 bewaard in ronde-1/" && git push -q
id=$(start "$(cat onderzoek/runner/2026-10-31-pilot-sjabloon.jsonl)"); [ -n "$id" ] || stop "sjabloontaak niet gestart"
log "sjabloon via Codex ($id)"; wacht "$id"; merge "$id"
python3 - "$D" <<'EOF' || stop "sjablooncontrole mislukt (zie log hierboven)"
import json,sys
D=sys.argv[1]
s=json.load(open(f'{D}/sjabloon.json')); k=json.load(open(f'{D}/sjabloon-sleutel.json'))
ids={m['id'] for m in s['maatregelen']}
weg=[x for x in k if x not in ids]
for x in weg: k.pop(x)
json.dump(k,open(f'{D}/sjabloon-sleutel.json','w'),ensure_ascii=False,indent=2)
t=json.dumps(s,ensure_ascii=False).lower()
verboden=['kabinet','coalitie','regering','huidig beleid','voorstel van','vvd','pvv','d66','cda','pvdd','denk','bbb','ja21','volt','groenlinks','pvda','fvd','sgp','christenunie','50plus','cpb','pbl','ibo','duitsland','berlijn','finland','san francisco','woeker','uitbuit','betutteling','coalitieakkoord','partij','motie','"m-']
lek=[w for w in verboden if w in t]
print('sjabloon',len(ids),'maatregelen; niet scorebaar uit sleutel:',weg,'; lekken:',lek)
sys.exit(1 if lek or ids-set(k) else 0)
EOF
git add "$D" && git commit -qm "Pilot ronde 2: sjabloon-sleutel opgeschoond" -q; git push -q
log "sjabloon gecontroleerd"

# 3. Blinde repo bijwerken
cp docs/methodiek.md docs/bronarchitectuur.md "$BLIND/docs/" && cp "$D/sjabloon.json" "$BLIND/"
python3 - "$BLIND" <<'EOF'
import json,sys
B=sys.argv[1]; R='/data/jgharmsma/projects/politiek-correct'
k=json.load(open(f'{R}/onderzoek/wonen/kader.json')); st=[s for s in k['subthemas'] if s['id']=='betaalbaarheid-huur'][0]
json.dump({"thema":"wonen","subthema":st['id'],"naam":st.get('naam'),"huishoudens":k.get('huishoudens'),"groepsindeling":k.get('groepsindeling'),"subdoelen":st['subdoelen']},open(f'{B}/kader-subthema.json','w'),ensure_ascii=False,indent=2)
r=open(f'{R}/onderzoek/README.md').read(); a=r.index("## scoring-n.json"); b=r.index("## dossier.json")
o=open(f'{R}/.claude/agents/pc-onderzoeker.md').read()
sc=o[o.index("**scoren**"):o.index("**spiegel**")]; les=o[o.index("## Lessen uit eerdere toetsrondes"):o.index("## Regels")]; regels=o[o.index("## Regels"):o.index("## Oplevering")]
open(f'{B}/OPDRACHT.md','w').write("# Blind beoordelen: werkwijze\n\nJe beoordeelt de maatregelen in `sjabloon.json` voor het subthema in `kader-subthema.json`. Je weet niet van wie de maatregelen komen of welke huidig beleid zijn, en dat hoort zo: zoek dat ook niet op. Beoordeel alleen het effect.\n\nLees `docs/methodiek.md` (vooral 4.4, 5.3, 5.4, 5.5 en hoofdstuk 11, punt 41: zoek eerst gekwantificeerde effecten) en `docs/bronarchitectuur.md`.\n\n## Modus scoren\n\n"+sc+"\n"+les+"\n"+regels+"\n## Uitvoerformaat\n\n"+r[a:b].replace('"m-..."','"S.."')+"\nBronnen: geef per bronverwijzing een object {id, citaat, vindplaats} en zet de bronnen zelf in `bronnen-scoring-<run>.json` (formaat: {\"bronnen\":[{id,titel,url,uitgever,datum,categorie,type,betrouwbaarheid,gecontroleerd}]}) met ID's SCR-<run>-nnn.\n")
EOF
(cd "$BLIND" && git add -A && git -c user.name="Jaap Harmsma" -c user.email="jaap@harmsma.nl" commit -qm "Blind pakket pilot ronde 2") || stop "blinde repo niet bijgewerkt"
log "blinde repo bijgewerkt"

# 4. Vier blinde runs (Grok)
python3 - "$D" > onderzoek/runner/2026-10-31-pilot-ronde2-scoren.jsonl <<'EOF'
import json,sys
sp=json.load(open(f'{sys.argv[1]}/spiegel.json'))['maatregelen']
basis="""Je bent pc-onderzoeker van PolitiekCorrect in modus scoren. Lees en volg OPDRACHT.md in deze repo volledig, met docs/methodiek.md (v1.4) en docs/bronarchitectuur.md. Beoordeel alle maatregelen in sjabloon.json voor het subthema in kader-subthema.json. Zoek per maatregel eerst een gekwantificeerd effect (direct gemeten of afgeleid uit doorrekeningen van planbureaus, IBO-fiches, evaluaties of studies met elasticiteiten); gebruik indicatief alleen als er aantoonbaar geen bruikbare bron is en noem dan welke bronnen je zocht.
{extra}
Schrijf {bestand} en bronnen-scoring-{run}.json (bron-ID's SCR-{run}-nnn) in de root van deze repo, exact in het formaat van OPDRACHT.md, met run.nummer {run}, run.soort {soort} en run.model ingevuld. Elke bronverwijzing heeft id, letterlijk citaat en vindplaats; open elke bron zelf; zoeken via de lokale SearXNG (curl -s 'https://search.lan/search?q=<zoekterm>&format=json'). Zoek niet op wie een maatregel voorstelt of of het huidig beleid is. Commit je werk. Rapporteer kort hoeveel effecten gekwantificeerd en hoeveel indicatief zijn."""
R="/data/jgharmsma/projects/politiek-correct-blind"
for n in (1,2,3):
    print(json.dumps({"template":"research","researcher":"harvey","title":f"PolitiekCorrect: blind scoren pilot ronde 2 run {n}","repo":R,"goal":basis.format(extra="Dit is een van meerdere onafhankelijke runs; werk volledig zelfstandig.",bestand=f"scoring-{n}.json",run=n,soort="normaal")},ensure_ascii=False))
extra="Dit is de spiegelrun (methodiek 8.4). Gebruik voor deze vier maatregelen de onderstaande formulering in plaats van die in sjabloon.json; instrument, omvang en kosten zijn gelijk. Scoor ALLE maatregelen.\n"+json.dumps([{k:v for k,v in m.items() if k!='codering'} for m in sp],ensure_ascii=False)
print(json.dumps({"template":"research","researcher":"harvey","title":"PolitiekCorrect: blind scoren pilot ronde 2 spiegel","repo":R,"goal":basis.format(extra=extra,bestand="scoring-spiegel.json",run="S",soort="spiegel")},ensure_ascii=False))
EOF
git add onderzoek/runner/2026-10-31-pilot-ronde2-scoren.jsonl && git commit -qm "Wachtrij pilot ronde 2 scoren" -q; git push -q
scripts/runner.sh doorstuur onderzoek/runner/2026-10-31-pilot-ronde2-scoren.jsonl >/dev/null || stop "doorsturen scoren mislukt"
declare -A RUN
for n in 1 2 3 spiegel; do
  titel="PolitiekCorrect: blind scoren pilot ronde 2 run $n"; [ $n = spiegel ] && titel="PolitiekCorrect: blind scoren pilot ronde 2 spiegel"
  RUN[$n]=$(taak_op_titel "$titel"); [ -n "${RUN[$n]}" ] || stop "scoringstaak $n niet gevonden"
done
log "scoren loopt: ${RUN[1]} ${RUN[2]} ${RUN[3]} ${RUN[spiegel]}"
for n in 1 2 3 spiegel; do wacht "${RUN[$n]}"; done
for n in 1 2 3 spiegel; do
  b=$n; [ $n = spiegel ] && b=S
  git -C "$BLIND" show "task/${RUN[$n]}:scoring-$n.json" > "$D/scoring-$n.json" || stop "scoring-$n.json ontbreekt"
  git -C "$BLIND" show "task/${RUN[$n]}:bronnen-scoring-$b.json" > "$D/bronnen-scoring-$b.json" || stop "bronnen-scoring-$b.json ontbreekt"
done
log "vier runs binnen"

# 5. Dossier en doorrekening
python3 - "$D" <<'EOF' || stop "dossier samenstellen mislukt"
import json,sys
D=sys.argv[1]
k=json.load(open(f'{D}/sjabloon-sleutel.json')); inv=json.load(open(f'{D}/inventaris.json')); inm={m['id']:m for m in inv['maatregelen']}
def band(x):
    if not x or x.get('mlnPerJaar') is None: return None
    w=x['mlnPerJaar']; return {"waarde":w,"laag":x.get('laag') if x.get('laag') is not None else w,"hoog":x.get('hoog') if x.get('hoog') is not None else w}
sc=set(k.values()); onb=[]; ms=[]
for mid in sorted(sc):
    m=inm[mid]; kb=band(m.get('kosten'))
    if kb is None: onb.append(mid); kb={"waarde":0,"laag":0,"hoog":0}
    ms.append({"id":mid,"naam":m.get('naam'),"onderdeelHuidigBeleid":bool(m.get('onderdeelHuidigBeleid')),"kosten":kb,"budgettair":band(m.get('budgettair')),"herkomst":m.get('herkomst',[])})
runs=[]; soorten={}
for f in ['scoring-1.json','scoring-2.json','scoring-3.json','scoring-spiegel.json']:
    r=json.load(open(f'{D}/{f}'))
    for m in r['maatregelen']:
        m['id']=k[m['id']]
        for o in m.get('overlapMet') or []: o['maatregel']=k.get(o.get('maatregel'),o.get('maatregel'))
        m['conflicteertMet']=[k.get(c,c) for c in m.get('conflicteertMet') or []]
        for e in m.get('effecten',[]): soorten[e.get('soort')]=soorten.get(e.get('soort'),0)+1
    runs.append(r)
pak=[{"id":p['id'],"maatregelIds":[x for x in p['maatregelIds'] if x in sc]} for p in inv.get('pakketten',[])]
json.dump({"thema":"wonen","subthema":"betaalbaarheid-huur","versie":2,"status":"concept","peildatum":"2026-10-31","toelichting":"Pilot ronde 2, samengesteld door scripts/pilot-ronde2.sh.","kostenOnbekend":onb,"maatregelen":ms,"scoringen":runs,"pakketten":pak},open(f'{D}/dossier.json','w'),ensure_ascii=False,indent=2)
print('effectsoorten', soorten, '| kosten onbekend', len(onb))
EOF
npm run -s reken -- wonen --concept 2>&1 | tee -a "$LOG"
git add onderzoek && git commit -qm "Pilot betaalbaarheid-huur ronde 2: vier blinde runs, dossier en doorrekening (concept)" && git push -q
log "KLAAR: pilot ronde 2 doorgerekend"

import type { Metadata } from "next";
import { getHomepageThemas } from "@/lib/data";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";
import { HomePage } from "./components/home/HomePage";

export const metadata: Metadata = {
  title: {
    absolute: `${SITE_NAME}: AI doorrekent beleid per belangengroep`,
  },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
};

export default function Page() {
  const themas = getHomepageThemas();
  return <HomePage themas={themas} />;
}

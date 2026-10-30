import { getHomepageThemas } from "@/lib/data";
import { HomePage } from "./components/home/HomePage";

export default function Page() {
  const themas = getHomepageThemas();
  return <HomePage themas={themas} />;
}

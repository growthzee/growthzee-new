import GrowthHome from "@/components/home/GrowthHome";
import { buildMetadata, pageSeo } from "@/lib/seo";

export const metadata = buildMetadata(pageSeo.home);

export default function Home() {
  return <GrowthHome />;
}

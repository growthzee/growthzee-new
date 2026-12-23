import type { ReactNode } from "react";
import { buildMetadata, pageSeo } from "@/lib/seo";

export const metadata = buildMetadata(pageSeo.packages);

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}

import type { Metadata } from "next";
import { AdminClient } from "./AdminClient";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import {
  getEngines,
  getFaults,
  getGenerations,
  getModels,
} from "@/lib/data";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Administration",
  description: "Back-office Volrix",
  path: "/admin",
  noIndex: true,
});

export default function AdminPage() {
  return (
    <div className="container-page py-10">
      <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Admin" }]} />
      <AdminClient
        generations={getGenerations()}
        engines={getEngines()}
        models={getModels()}
        faults={getFaults()}
      />
    </div>
  );
}

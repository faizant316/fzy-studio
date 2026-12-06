import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { BREAKDOWNS, STUDIO } from "@/components/packages/data";
import PackagesDoc from "@/components/packages/PackagesDoc";
import Toolbar from "@/components/packages/Toolbar";
import "../packages.css";

// Package breakdowns for clients live at /packages/<slug>. Unlisted: nothing on
// the site links here, and search engines are told to stay out.

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(BREAKDOWNS).map((slug) => ({ slug }));
}

export const viewport: Viewport = { themeColor: "#f2f1ed" };

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const b = BREAKDOWNS[params.slug];
  if (!b) return {};
  const title = `Website packages · ${b.client.business} · ${STUDIO.name}`;
  const description = `Every package, laid out side by side for ${b.client.business}.`;
  return {
    title: { absolute: title },
    description,
    robots: { index: false, follow: false },
    openGraph: { title: `Website packages for ${b.client.business}`, description, type: "website", url: `/packages/${b.slug}` },
    twitter: { card: "summary_large_image", title: `Website packages for ${b.client.business}`, description },
  };
}

export default function PackagesPage({ params }: { params: { slug: string } }) {
  const b = BREAKDOWNS[params.slug];
  if (!b) notFound();
  return (
    <div className="fzp">
      <Toolbar client={b.client.business} />
      <main className="fzp-main">
        <PackagesDoc b={b} />
      </main>
    </div>
  );
}

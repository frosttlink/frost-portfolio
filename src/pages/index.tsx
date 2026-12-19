import Head from "next/head";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { ClassicHome } from "@/components/classic/home";
import { useI18n } from "@/components/language-context";
import { ModernHome } from "@/components/modern/home";

type Layout = "modern" | "classic";

export default function Home() {
  const router = useRouter();
  const { t } = useI18n();
  const [layout, setLayout] = useState<Layout>("modern");

  useEffect(() => {
    if (router.query.layout === "classic" || router.query.layout === "modern") {
      setLayout(router.query.layout);
    } else {
      setLayout("modern");
    }
  }, [router.query.layout]);

  return (
    <>
      <Head>
        <title>{t.meta.title}</title>
        <meta name="description" content={t.meta.description} />
        <meta property="og:title" content={t.meta.title} />
        <meta property="og:description" content={t.meta.ogDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://github.com/frosttlink.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <meta name="theme-color" content="#09090b" />
      </Head>

      {layout === "classic" ? <ClassicHome /> : <ModernHome />}
    </>
  );
}

import type { Metadata } from 'next';
import { loadLanguageDocument, loadSiteConfig } from '@/lib/content';
import { getUiLabels } from '@/lib/ui-strings';
import Active4thPortal from '@/components/Active4thPortal';

export const dynamicParams = false;

export function generateStaticParams() {
  const config = loadSiteConfig();
  return config.languages.map((lang) => ({
    lang: lang.code,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const { doc } = loadLanguageDocument(lang);
  const title = `${doc.brandTitle} — ${doc.heroSubtitle}`;
  const description = doc.mission.replace(/\*\*([^*]+)\*\*/g, '$1').slice(0, 160);

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default async function LocalizedPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const { config, doc } = loadLanguageDocument(lang);
  const ui = getUiLabels(doc.lang.code, doc.lang.ui);

  return <Active4thPortal config={config} doc={doc} ui={ui} />;
}

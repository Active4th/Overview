import type { Metadata } from 'next';
import { loadLanguageDocument, loadSiteConfig } from '@/lib/content';
import { getUiLabels } from '@/lib/ui-strings';
import Active4thPortal from '@/components/Active4thPortal';

export function generateMetadata(): Metadata {
  const config = loadSiteConfig();
  const { doc } = loadLanguageDocument(config.defaultLang);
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

export default function HomePage() {
  const config = loadSiteConfig();
  const { doc } = loadLanguageDocument(config.defaultLang);
  const ui = getUiLabels(doc.lang.code, doc.lang.ui);

  return <Active4thPortal config={config} doc={doc} ui={ui} />;
}

import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Active4th — Active Force Ecosystem',
  description:
    'International educational and research ecosystem uniting school, university, and industry via Research-Based Education (RBE = RBT + RBL) and agentic AI.',
  openGraph: {
    title: 'Active4th — Active Force Ecosystem',
    description:
      'International educational and research ecosystem and four cooperation projects: WTiM, Virtual Productions (VP), EcoSolver, SuperMAN.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Active4th — Active Force Ecosystem',
    description:
      'International educational and research ecosystem and four cooperation projects.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Manrope:wght@400;500;600;700&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;0,8..60,700;1,8..60,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="bg-[#FBF9F5] text-[#1C1917] font-sans antialiased selection:bg-[#1B4965]/15 selection:text-[#1B4965]"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}

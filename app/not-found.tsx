import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#FBF9F5] text-[#1C1917] flex items-center justify-center px-6">
      <div className="max-w-md w-full bg-white border border-[#E5E0D8] rounded-xl p-8 space-y-4 text-center">
        <p className="text-xs font-mono uppercase tracking-widest text-[#57534E]">
          404 · Active4th
        </p>
        <h1 className="font-serif text-3xl font-semibold text-[#1C1917]">
          Page not found
        </h1>
        <p className="text-sm text-[#57534E]">
          The requested page or language route does not exist.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#1C1917] text-[#FBF9F5] text-sm font-semibold hover:bg-[#1B4965] transition-colors"
          >
            Return to Active4th Home
          </Link>
        </div>
      </div>
    </main>
  );
}

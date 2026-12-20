import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[80svh] max-w-[1400px] flex-col justify-center px-5 pt-28 sm:px-8">
      <p className="label text-accent">404 · route not found</p>
      <h1 className="display mt-6 text-[clamp(3rem,10vw,8rem)]">
        This request <span className="text-outline">timed out.</span>
      </h1>
      <p className="mt-6 max-w-[32rem] text-lg text-muted">
        The page you&apos;re looking for doesn&apos;t exist, or it moved when this site was rebuilt.
      </p>
      <pre className="mt-8 w-fit rounded-xl border border-line bg-bg-2 px-4 py-3 font-mono text-xs text-muted">
        <span className="text-signal">GET</span> {"<this url>"} → <span className="text-accent">404</span> · retrying via /
      </pre>
      <Link
        href="/"
        className="mt-10 w-fit rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-accent-ink transition-transform hover:-translate-y-0.5"
      >
        Back to the homepage
      </Link>
    </section>
  );
}

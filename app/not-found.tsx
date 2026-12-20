import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="hero-bg grid min-h-screen place-items-center px-5 text-center">
      <div>
        <p className="font-display text-gradient text-8xl font-bold">404</p>
        <p className="mt-3 text-lg">This page doesn&apos;t exist, or it has moved.</p>
        <Link href="/" className="btn mt-8">Back home</Link>
      </div>
    </main>
  );
}

import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 text-center lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-wide text-secondary">Error 404</p>
      <h1 className="mt-2 font-display text-4xl">This page doesn't exist</h1>
      <p className="mt-4 text-muted">The link may be old, or the page may have moved.</p>
      <Link to="/" className="mt-8 inline-block font-semibold text-primary underline underline-offset-4">
        Back to the home page
      </Link>
    </section>
  );
}

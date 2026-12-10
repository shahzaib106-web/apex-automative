'use client';
export default function ErrorPage({ reset }: {
    error: Error;
    reset: () => void;
}) { return <div className="shell section-space"><h1>Something went wrong</h1><p className="mt-4">Please try again.</p><button className="mt-5 bg-accent text-white rounded px-5 py-3" onClick={reset}>Try again</button></div>; }

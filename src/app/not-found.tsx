import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-3xl font-semibold text-gradient-title">
        Page not found
      </h1>
      <p className="max-w-xl text-sm text-slate-600">
        The page you&apos;re looking for doesn&apos;t exist or moved. Head back to
        GraphAI to continue exploring.
      </p>
      <Link
        href="/"
        className="rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
      >
        Return home
      </Link>
    </div>
  );
}

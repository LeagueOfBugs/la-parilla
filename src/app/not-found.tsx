import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 pt-20">
      <div className="max-w-md w-full">
        <div className="text-center space-y-6">
          <div className="space-y-2">
            <h1 className="text-7xl font-light text-muted-foreground/30 font-heading">
              404
            </h1>
            <div className="h-0.5 w-16 bg-border mx-auto" />
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-medium text-foreground font-heading">
              Page Not Found
            </h2>
            <p className="text-muted-foreground leading-relaxed font-body">
              The page you&apos;re looking for could not be found.
            </p>
          </div>

          <div className="pt-6">
            <Link
              href="/"
              className="inline-flex items-center px-6 py-3 text-sm font-medium text-foreground bg-secondary border border-border rounded-sm hover:bg-secondary/80 transition-colors font-body uppercase tracking-wide"
            >
              Go Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

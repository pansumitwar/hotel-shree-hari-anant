import Link from "next/link";
import { Logo } from "@/components/Logo";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 bg-cream text-center">
      <Logo variant="icon" size="lg" showWordmark={false} linkToHome className="mb-8" />
      <p className="text-saffron text-xs tracking-[0.3em] uppercase mb-4">404</p>
      <h1 className="font-display text-4xl text-midnight mb-4">Page Not Found</h1>
      <p className="text-warm-gray mb-8 max-w-md">
        The path you sought has wandered from the trail. Return to our home in
        Badrinath.
      </p>
      <Link
        href="/"
        className="bg-midnight text-cream px-8 py-3 text-sm uppercase tracking-wide font-semibold hover:bg-midnight-light"
      >
        Back to Home
      </Link>
    </div>
  );
}

import Link from "next/link";
import ThemeToggleButton from "@/components/ThemeToggleButton";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background flex">
      {/* Left — branding panel (hidden on mobile) */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary flex-col justify-between p-12 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full border border-gold/20" />
        <div className="absolute -bottom-32 -right-16 w-96 h-96 rounded-full border border-gold/10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-gold/15" />

        <Link href="/" className="relative z-10">
          <span className="text-primary-foreground font-heading text-2xl tracking-widest uppercase">
            Everywear
          </span>
        </Link>

        <div className="relative z-10 space-y-4">
          <div className="w-12 h-px bg-gold" />
          <h2 className="font-heading text-5xl text-primary-foreground leading-tight">
            Luxury <br />
            Redefined.
          </h2>
          <p className="text-primary-foreground/60 text-base max-w-xs leading-relaxed">
            Discover curated collections crafted for those who appreciate the
            finest in fashion.
          </p>
        </div>

        <p className="relative z-10 text-primary-foreground/30 text-xs tracking-widest uppercase">
          © {new Date().getFullYear()} Everywear Bangladesh Ltd.
        </p>
      </div>

      {/* Right — auth form */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        {/* Mobile logo */}
        <Link href="/" className="lg:hidden mb-10">
          <span className="font-heading text-2xl tracking-widest uppercase text-foreground">
            Everywear
          </span>
        </Link>

        <div className="w-full max-w-md">{children}</div>
      </div>

      <ThemeToggleButton />
    </div>
  );
}

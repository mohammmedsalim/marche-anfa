interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

export function Logo({ className = "", showText = true, size = "md" }: LogoProps) {
  const sizes = { sm: 32, md: 40, lg: 56 };
  const dim = sizes[size];

  return (
    <div className={`flex items-center gap-2.5 ${className}`} aria-label="Marché Anfa">
      <svg
        width={dim}
        height={dim}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="14" className="fill-anfa-green" />
        <path
          d="M32 10C24 10 18 16 18 24C18 32 32 48 32 48C32 48 46 32 46 24C46 16 40 10 32 10Z"
          className="fill-gold"
        />
        <circle cx="32" cy="24" r="6" className="fill-anfa-red" />
        <path
          d="M14 52H50"
          stroke="#D4AF37"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M20 52V46M28 52V44M36 52V46M44 52V44"
          stroke="#D4AF37"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className="font-bold tracking-tight text-anfa-green dark:text-white">
            Marché Anfa
          </span>
          <span className="text-[10px] font-medium uppercase tracking-widest text-gold">
            Halal · Montréal
          </span>
        </div>
      )}
    </div>
  );
}

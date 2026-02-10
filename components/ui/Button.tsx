interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
  className?: string;
  onClick?: () => void;
}

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center rounded-full font-semibold transition-all duration-300 hover:scale-[1.02] cursor-pointer";

  const variants = {
    primary:
      "bg-primary-600 text-white px-8 py-4 text-lg shadow-lg hover:bg-primary-700 hover:shadow-xl",
    secondary:
      "bg-white text-primary-600 border-2 border-primary-600 px-8 py-4 text-lg hover:bg-primary-50",
  };

  const styles = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={styles} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={styles} {...props}>
      {children}
    </button>
  );
}

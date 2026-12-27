interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  onClick?: () => void;
}

const Button = ({
  children,
  variant = "primary",
  onClick,
}: ButtonProps) => {
  const baseStyles =
    "inline-flex items-center justify-center px-6 py-3 rounded-button font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5";

  const variants = {
    primary:
      "bg-primary text-white hover:bg-primary-dark",

    secondary:
      "bg-secondary text-white hover:bg-secondary-dark",
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]}`}
    >
      {children}
    </button>
  );
};

export default Button;
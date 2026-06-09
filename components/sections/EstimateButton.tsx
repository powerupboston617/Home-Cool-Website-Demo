"use client";

interface EstimateButtonProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
}

export default function EstimateButton({ children, title, className }: EstimateButtonProps) {
  const handleClick = () => {
    window.dispatchEvent(
      new CustomEvent("open-estimate", { detail: title ? { title } : undefined })
    );
  };

  return (
    <button onClick={handleClick} className={className}>
      {children}
    </button>
  );
}

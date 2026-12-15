import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  type = 'button',
  showArrow = true,
  className = '',
  ariaLabel,
}) {
  const variantClass =
    variant === 'primary'
      ? 'btn-primary'
      : variant === 'light'
      ? 'inline-flex items-center justify-center gap-2.5 rounded-[10px] bg-white px-6 py-3.5 font-heading text-[15px] font-semibold text-[#23483D] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FAF9F5] hover:shadow-lg'
      : variant === 'outline-light'
      ? 'inline-flex items-center justify-center gap-2.5 rounded-[10px] border border-white/50 bg-transparent px-6 py-3.5 font-heading text-[15px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white/10'
      : 'btn-secondary';

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover/btn:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        className={`group/btn ${variantClass} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`group/btn ${variantClass} ${className}`}
    >
      {content}
    </button>
  );
}

import React from 'react';
import Link from 'next/link';

/**
 * W1IT Button Component
 * Matches: Button / Primary / Default, Button / Secondary / Default
 * Specs: Minimal, clean, no shadows, border-radius 8px
 */

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

const variants = {
  // #2968D8 on white text = ~4.6:1 contrast (WCAG AA for normal text requires 4.5:1).
  // The previous #3A81F7 only reached ~3.70:1 and failed AA sitewide.
  primary: 'bg-[#2968D8] text-white hover:bg-[#1f52ab]',
  secondary: 'bg-surface-0 text-fg border border-line hover:border-[#3A81F7]',
};

export default function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  disabled = false,
  type = 'button',
}: ButtonProps) {
  const baseClasses = `
    inline-flex items-center justify-center
    px-6 py-3
    text-body
    font-medium
    rounded-button
    transition-colors
    disabled:opacity-50 disabled:cursor-not-allowed
    ${variants[variant]}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  if (href) {
    return (
      <Link href={href} className={baseClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
    >
      {children}
    </button>
  );
}

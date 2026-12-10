import React from 'react';

const variants = {
  default: 'bg-surface1 text-subtext1',
  mauve: 'bg-mauve/20 text-mauve',
  green: 'bg-green/20 text-green',
  blue: 'bg-blue/20 text-blue',
  yellow: 'bg-yellow/20 text-yellow',
  red: 'bg-red/20 text-red',
  peach: 'bg-peach/20 text-peach',
};

export default function Badge({ children, variant = 'default', className = '' }) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

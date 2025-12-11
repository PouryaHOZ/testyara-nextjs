import React from 'react';
import { Bars3Icon } from '@heroicons/react/24/outline';

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: 'menu'; // Now specifically typing it for the menu icon
  'aria-label': string;
}

export function IconButton({ icon, 'aria-label': ariaLabel, className, ...props }: IconButtonProps) {
  const IconComponent = icon === 'menu' ? Bars3Icon : null;

  return (
    <button
      className={`p-2 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-emerald-500 ${className || ''}`}
      aria-label={ariaLabel}
      {...props}
    >
      {IconComponent && <IconComponent className="size-6" />}
    </button>
  );
}

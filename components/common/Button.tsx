import { type Icon } from '@phosphor-icons/react';

import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'secondary';
type ButtonSize = 'md' | 'sm';

type ButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: Icon;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-brand-primary text-white !text-white hover:opacity-90',
  secondary: 'bg-brand-secondary text-text-main hover:opacity-90',
};

const sizeClasses: Record<ButtonSize, string> = {
  md: 'px-space-24 py-space-16 text-body-lg gap-space-8',
  sm: 'px-space-16 py-space-12 text-body-sm gap-space-6',
};

const iconSizes: Record<ButtonSize, number> = {
  md: 20,
  sm: 16,
};

export const Button = ({
  variant = 'primary',
  size = 'md',
  icon: IconComponent,
  onClick,
  children,
  className,
}: ButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        'font-sans inline-flex items-center font-bold rounded-radius-8 transition-opacity',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
    >
      {children}
      {IconComponent && <IconComponent size={iconSizes[size]} weight="bold" />}
    </button>
  );
};

export default Button;

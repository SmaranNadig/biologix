import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface InfoCardProps {
  icon?: LucideIcon;
  iconEmoji?: string;
  title: string;
  value: string | React.ReactNode;
  subtitle?: string;
  variant?: 'default' | 'primary' | 'warning' | 'danger' | 'success';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const variantStyles = {
  default: {
    bg: 'bg-card/50',
    border: 'border-border/50',
    accent: 'bg-secondary',
    text: 'text-foreground',
  },
  primary: {
    bg: 'bg-primary/5',
    border: 'border-primary/20',
    accent: 'bg-primary/20',
    text: 'text-primary',
  },
  warning: {
    bg: 'bg-status-warning/5',
    border: 'border-status-warning/20',
    accent: 'bg-status-warning/20',
    text: 'text-status-warning',
  },
  danger: {
    bg: 'bg-status-error/5',
    border: 'border-status-error/20',
    accent: 'bg-status-error/20',
    text: 'text-status-error',
  },
  success: {
    bg: 'bg-status-success/5',
    border: 'border-status-success/20',
    accent: 'bg-status-success/20',
    text: 'text-status-success',
  },
};

export function InfoCard({
  icon: Icon,
  iconEmoji,
  title,
  value,
  subtitle,
  variant = 'default',
  size = 'md',
  className,
}: InfoCardProps) {
  const styles = variantStyles[variant];
  
  return (
    <div
      className={cn(
        "rounded-xl border backdrop-blur-sm transition-all duration-300 hover:shadow-lg",
        styles.bg,
        styles.border,
        size === 'sm' && 'p-4',
        size === 'md' && 'p-6',
        size === 'lg' && 'p-8',
        className
      )}
    >
      <div className="flex flex-col items-center text-center space-y-3">
        {(Icon || iconEmoji) && (
          <div
            className={cn(
              "w-16 h-16 rounded-2xl flex items-center justify-center",
              styles.accent
            )}
          >
            {iconEmoji ? (
              <span className="text-3xl">{iconEmoji}</span>
            ) : Icon ? (
              <Icon className={cn("w-8 h-8", styles.text)} />
            ) : null}
          </div>
        )}
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {title}
        </p>
        <div className={cn("text-xl font-display font-bold", styles.text)}>
          {value}
        </div>
        {subtitle && (
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        )}
      </div>
    </div>
  );
}

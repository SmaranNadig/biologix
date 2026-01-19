import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
  className?: string;
}

const variantStyles = {
  default: {
    iconBg: 'bg-secondary',
    iconColor: 'text-foreground',
    border: 'border-border/50',
  },
  primary: {
    iconBg: 'bg-primary/20',
    iconColor: 'text-primary',
    border: 'border-primary/30',
  },
  success: {
    iconBg: 'bg-status-success/20',
    iconColor: 'text-status-success',
    border: 'border-status-success/30',
  },
  warning: {
    iconBg: 'bg-status-warning/20',
    iconColor: 'text-status-warning',
    border: 'border-status-warning/30',
  },
  danger: {
    iconBg: 'bg-status-error/20',
    iconColor: 'text-status-error',
    border: 'border-status-error/30',
  },
};

export function MetricCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  variant = 'default',
  className,
}: MetricCardProps) {
  const styles = variantStyles[variant];

  return (
    <div
      className={cn(
        "glass-card-hover p-6 relative overflow-hidden group",
        styles.border,
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            {title}
          </p>
          <p className="text-3xl font-display font-bold text-foreground">
            {value}
          </p>
          {subtitle && (
            <p className="text-sm text-muted-foreground">{subtitle}</p>
          )}
          {trend && (
            <div
              className={cn(
                "inline-flex items-center gap-1 text-sm font-medium",
                trend.isPositive ? "text-status-success" : "text-status-error"
              )}
            >
              <span>{trend.isPositive ? '↑' : '↓'}</span>
              <span>{Math.abs(trend.value)}%</span>
              <span className="text-muted-foreground">vs last month</span>
            </div>
          )}
        </div>
        {Icon && (
          <div
            className={cn(
              "w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110",
              styles.iconBg
            )}
          >
            <Icon className={cn("w-6 h-6", styles.iconColor)} />
          </div>
        )}
      </div>
    </div>
  );
}

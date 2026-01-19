import { cn } from '@/lib/utils';
import { SeverityLevel, RiskLevel } from '@/types/incident';

interface StatusBadgeProps {
  type: 'severity' | 'risk' | 'compliance';
  value: string;
  size?: 'sm' | 'md' | 'lg';
}

const severityConfig: Record<SeverityLevel, { bg: string; text: string; icon: string }> = {
  Low: { bg: 'bg-severity-low/15', text: 'text-severity-low', icon: '🟢' },
  Medium: { bg: 'bg-severity-medium/15', text: 'text-severity-medium', icon: '🟡' },
  High: { bg: 'bg-severity-high/15', text: 'text-severity-high', icon: '🔴' },
};

const riskConfig: Record<RiskLevel, { bg: string; text: string; icon: string }> = {
  Low: { bg: 'bg-risk-low/15', text: 'text-risk-low', icon: '🟢' },
  Medium: { bg: 'bg-risk-medium/15', text: 'text-risk-medium', icon: '🟡' },
  High: { bg: 'bg-risk-high/15', text: 'text-risk-high', icon: '🟠' },
  Critical: { bg: 'bg-risk-critical/15', text: 'text-risk-critical', icon: '🔴' },
};

const sizeClasses = {
  sm: 'px-2 py-1 text-xs',
  md: 'px-3 py-1.5 text-sm',
  lg: 'px-4 py-2 text-base',
};

export function StatusBadge({ type, value, size = 'md' }: StatusBadgeProps) {
  let config;
  
  if (type === 'severity') {
    config = severityConfig[value as SeverityLevel] || severityConfig.Low;
  } else if (type === 'risk') {
    config = riskConfig[value as RiskLevel] || riskConfig.Low;
  } else {
    const isCompliant = value.toLowerCase().includes('yes');
    config = isCompliant
      ? { bg: 'bg-status-success/15', text: 'text-status-success', icon: '✓' }
      : { bg: 'bg-status-error/15', text: 'text-status-error', icon: '✗' };
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-semibold rounded-lg border",
        config.bg,
        config.text,
        sizeClasses[size],
        type === 'severity' && 'border-current/20',
        type === 'risk' && 'border-current/20',
        type === 'compliance' && 'border-current/20'
      )}
    >
      <span>{config.icon}</span>
      <span>{value}</span>
    </span>
  );
}

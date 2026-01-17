import { cn } from '@/lib/utils';

const StatusCard = ({ title, icon: Icon, status, children, className }) => {
  const statusColors = {
    online: 'border-success/50 bg-success/5',
    warning: 'border-warning/50 bg-warning/5',
    error: 'border-destructive/50 bg-destructive/5',
    offline: 'border-muted-foreground/30 bg-muted/5',
  };

  const statusDotColors = {
    online: 'bg-success',
    warning: 'bg-warning animate-pulse',
    error: 'bg-destructive animate-pulse',
    offline: 'bg-muted-foreground',
  };

  const statusLabels = {
    online: 'ONLINE',
    warning: 'WARNING',
    error: 'ALERT',
    offline: 'OFFLINE',
  };

  return (
    <div className={cn('glass-panel p-3 border-l-2', statusColors[status], className)}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Icon className="w-4 h-4 text-primary" />
          <span className="text-xs font-mono uppercase tracking-wider text-foreground">{title}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className={cn('w-2 h-2 rounded-full', statusDotColors[status])} />
          <span className={cn(
            'text-[10px] font-mono uppercase',
            status === 'online' && 'text-success',
            status === 'warning' && 'text-warning',
            status === 'error' && 'text-destructive',
            status === 'offline' && 'text-muted-foreground',
          )}>
            {statusLabels[status]}
          </span>
        </div>
      </div>
      <div className="space-y-2">
        {children}
      </div>
    </div>
  );
};

export default StatusCard;

import { AlertTriangle, Wind } from 'lucide-react';

const GasGauge = ({ 
  label, 
  value, 
  unit, 
  maxValue, 
  warningThreshold, 
  dangerThreshold 
}) => {
  const percentage = (value / maxValue) * 100;
  const isDanger = value >= dangerThreshold;
  const isWarning = value >= warningThreshold && value < dangerThreshold;
  
  const getColor = () => {
    if (isDanger) return 'bg-destructive';
    if (isWarning) return 'bg-warning';
    return 'bg-success';
  };

  const getGlowColor = () => {
    if (isDanger) return 'shadow-[0_0_20px_hsl(var(--destructive)/0.5)]';
    if (isWarning) return 'shadow-[0_0_20px_hsl(var(--warning)/0.5)]';
    return '';
  };

  return (
    <div className="glass-panel p-3">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <Wind className="w-3.5 h-3.5 text-primary" />
          <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
            {label}
          </span>
        </div>
        {(isDanger || isWarning) && (
          <AlertTriangle className={`w-3.5 h-3.5 ${isDanger ? 'text-destructive' : 'text-warning'} animate-pulse`} />
        )}
      </div>
      
      {/* Vertical gauge */}
      <div className="relative h-32 w-full flex justify-center">
        <div className="relative w-6 h-full bg-secondary rounded-full overflow-hidden border border-border">
          {/* Warning zones */}
          <div 
            className="absolute bottom-0 left-0 right-0 bg-destructive/20" 
            style={{ height: `${(1 - dangerThreshold/maxValue) * 100}%` }} 
          />
          <div 
            className="absolute left-0 right-0 bg-warning/20" 
            style={{ 
              bottom: `${(dangerThreshold/maxValue) * 100}%`,
              height: `${((dangerThreshold - warningThreshold)/maxValue) * 100}%` 
            }} 
          />
          
          {/* Value bar */}
          <div 
            className={`absolute bottom-0 left-0 right-0 transition-all duration-500 ${getColor()} ${getGlowColor()}`}
            style={{ height: `${percentage}%` }}
          />
          
          {/* Scale markers */}
          <div className="absolute inset-0 flex flex-col justify-between py-1">
            {[100, 75, 50, 25, 0].map((mark) => (
              <div key={mark} className="w-full flex items-center">
                <div className="w-1.5 h-[1px] bg-foreground/30" />
              </div>
            ))}
          </div>
        </div>
        
        {/* Scale labels */}
        <div className="absolute right-0 top-0 bottom-0 flex flex-col justify-between text-[8px] font-mono text-muted-foreground ml-1">
          <span>{maxValue}</span>
          <span>{maxValue * 0.5}</span>
          <span>0</span>
        </div>
      </div>
      
      {/* Current value */}
      <div className="mt-2 text-center">
        <p className={`text-lg font-mono font-bold ${isDanger ? 'text-destructive neon-text' : isWarning ? 'text-warning' : 'text-success'}`}>
          {value.toFixed(1)}
        </p>
        <p className="text-[10px] font-mono text-muted-foreground">{unit}</p>
      </div>
    </div>
  );
};

export default GasGauge;

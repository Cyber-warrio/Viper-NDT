import { Battery, Wifi, HardDrive, Cpu } from 'lucide-react';
import StatusCard from './StatusCard';

const SystemStatusCard = () => {
  const battery = 78;
  const signal = 92;
  const storage = 45;
  const cpuUsage = 67;

  const getBatteryColor = (level) => {
    if (level > 50) return 'bg-success';
    if (level > 20) return 'bg-warning';
    return 'bg-destructive';
  };

  return (
    <StatusCard title="System Status" icon={Battery} status="online">
      <div className="space-y-3">
        {/* Battery */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-1.5">
              <Battery className="w-3 h-3 text-muted-foreground" />
              <span className="text-[10px] font-mono text-muted-foreground">BATTERY</span>
            </div>
            <span className="text-xs font-mono text-foreground">{battery}%</span>
          </div>
          <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-500 ${getBatteryColor(battery)}`}
              style={{ width: `${battery}%` }}
            />
          </div>
        </div>

        {/* Signal Strength */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-1.5">
              <Wifi className="w-3 h-3 text-muted-foreground" />
              <span className="text-[10px] font-mono text-muted-foreground">SIGNAL</span>
            </div>
            <span className="text-xs font-mono text-foreground">{signal}%</span>
          </div>
          <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
            <div 
              className="h-full bg-success transition-all duration-500"
              style={{ width: `${signal}%` }}
            />
          </div>
        </div>

        {/* Storage */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-1.5">
              <HardDrive className="w-3 h-3 text-muted-foreground" />
              <span className="text-[10px] font-mono text-muted-foreground">STORAGE</span>
            </div>
            <span className="text-xs font-mono text-foreground">{storage}%</span>
          </div>
          <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-500"
              style={{ width: `${storage}%` }}
            />
          </div>
        </div>

        {/* CPU */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-1.5">
              <Cpu className="w-3 h-3 text-muted-foreground" />
              <span className="text-[10px] font-mono text-muted-foreground">CPU</span>
            </div>
            <span className="text-xs font-mono text-foreground">{cpuUsage}%</span>
          </div>
          <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
            <div 
              className="h-full bg-neon-cyan transition-all duration-500"
              style={{ width: `${cpuUsage}%` }}
            />
          </div>
        </div>
      </div>
    </StatusCard>
  );
};

export default SystemStatusCard;

import { Cpu, CircleAlert, CheckCircle2 } from 'lucide-react';
import StatusCard from './StatusCard';

const AIDetectionCard = () => {
  const recentDetections = [
    { type: 'crack', confidence: 94.2, timestamp: '14:23:45' },
    { type: 'corrosion', confidence: 87.6, timestamp: '14:21:12' },
    { type: 'blockage', confidence: 91.8, timestamp: '14:18:33' },
  ];

  const getTypeColor = (type) => {
    switch (type) {
      case 'crack': return 'text-destructive';
      case 'corrosion': return 'text-warning';
      case 'blockage': return 'text-primary';
      default: return 'text-foreground';
    }
  };

  const getTypeBg = (type) => {
    switch (type) {
      case 'crack': return 'bg-destructive/20';
      case 'corrosion': return 'bg-warning/20';
      case 'blockage': return 'bg-primary/20';
      default: return 'bg-muted';
    }
  };

  return (
    <StatusCard title="AI Detection" icon={Cpu} status="online">
      <div className="flex items-center justify-between text-xs font-mono mb-2">
        <span className="text-muted-foreground">YOLOv8 • PyTorch</span>
        <span className="text-success flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3" />
          Active
        </span>
      </div>
      
      <div className="space-y-1.5">
        {recentDetections.map((detection, i) => (
          <div 
            key={i} 
            className="flex items-center justify-between p-1.5 rounded bg-secondary/50 border border-border/30"
          >
            <div className="flex items-center gap-2">
              <CircleAlert className={`w-3 h-3 ${getTypeColor(detection.type)}`} />
              <span className={`text-[10px] font-mono uppercase px-1.5 py-0.5 rounded ${getTypeBg(detection.type)} ${getTypeColor(detection.type)}`}>
                {detection.type}
              </span>
            </div>
            <div className="text-right">
              <span className="text-xs font-mono text-foreground">{detection.confidence}%</span>
              <span className="text-[10px] font-mono text-muted-foreground ml-2">{detection.timestamp}</span>
            </div>
          </div>
        ))}
      </div>
      
      <div className="pt-2 border-t border-border/30 mt-2">
        <div className="flex items-center justify-between text-[10px] font-mono">
          <span className="text-muted-foreground">Total Detections</span>
          <span className="text-primary font-bold">47</span>
        </div>
      </div>
    </StatusCard>
  );
};

export default AIDetectionCard;

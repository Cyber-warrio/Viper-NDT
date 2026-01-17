import { Thermometer, Grid3X3 } from 'lucide-react';

const ThermalView = () => {
  return (
    <div className="glass-panel h-full p-3 flex flex-col">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Thermometer className="w-4 h-4 text-primary" />
          <span className="text-xs font-mono uppercase tracking-wider text-foreground">Thermal IR</span>
        </div>
        <span className="text-[10px] font-mono text-muted-foreground">MLX90640</span>
      </div>
      
      {/* Thermal grid visualization */}
      <div className="flex-1 relative rounded overflow-hidden bg-gradient-to-br from-blue-900/30 via-green-900/30 to-red-900/30">
        <div className="absolute inset-0 grid grid-cols-8 grid-rows-6 gap-[1px]">
          {Array.from({ length: 48 }).map((_, i) => {
            const temp = 20 + Math.random() * 15;
            const hue = Math.max(0, Math.min(240, (35 - temp) * 8));
            return (
              <div
                key={i}
                className="rounded-sm transition-colors duration-500"
                style={{
                  backgroundColor: `hsl(${hue}, 80%, ${40 + Math.random() * 20}%)`,
                }}
              />
            );
          })}
        </div>
        
        {/* Temperature scale */}
        <div className="absolute right-1 top-1 bottom-1 w-3 rounded overflow-hidden">
          <div className="h-full w-full bg-gradient-to-b from-red-500 via-yellow-500 via-green-500 to-blue-500" />
        </div>
        
        {/* Grid overlay icon */}
        <div className="absolute top-1 left-1">
          <Grid3X3 className="w-3 h-3 text-foreground/30" />
        </div>
      </div>
      
      {/* Stats */}
      <div className="mt-2 grid grid-cols-3 gap-2 text-center">
        <div>
          <p className="text-[10px] font-mono text-muted-foreground">MIN</p>
          <p className="text-xs font-mono text-neon-cyan">18.2°C</p>
        </div>
        <div>
          <p className="text-[10px] font-mono text-muted-foreground">AVG</p>
          <p className="text-xs font-mono text-success">24.7°C</p>
        </div>
        <div>
          <p className="text-[10px] font-mono text-muted-foreground">MAX</p>
          <p className="text-xs font-mono text-destructive">32.1°C</p>
        </div>
      </div>
    </div>
  );
};

export default ThermalView;

import VideoFeed from './VideoFeed';
import ThermalView from './ThermalView';
import GasGauge from './GasGauge';
import AIDetectionCard from './AIDetectionCard';
import SystemStatusCard from './SystemStatusCard';
import { Thermometer } from 'lucide-react';
import StatusCard from './StatusCard';

const DashboardView = () => {
  return (
    <div className="flex-1 p-4 overflow-auto">
      <div className="grid grid-cols-12 gap-4 h-full">
        {/* Left column - Video & Status */}
        <div className="col-span-12 lg:col-span-8 xl:col-span-9 flex flex-col gap-4">
          {/* Main Video Feed */}
          <div className="flex-1 min-h-[400px]">
            <VideoFeed />
          </div>
          
          {/* Status Cards Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <AIDetectionCard />
            
            <StatusCard title="Thermal IR" icon={Thermometer} status="online">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-muted-foreground">Stability</span>
                <span className="text-xs font-mono text-success">98.2%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-muted-foreground">Frame Rate</span>
                <span className="text-xs font-mono text-foreground">16 Hz</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-muted-foreground">Hot Spots</span>
                <span className="text-xs font-mono text-warning">3 detected</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-muted-foreground">Calibration</span>
                <span className="text-xs font-mono text-success">OK</span>
              </div>
            </StatusCard>
            
            <SystemStatusCard />
          </div>
        </div>
        
        {/* Right column - Thermal & Gas Gauges */}
        <div className="col-span-12 lg:col-span-4 xl:col-span-3 flex flex-col gap-4">
          {/* Thermal View */}
          <div className="h-48">
            <ThermalView />
          </div>
          
          {/* Gas Gauges */}
          <div className="flex-1 grid grid-cols-2 gap-4">
            <GasGauge
              label="CH4"
              value={12.4}
              unit="ppm"
              maxValue={100}
              warningThreshold={50}
              dangerThreshold={75}
            />
            <GasGauge
              label="CO"
              value={45.2}
              unit="ppm"
              maxValue={100}
              warningThreshold={35}
              dangerThreshold={50}
            />
          </div>
          
          {/* Environment Card */}
          <div className="glass-panel p-3">
            <p className="text-[10px] font-mono uppercase text-muted-foreground mb-2">Environment</p>
            <div className="grid grid-cols-2 gap-2">
              <div className="text-center p-2 bg-secondary/30 rounded">
                <p className="text-lg font-mono text-foreground">24.7°</p>
                <p className="text-[10px] font-mono text-muted-foreground">TEMP</p>
              </div>
              <div className="text-center p-2 bg-secondary/30 rounded">
                <p className="text-lg font-mono text-foreground">78%</p>
                <p className="text-[10px] font-mono text-muted-foreground">HUMIDITY</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;

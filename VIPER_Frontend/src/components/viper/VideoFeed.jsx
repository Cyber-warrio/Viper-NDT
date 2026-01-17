import { Camera, Circle, Maximize2, Settings, Video } from 'lucide-react';

const VideoFeed = () => {
  return (
    <div className="relative h-full glass-panel overflow-hidden">
      {/* Video header */}
      <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between p-3 bg-gradient-to-b from-background/80 to-transparent">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <Circle className="w-2.5 h-2.5 fill-destructive text-destructive animate-pulse" />
            <span className="text-xs font-mono text-destructive uppercase tracking-wider">LIVE</span>
          </div>
          <span className="text-xs font-mono text-muted-foreground">HD 1080p • 30fps</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-1.5 hover:bg-secondary rounded transition-colors">
            <Settings className="w-4 h-4 text-muted-foreground" />
          </button>
          <button className="p-1.5 hover:bg-secondary rounded transition-colors">
            <Maximize2 className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Main video area with placeholder */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/50 to-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-secondary/50 flex items-center justify-center border border-border">
            <Video className="w-10 h-10 text-primary" />
          </div>
          <p className="text-sm font-mono text-muted-foreground">AWAITING VIDEO FEED</p>
          <p className="text-xs font-mono text-muted-foreground/60 mt-1">Connect to VIPER camera stream</p>
        </div>
        
        {/* Scan line effect */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
          <div className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent animate-scan" />
        </div>
      </div>

      {/* Telemetry overlay - bottom left */}
      <div className="absolute bottom-3 left-3 z-10">
        <div className="bg-background/80 backdrop-blur-sm rounded px-2 py-1.5 border border-border/50">
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs font-mono">
            <div className="flex items-center gap-1.5">
              <span className="text-muted-foreground">DEPTH:</span>
              <span className="text-primary">12.4m</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-muted-foreground">SPEED:</span>
              <span className="text-foreground">0.3m/s</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-muted-foreground">HEADING:</span>
              <span className="text-foreground">127°</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-muted-foreground">TILT:</span>
              <span className="text-foreground">-2.5°</span>
            </div>
          </div>
        </div>
      </div>

      {/* Timestamp overlay - bottom right */}
      <div className="absolute bottom-3 right-3 z-10">
        <div className="bg-background/80 backdrop-blur-sm rounded px-2 py-1 border border-border/50">
          <span className="text-xs font-mono text-muted-foreground">
            {new Date().toLocaleTimeString()} • REC
          </span>
        </div>
      </div>

      {/* Corner brackets - futuristic framing */}
      <div className="absolute top-6 left-6 w-8 h-8 border-l-2 border-t-2 border-primary/50" />
      <div className="absolute top-6 right-6 w-8 h-8 border-r-2 border-t-2 border-primary/50" />
      <div className="absolute bottom-12 left-6 w-8 h-8 border-l-2 border-b-2 border-primary/50" />
      <div className="absolute bottom-12 right-6 w-8 h-8 border-r-2 border-b-2 border-primary/50" />
    </div>
  );
};

export default VideoFeed;

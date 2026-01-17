import { Radio, Settings, Bell, User, Activity } from 'lucide-react';

const Header = () => {
  return (
    <header className="h-14 border-b border-border bg-card/50 backdrop-blur-xl flex items-center justify-between px-4">
      {/* Logo & Title */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-primary/20 border border-primary/50 flex items-center justify-center animate-glow-pulse">
          <span className="text-xl font-bold text-primary">V</span>
        </div>
        <div>
          <h1 className="text-sm font-mono font-bold text-foreground tracking-wider">VIPER</h1>
          <p className="text-[10px] font-mono text-muted-foreground">MISSION CONTROL v2.1.4</p>
        </div>
      </div>

      {/* Center status */}
      <div className="hidden md:flex items-center gap-6">
        <div className="flex items-center gap-2">
          <Radio className="w-4 h-4 text-success" />
          <span className="text-xs font-mono text-success">CONNECTED</span>
        </div>
        <div className="h-4 w-px bg-border" />
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-primary" />
          <span className="text-xs font-mono text-foreground">MISSION ACTIVE</span>
        </div>
        <div className="h-4 w-px bg-border" />
        <div className="text-xs font-mono text-muted-foreground">
          UPTIME: <span className="text-foreground">02:34:17</span>
        </div>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2">
        <button className="relative p-2 hover:bg-secondary rounded-lg transition-colors">
          <Bell className="w-4 h-4 text-muted-foreground" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
        </button>
        <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
          <Settings className="w-4 h-4 text-muted-foreground" />
        </button>
        <div className="ml-2 w-8 h-8 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center">
          <User className="w-4 h-4 text-primary" />
        </div>
      </div>
    </header>
  );
};

export default Header;

import { 
  LayoutDashboard, 
  BarChart3, 
  Map, 
  FileText, 
  Settings,
  Gamepad2,
  AlertCircle,
  History
} from 'lucide-react';
import { cn } from '@/lib/utils';

const NavItem = ({ icon: Icon, label, active, alert, onClick }) => (
  <button
    onClick={onClick}
    className={cn(
      'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200',
      'hover:bg-secondary/80',
      active && 'bg-primary/20 border border-primary/30 text-primary'
    )}
  >
    <div className="relative">
      <Icon className={cn('w-5 h-5', active ? 'text-primary' : 'text-muted-foreground')} />
      {alert && (
        <span className="absolute -top-1 -right-1 w-2 h-2 bg-destructive rounded-full animate-pulse" />
      )}
    </div>
    <span className={cn(
      'text-xs font-mono uppercase tracking-wider',
      active ? 'text-primary' : 'text-muted-foreground'
    )}>
      {label}
    </span>
  </button>
);

const Sidebar = ({ currentView, onViewChange }) => {
  return (
    <aside className="w-56 border-r border-border bg-card/30 backdrop-blur-xl flex flex-col">
      <nav className="flex-1 p-3 space-y-1">
        <NavItem 
          icon={LayoutDashboard} 
          label="Dashboard" 
          active={currentView === 'dashboard'} 
          onClick={() => onViewChange('dashboard')}
        />
        <NavItem 
          icon={BarChart3} 
          label="Analytics" 
          active={currentView === 'analytics'}
          onClick={() => onViewChange('analytics')}
        />
        <NavItem icon={Gamepad2} label="Controls" />
        <NavItem icon={Map} label="Mapping" />
        <NavItem icon={FileText} label="Reports" />
        <NavItem icon={AlertCircle} label="Alerts" alert />
        <NavItem icon={History} label="History" />
      </nav>
      
      <div className="p-3 border-t border-border">
        <NavItem icon={Settings} label="Settings" />
      </div>

      {/* Mission info */}
      <div className="p-3 border-t border-border">
        <div className="glass-panel p-3">
          <p className="text-[10px] font-mono text-muted-foreground uppercase mb-1">Current Mission</p>
          <p className="text-xs font-mono text-foreground font-bold">PIPE-2024-0147</p>
          <p className="text-[10px] font-mono text-muted-foreground mt-1">Sector B • Level 3</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

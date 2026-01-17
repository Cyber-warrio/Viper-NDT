import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { TrendingUp, AlertTriangle, Clock, Filter } from 'lucide-react';

const degradationData = [
  { time: '00:00', cracks: 2, corrosion: 1, blockages: 0 },
  { time: '04:00', cracks: 3, corrosion: 2, blockages: 1 },
  { time: '08:00', cracks: 5, corrosion: 3, blockages: 1 },
  { time: '12:00', cracks: 8, corrosion: 4, blockages: 2 },
  { time: '16:00', cracks: 12, corrosion: 6, blockages: 3 },
  { time: '20:00', cracks: 15, corrosion: 8, blockages: 4 },
  { time: '24:00', cracks: 18, corrosion: 9, blockages: 5 },
];

const gasData = [
  { name: 'CH4', level: 12.4, max: 100 },
  { name: 'CO', level: 45.2, max: 100 },
  { name: 'H2S', level: 8.7, max: 50 },
  { name: 'O2', level: 20.1, max: 25 },
  { name: 'CO2', level: 0.8, max: 5 },
];

const recentDetections = [
  { id: 1, type: 'Crack', timestamp: '14:23:45', severity: 'High', location: 'Section A-12' },
  { id: 2, type: 'Corrosion', timestamp: '14:21:12', severity: 'Medium', location: 'Section A-11' },
  { id: 3, type: 'Blockage', timestamp: '14:18:33', severity: 'High', location: 'Section A-10' },
  { id: 4, type: 'Crack', timestamp: '14:15:02', severity: 'Low', location: 'Section A-09' },
  { id: 5, type: 'Corrosion', timestamp: '14:12:45', severity: 'Medium', location: 'Section A-08' },
  { id: 6, type: 'Crack', timestamp: '14:08:21', severity: 'High', location: 'Section A-07' },
];

const getSeverityColor = (severity) => {
  switch (severity) {
    case 'High': return 'text-destructive bg-destructive/20';
    case 'Medium': return 'text-warning bg-warning/20';
    case 'Low': return 'text-success bg-success/20';
    default: return 'text-muted-foreground bg-muted';
  }
};

const getTypeColor = (type) => {
  switch (type) {
    case 'Crack': return 'text-destructive';
    case 'Corrosion': return 'text-warning';
    case 'Blockage': return 'text-primary';
    default: return 'text-foreground';
  }
};

const AnalyticsView = () => {
  return (
    <div className="flex-1 p-4 overflow-auto">
      <div className="grid grid-cols-12 gap-4">
        {/* Header Stats */}
        <div className="col-span-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass-panel p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-primary" />
              <span className="text-[10px] font-mono uppercase text-muted-foreground">Total Detections</span>
            </div>
            <p className="text-2xl font-mono font-bold text-foreground">47</p>
            <p className="text-[10px] font-mono text-success">+12% from last mission</p>
          </div>
          <div className="glass-panel p-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-4 h-4 text-destructive" />
              <span className="text-[10px] font-mono uppercase text-muted-foreground">Critical Issues</span>
            </div>
            <p className="text-2xl font-mono font-bold text-destructive">8</p>
            <p className="text-[10px] font-mono text-destructive">Requires attention</p>
          </div>
          <div className="glass-panel p-4">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-neon-cyan" />
              <span className="text-[10px] font-mono uppercase text-muted-foreground">Mission Time</span>
            </div>
            <p className="text-2xl font-mono font-bold text-foreground">02:34</p>
            <p className="text-[10px] font-mono text-muted-foreground">Hours elapsed</p>
          </div>
          <div className="glass-panel p-4">
            <div className="flex items-center gap-2 mb-2">
              <Filter className="w-4 h-4 text-success" />
              <span className="text-[10px] font-mono uppercase text-muted-foreground">Coverage</span>
            </div>
            <p className="text-2xl font-mono font-bold text-foreground">67%</p>
            <p className="text-[10px] font-mono text-muted-foreground">Pipe inspected</p>
          </div>
        </div>

        {/* Degradation Chart */}
        <div className="col-span-12 lg:col-span-8 glass-panel p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-mono font-bold text-foreground uppercase">Temporal Degradation Logs</h3>
              <p className="text-[10px] font-mono text-muted-foreground">Defect count over time (24h)</p>
            </div>
            <div className="flex gap-4 text-[10px] font-mono">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-destructive" />
                <span className="text-muted-foreground">Cracks</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-warning" />
                <span className="text-muted-foreground">Corrosion</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-muted-foreground">Blockages</span>
              </div>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={degradationData}>
                <defs>
                  <linearGradient id="crackGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(0, 85%, 55%)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(0, 85%, 55%)" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="corrosionGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(45, 100%, 50%)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(45, 100%, 50%)" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="blockageGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(25, 100%, 50%)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(25, 100%, 50%)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 20%)" />
                <XAxis 
                  dataKey="time" 
                  tick={{ fill: 'hsl(220, 10%, 55%)', fontSize: 10, fontFamily: 'monospace' }}
                  axisLine={{ stroke: 'hsl(220, 15%, 20%)' }}
                />
                <YAxis 
                  tick={{ fill: 'hsl(220, 10%, 55%)', fontSize: 10, fontFamily: 'monospace' }}
                  axisLine={{ stroke: 'hsl(220, 15%, 20%)' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(220, 25%, 10%)', 
                    border: '1px solid hsl(220, 15%, 20%)',
                    borderRadius: '8px',
                    fontFamily: 'monospace',
                    fontSize: '11px'
                  }}
                />
                <Area type="monotone" dataKey="cracks" stroke="hsl(0, 85%, 55%)" fill="url(#crackGradient)" strokeWidth={2} />
                <Area type="monotone" dataKey="corrosion" stroke="hsl(45, 100%, 50%)" fill="url(#corrosionGradient)" strokeWidth={2} />
                <Area type="monotone" dataKey="blockages" stroke="hsl(25, 100%, 50%)" fill="url(#blockageGradient)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gas Levels Chart */}
        <div className="col-span-12 lg:col-span-4 glass-panel p-4">
          <div className="mb-4">
            <h3 className="text-sm font-mono font-bold text-foreground uppercase">Gas Accumulation</h3>
            <p className="text-[10px] font-mono text-muted-foreground">Current levels (ppm)</p>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={gasData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 20%)" horizontal={false} />
                <XAxis 
                  type="number"
                  tick={{ fill: 'hsl(220, 10%, 55%)', fontSize: 10, fontFamily: 'monospace' }}
                  axisLine={{ stroke: 'hsl(220, 15%, 20%)' }}
                />
                <YAxis 
                  type="category"
                  dataKey="name"
                  tick={{ fill: 'hsl(220, 10%, 55%)', fontSize: 10, fontFamily: 'monospace' }}
                  axisLine={{ stroke: 'hsl(220, 15%, 20%)' }}
                  width={40}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(220, 25%, 10%)', 
                    border: '1px solid hsl(220, 15%, 20%)',
                    borderRadius: '8px',
                    fontFamily: 'monospace',
                    fontSize: '11px'
                  }}
                />
                <Bar 
                  dataKey="level" 
                  fill="hsl(25, 100%, 50%)"
                  radius={[0, 4, 4, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Detections Table */}
        <div className="col-span-12 glass-panel p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-mono font-bold text-foreground uppercase">Recent Detections</h3>
              <p className="text-[10px] font-mono text-muted-foreground">Last 6 detected anomalies</p>
            </div>
            <button className="px-3 py-1.5 text-[10px] font-mono uppercase bg-secondary hover:bg-secondary/80 rounded transition-colors">
              Export Report
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 px-3 text-[10px] font-mono uppercase text-muted-foreground">Type</th>
                  <th className="text-left py-2 px-3 text-[10px] font-mono uppercase text-muted-foreground">Timestamp</th>
                  <th className="text-left py-2 px-3 text-[10px] font-mono uppercase text-muted-foreground">Severity</th>
                  <th className="text-left py-2 px-3 text-[10px] font-mono uppercase text-muted-foreground">Location</th>
                </tr>
              </thead>
              <tbody>
                {recentDetections.map((detection) => (
                  <tr key={detection.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                    <td className={`py-2.5 px-3 text-xs font-mono ${getTypeColor(detection.type)}`}>
                      {detection.type}
                    </td>
                    <td className="py-2.5 px-3 text-xs font-mono text-muted-foreground">
                      {detection.timestamp}
                    </td>
                    <td className="py-2.5 px-3">
                      <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded ${getSeverityColor(detection.severity)}`}>
                        {detection.severity}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-xs font-mono text-foreground">
                      {detection.location}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsView;

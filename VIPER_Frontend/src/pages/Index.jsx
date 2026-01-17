import { useState } from 'react';
import Header from '@/components/viper/Header';
import Sidebar from '@/components/viper/Sidebar';
import DashboardView from '@/components/viper/DashboardView';
import AnalyticsView from '@/components/viper/AnalyticsView';

const Index = () => {
  const [currentView, setCurrentView] = useState('dashboard');

  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      {/* Grid overlay effect */}
      <div className="fixed inset-0 grid-overlay pointer-events-none opacity-30" />
      
      <Header />
      
      <div className="flex-1 flex overflow-hidden">
        <Sidebar currentView={currentView} onViewChange={setCurrentView} />
        
        {currentView === 'dashboard' ? <DashboardView /> : <AnalyticsView />}
      </div>
    </div>
  );
};

export default Index;

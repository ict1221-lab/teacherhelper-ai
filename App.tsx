
import React, { useState, useEffect } from 'react';
import { ViewType, EducationOffice } from './types';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import DocumentSearch from './components/DocumentSearch';
import AIAssistant from './components/AIAssistant';
import Settings from './components/Settings';
import TodayTasks from './components/TodayTasks';
import MyCloud from './components/MyCloud';
import DocumentTransformer from './components/DocumentTransformer';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  const [selectedOffice, setSelectedOffice] = useState<EducationOffice | null>(null);

  // Load saved office from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('selected_office');
    if (saved) {
      try {
        setSelectedOffice(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved office");
      }
    }
  }, []);

  const handleSetOffice = (office: EducationOffice) => {
    setSelectedOffice(office);
    localStorage.setItem('selected_office', JSON.stringify(office));
  };

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard office={selectedOffice} setActiveView={setActiveView} />;
      case 'tasks':
        return <TodayTasks />;
      case 'cloud':
        return <MyCloud />;
      case 'transform':
        return <DocumentTransformer />;
      case 'search':
        return <DocumentSearch office={selectedOffice} />;
      case 'chat':
        return <AIAssistant office={selectedOffice} />;
      case 'settings':
        return <Settings currentOffice={selectedOffice} setOffice={handleSetOffice} setActiveView={setActiveView} />;
      default:
        return <Dashboard office={selectedOffice} setActiveView={setActiveView} />;
    }
  };

  return (
    <Layout 
      activeView={activeView} 
      setActiveView={setActiveView} 
      officeName={selectedOffice?.name || '미설정'}
    >
      <div className="h-full">
        {renderView()}
      </div>
    </Layout>
  );
};

export default App;

import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import CurriculumView from './components/CurriculumView';
import TasksView from './components/TasksView';
import QuizView from './components/QuizView';
import ActivitiesView from './components/ActivitiesView';
import CaseStudiesView from './components/CaseStudiesView';
import ToolsView from './components/ToolsView';
import StudentsView from './components/StudentsView';
import AttendanceView from './components/AttendanceView';
import SettingsView from './components/SettingsView';
import { NavItem } from './types';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<NavItem>('curriculum');

  const renderContent = () => {
    switch (activeView) {
      case 'curriculum':
        return <CurriculumView />;
      case 'students':
        return <StudentsView />;
      case 'attendance':
        return <AttendanceView />;
      case 'casestudies':
        return <CaseStudiesView />;
      case 'tools':
        return <ToolsView />;
      case 'tasks':
        return <TasksView />;
      case 'quiz':
        return <QuizView />;
      case 'activities':
        return <ActivitiesView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <CurriculumView />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-900 text-slate-200 font-sans">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;
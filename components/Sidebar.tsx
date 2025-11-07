import React from 'react';
import { NavItem } from '../types';
import { CurriculumIcon, TasksIcon, QuizIcon, ActivitiesIcon, CaseStudiesIcon, ToolsIcon, StudentsIcon, SettingsIcon, AttendanceIcon } from '../constants';

interface SidebarProps {
  activeView: NavItem;
  setActiveView: (view: NavItem) => void;
}

const navItems: { id: NavItem; label: string; icon: React.FC }[] = [
  { id: 'curriculum', label: 'Curriculum', icon: CurriculumIcon },
  { id: 'students', label: 'Students', icon: StudentsIcon },
  { id: 'attendance', label: 'Attendance', icon: AttendanceIcon },
  { id: 'casestudies', label: 'Case Studies', icon: CaseStudiesIcon },
  { id: 'tools', label: 'Tools & Links', icon: ToolsIcon },
  { id: 'tasks', label: 'Daily Tasks', icon: TasksIcon },
  { id: 'quiz', label: 'Quiz', icon: QuizIcon },
  { id: 'activities', label: 'Activities', icon: ActivitiesIcon },
  { id: 'settings', label: 'Settings', icon: SettingsIcon },
];

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
  return (
    <nav className="bg-slate-800/50 border-r border-slate-700 w-16 md:w-64 transition-all duration-300 flex flex-col items-center md:items-start p-2 md:p-4">
      <div className="mb-8 hidden md:block px-2">
        <h2 className="text-2xl font-bold text-white">Dashboard</h2>
      </div>
      <ul className="space-y-3 w-full">
        {navItems.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center justify-center md:justify-start p-3 rounded-lg transition-colors duration-200 ${
                activeView === item.id
                  ? 'bg-sky-500 text-white shadow-lg'
                  : 'text-slate-400 hover:bg-slate-700 hover:text-white'
              }`}
            >
              <item.icon />
              <span className="hidden md:inline ml-4 font-semibold">{item.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Sidebar;
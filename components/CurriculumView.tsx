import React, { useState, useMemo } from 'react';
import { COURSE_DATA, CASE_STUDIES_DATA } from '../constants';
import { Milestone as MilestoneType, Module as ModuleType, Topic, QuizCard, Brand } from '../types';
import Card from './Card';
import TopicModal from './TopicModal';

const StatIcon: React.FC<{ type: string }> = ({ type }) => {
    const icons: { [key: string]: React.ReactElement } = {
        liveSessions: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" /><path d="M14.553 7.106A1 1 0 0014 8v4a1 1 0 001.553.832l3-2a1 1 0 000-1.664l-3-2z" /></svg>,
        caseStudies: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" /></svg>,
        cheatSheets: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" /></svg>,
        quizzes: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-1 1v1a1 1 0 102 0V8a1 1 0 00-1-1zm-1 4a1 1 0 100 2h2a1 1 0 100-2H9z" clipRule="evenodd" /></svg>,
    };
    return icons[type] || null;
};

const ModuleQuiz: React.FC<{ quiz: QuizCard[] }> = ({ quiz }) => {
    const [revealed, setRevealed] = useState<number[]>([]);
    
    const toggleReveal = (id: number) => {
        setRevealed(prev => 
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    return (
        <div className="space-y-3">
            {quiz.map(q => (
                <div key={q.id} className="bg-slate-900/50 p-3 rounded-lg">
                    <button onClick={() => toggleReveal(q.id)} className="w-full text-left text-sm font-semibold text-slate-300 hover:text-sky-300">
                        {q.question}
                    </button>
                    {revealed.includes(q.id) && (
                        <p className="text-sm text-slate-400 mt-2 pt-2 border-t border-slate-700/50">{q.answer}</p>
                    )}
                </div>
            ))}
        </div>
    );
};

type ModuleTab = 'learn' | 'practice' | 'quiz';

const TabButton: React.FC<{tab: ModuleTab, label: string, icon: React.ReactElement, activeTab: ModuleTab, setActiveTab: (tab: ModuleTab) => void}> = ({ tab, label, icon, activeTab, setActiveTab }) => (
    <button
        onClick={() => setActiveTab(tab)}
        className={`flex-1 flex items-center justify-center gap-2 p-3 text-sm font-semibold transition-colors duration-200 ${activeTab === tab ? 'bg-slate-700/50 text-sky-400' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'}`}
    >
        {icon}
        {label}
    </button>
);

const categoryColors: { [key: string]: string } = {
  'Data-Driven Personalization': 'bg-purple-400/20 text-purple-300',
  'Community & User-Generated Content': 'bg-green-400/20 text-green-300',
  'Emotional & Mission-Driven Marketing': 'bg-pink-400/20 text-pink-300',
  'Early-Stage Growth Hacking': 'bg-yellow-400/20 text-yellow-300',
  'Viral Marketing': 'bg-teal-400/20 text-teal-300',
  'Disruptive Viral Video': 'bg-orange-400/20 text-orange-300',
  'Content & Experiential Marketing': 'bg-red-400/20 text-red-300',
  'Social Media Engagement': 'bg-blue-400/20 text-blue-300',
  'Personalization & UGC': 'bg-indigo-400/20 text-indigo-300',
  'Iconic Brand Building': 'bg-gray-400/20 text-gray-300',
  'Moment & Social Media Marketing': 'bg-cyan-400/20 text-cyan-300',
  'Buzz & Curiosity Marketing': 'bg-lime-400/20 text-lime-300',
  'Mass Adoption & Brand Building': 'bg-rose-400/20 text-rose-300',
  'Brand Turnaround & Content Marketing': 'bg-fuchsia-400/20 text-fuchsia-300',
  'Guerilla & Competitor-Based Marketing': 'bg-amber-400/20 text-amber-300',
};

const ModuleCard: React.FC<{ module: ModuleType; onTopicSelect: (topic: Topic) => void }> = ({ module, onTopicSelect }) => {
  const [activeTab, setActiveTab] = useState<ModuleTab>('learn');
  const [taskCompleted, setTaskCompleted] = useState(module.dailyTask.completed);

  const featuredCaseStudy = useMemo(() => 
      CASE_STUDIES_DATA.find(cs => cs.moduleId?.includes(module.id)), 
  [module.id]);

  const handleToggleTask = () => setTaskCompleted(prev => !prev);

  const renderBrands = (brands: Brand[]) => {
    if (!brands || brands.length === 0) {
        return <span className="text-xs text-slate-500">N/A</span>;
    }
    return (
        <div className="flex items-start flex-wrap gap-x-6 gap-y-3">
            {brands.map(brand => (
                <div key={brand.name} className="flex flex-col items-center text-center gap-1">
                    {brand.logoUrl ? (
                        <img 
                            src={brand.logoUrl} 
                            alt={`${brand.name} logo`} 
                            title={brand.name}
                            className={`object-contain ${brand.isDarkModeInverted ? 'invert' : ''}`}
                            style={{ height: brand.height || '24px', maxWidth: '120px' }}
                        />
                    ) : (
                        <span className="text-base font-bold">{brand.name}</span>
                    )}
                    {brand.description && <span className="text-xs text-slate-400">{brand.description}</span>}
                </div>
            ))}
        </div>
    );
  };
  
  return (
    <Card className="flex flex-col h-full border-slate-700/80 !p-0">
      <div className="p-5">
        <h3 className="text-sm font-bold bg-amber-200 text-amber-800 inline-block px-2 py-0.5 rounded-md mb-2">Module {module.id}</h3>
        <h4 className="text-xl font-bold text-slate-100">{module.title}</h4>
      </div>

      <div className="border-b border-t border-slate-700/80 flex">
        <TabButton tab="learn" label="Learn" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>} activeTab={activeTab} setActiveTab={setActiveTab} />
        <TabButton tab="practice" label="Practice" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>} activeTab={activeTab} setActiveTab={setActiveTab} />
        <TabButton tab="quiz" label="Quiz" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>} activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>

      <div className="p-5 flex-grow min-h-[250px]">
        {activeTab === 'learn' && (
             <ul className="space-y-2">
                {module.topics.map((topic, index) => (
                    <li key={index} className="group relative flex items-start text-sm">
                    <button
                        onClick={() => onTopicSelect(topic)}
                        className="flex items-start text-left w-full text-slate-400 hover:text-sky-400 transition-colors"
                        aria-label={`Learn more about ${topic.title}`}
                    >
                        <svg className="w-3 h-3 text-sky-500 mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 8 8">
                        <circle cx="4" cy="4" r="3" />
                        </svg>
                        <span>{topic.title}</span>
                    </button>
                    <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-max max-w-xs p-3 bg-slate-900 border border-slate-600 text-slate-300 text-xs rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 pointer-events-none">
                        {topic.description}
                        <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-slate-600"></div>
                    </div>
                    </li>
                ))}
            </ul>
        )}
        {activeTab === 'practice' && (
            <div className="space-y-4">
                <div>
                    <h5 className="font-semibold text-slate-200 mb-2">Daily Task</h5>
                    <div onClick={handleToggleTask} className="flex items-center p-3 bg-slate-800/50 rounded-lg cursor-pointer hover:bg-slate-700/50 transition-colors">
                        <div className={`w-5 h-5 rounded-md flex-shrink-0 flex items-center justify-center border-2 ${taskCompleted ? 'bg-sky-500 border-sky-500' : 'border-slate-500'}`}>
                        {taskCompleted && <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>}
                        </div>
                        <span className={`ml-3 text-sm ${taskCompleted ? 'line-through text-slate-500' : 'text-slate-300'}`}>{module.dailyTask.text}</span>
                    </div>
                </div>
                <div>
                    <h5 className="font-semibold text-slate-200 mb-2">Daily Activity</h5>
                    <div className="p-3 bg-slate-800/50 rounded-lg">
                        <h6 className="font-bold text-sky-400 text-sm">{module.dailyActivity.title}</h6>
                        <p className="text-slate-400 text-sm mt-1">{module.dailyActivity.description}</p>
                    </div>
                </div>
            </div>
        )}
        {activeTab === 'quiz' && (
            <ModuleQuiz quiz={module.quiz} />
        )}
      </div>

      <div className="mt-auto border-t border-slate-700/80 p-5 space-y-4">
        {module.caseStudy.length > 0 && (
            <div>
                <h5 className="text-sm font-semibold text-slate-400 mb-2">Case Study Snippets</h5>
                <div className="min-h-[40px] flex items-start">
                    {renderBrands(module.caseStudy)}
                </div>
            </div>
        )}
        {featuredCaseStudy && (
            <div>
                <h5 className="text-sm font-semibold text-slate-400 mb-2">Featured Case Study</h5>
                <div className="flex items-center flex-wrap gap-2">
                     <span className="text-md font-bold text-sky-400">{featuredCaseStudy.company}</span>
                     <span className={`text-xs font-semibold px-2 py-0.5 rounded-full whitespace-nowrap ${categoryColors[featuredCaseStudy.category] || 'bg-slate-600 text-slate-200'}`}>{featuredCaseStudy.category}</span>
                </div>
            </div>
        )}
      </div>
    </Card>
  );
};


const MilestoneCard: React.FC<{ milestone: MilestoneType; isExpanded: boolean; onToggle: () => void; onTopicSelect: (topic: Topic) => void }> = ({ milestone, isExpanded, onToggle, onTopicSelect }) => {
  const statLabels: { [key: string]: string } = {
    liveSessions: 'Live Sessions',
    caseStudies: 'Case Studies',
    cheatSheets: 'Cheat sheets',
    quizzes: 'Quizzes'
  };

  return (
    <Card className="!p-0 border-slate-700/80 overflow-hidden">
      <button onClick={onToggle} className="w-full text-left p-6 hover:bg-slate-700/20 transition-colors duration-200" aria-expanded={isExpanded}>
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center gap-4 mb-2">
                <span className="text-sm font-bold bg-slate-700 text-slate-300 px-3 py-1 rounded-full">{milestone.title}</span>
                <span className="text-sm text-slate-400">Duration: {milestone.duration}</span>
            </div>
            <h3 className="text-2xl font-bold text-slate-100">{milestone.longTitle}</h3>
          </div>
          <div className={`p-2 rounded-full transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-sky-300 mt-4 border-t border-slate-700/80 pt-4">
            {Object.entries(milestone.stats).map(([key, value]) => (value as number) > 0 && (
                <span key={key} className="flex items-center gap-2 text-slate-300">
                    <span className="text-purple-400"><StatIcon type={key} /></span>
                    <span className="font-bold">{value}</span>
                    <span>{statLabels[key]}</span>
                </span>
            ))}
        </div>
        <p className="text-slate-400 mt-4 text-sm">{milestone.description}</p>
      </button>
      
      <div className={`grid transition-all duration-500 ease-in-out ${isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
          <div className="overflow-hidden">
            <div className="p-6 border-t border-slate-700/80 bg-slate-900/50">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {milestone.modules.map(module => (
                  <ModuleCard key={module.id} module={module} onTopicSelect={onTopicSelect} />
                ))}
              </div>
            </div>
          </div>
      </div>
    </Card>
  );
};


const CurriculumView: React.FC = () => {
  const [expandedMilestoneId, setExpandedMilestoneId] = useState<number | null>(4);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);

  const handleToggle = (id: number) => {
    setExpandedMilestoneId(prevId => (prevId === id ? null : id));
  };

  const handleOpenModal = (topic: Topic) => {
    setSelectedTopic(topic);
  };

  const handleCloseModal = () => {
    setSelectedTopic(null);
  };

  return (
    <div>
      <h2 className="text-3xl font-extrabold mb-6 text-white">Course Curriculum</h2>
      <div className="space-y-6">
        {COURSE_DATA.map((milestone) => (
          <MilestoneCard
            key={milestone.id}
            milestone={milestone}
            isExpanded={expandedMilestoneId === milestone.id}
            onToggle={() => handleToggle(milestone.id)}
            onTopicSelect={handleOpenModal}
          />
        ))}
      </div>
      {selectedTopic && <TopicModal topic={selectedTopic} onClose={handleCloseModal} />}
    </div>
  );
};

export default CurriculumView;
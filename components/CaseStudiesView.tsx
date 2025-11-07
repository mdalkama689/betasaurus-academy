import React, { useState, useMemo } from 'react';
import Card from './Card';
import { CASE_STUDIES_DATA, COURSE_DATA } from '../constants';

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

const CaseStudiesView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedStudyId, setExpandedStudyId] = useState<number | null>(null);

  const categories = useMemo(() => 
    ['All', ...Array.from(new Set(CASE_STUDIES_DATA.map(s => s.category)))].sort()
  , []);

  const filteredStudies = useMemo(() => {
    if (selectedCategory === 'All') {
      return CASE_STUDIES_DATA;
    }
    return CASE_STUDIES_DATA.filter(study => study.category === selectedCategory);
  }, [selectedCategory]);

  const moduleDetailsMap = useMemo(() => {
    const map = new Map<number, { title: string; milestoneTitle: string }>();
    COURSE_DATA.forEach(milestone => {
      milestone.modules.forEach(module => {
        map.set(module.id, { title: module.title, milestoneTitle: milestone.title });
      });
    });
    return map;
  }, []);

  const handleSelectCategory = (category: string) => {
    setSelectedCategory(category);
    setExpandedStudyId(null); // Collapse open card when category changes
  };

  const handleToggleStudy = (id: number) => {
    setExpandedStudyId(prevId => (prevId === id ? null : id));
  };

  return (
    <div>
      <h2 className="text-3xl font-extrabold mb-4 text-white">Marketing Case Studies</h2>
      <p className="text-slate-400 mb-8 max-w-3xl">
        Explore real-world examples of successful marketing campaigns from iconic brands. Click on any study to see how different companies tackled challenges and achieved amazing results.
      </p>

      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => handleSelectCategory(category)}
            className={`px-4 py-1.5 text-sm font-semibold rounded-full transition-all duration-200 border ${
              selectedCategory === category
                ? 'bg-sky-500 border-sky-500 text-white shadow-md'
                : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700 hover:border-slate-600'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredStudies.map((study) => {
          const isExpanded = expandedStudyId === study.id;
          return (
            <Card key={study.id} className="transition-all duration-300 border-slate-700 hover:border-sky-500 !p-0">
              <button
                onClick={() => handleToggleStudy(study.id)}
                className="w-full text-left flex justify-between items-center cursor-pointer p-6"
                aria-expanded={isExpanded}
              >
                <div className="flex-1 pr-4">
                  <h3 className="text-xl font-bold text-sky-400">{study.company}</h3>
                </div>
                <div className="flex items-center">
                    <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full whitespace-nowrap hidden sm:block ${categoryColors[study.category] || 'bg-slate-600 text-slate-200'}`}>
                    {study.category}
                    </span>
                    <svg
                        className={`w-6 h-6 transform transition-transform duration-300 text-slate-400 ml-4 shrink-0 ${isExpanded ? 'rotate-180' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                </div>
              </button>
              
              <div className={`grid transition-all duration-500 ease-in-out ${isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                 <div className="overflow-hidden">
                    <div className="p-6 pt-4 border-t border-slate-700">
                        <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full whitespace-nowrap sm:hidden mb-4 inline-block ${categoryColors[study.category] || 'bg-slate-600 text-slate-200'}`}>
                            {study.category}
                        </span>
                        <div className="space-y-4 text-sm">
                            <div>
                            <h4 className="font-semibold text-slate-100">The Challenge:</h4>
                            <p className="text-slate-400">{study.challenge}</p>
                            </div>
                            <div>
                            <h4 className="font-semibold text-slate-100">The Solution:</h4>
                            <p className="text-slate-400">{study.solution}</p>
                            </div>
                            <div>
                            <h4 className="font-semibold text-slate-100">The Results:</h4>
                            <p className="text-slate-400">{study.results}</p>
                            </div>
                            <div className="pt-2 border-t border-slate-700/50">
                                <h4 className="font-semibold text-sky-300">Key Takeaway:</h4>
                                <p className="text-slate-300 italic">{study.keyTakeaway}</p>
                            </div>
                            {study.moduleId && study.moduleId.length > 0 && (
                                <div className="pt-2 border-t border-slate-700/50">
                                    <h4 className="font-semibold text-sky-300">Related Modules:</h4>
                                    <div className="flex flex-wrap gap-2 mt-2">
                                        {study.moduleId.map(id => {
                                            const details = moduleDetailsMap.get(id);
                                            return details ? (
                                                <span key={id} className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded-full">
                                                    {details.milestoneTitle}: {details.title}
                                                </span>
                                            ) : null;
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                 </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default CaseStudiesView;
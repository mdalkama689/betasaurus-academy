import React, { useState, useMemo, useEffect } from 'react';
import Card from './Card';
import { TOOLS_LINKS_DATA } from '../constants';
import { ToolLink } from '../types';

const ToolsView: React.FC = () => {
  const [userTools, setUserTools] = useState<ToolLink[]>(() => {
    try {
      const saved = localStorage.getItem('userAddedTools');
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Failed to parse user tools from localStorage", error);
      return [];
    }
  });

  const [isFormVisible, setIsFormVisible] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [error, setError] = useState('');

  const allTools = useMemo(() => {
    const combined = [...TOOLS_LINKS_DATA, ...userTools];
    return Array.from(new Map(combined.map(item => [item.url.toLowerCase(), item])).values())
           .sort((a, b) => a.name.localeCompare(b.name));
  }, [userTools]);

  useEffect(() => {
    localStorage.setItem('userAddedTools', JSON.stringify(userTools));
  }, [userTools]);

  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => 
    ['All', ...Array.from(new Set(allTools.map(t => t.category)))].sort()
  , [allTools]);

  const filteredTools = useMemo(() => {
    if (selectedCategory === 'All') {
      return allTools;
    }
    return allTools.filter(tool => tool.category === selectedCategory);
  }, [selectedCategory, allTools]);

  const groupedTools = useMemo(() => {
    // FIX: Explicitly cast the initial value of the reduce accumulator to fix type inference.
    return filteredTools.reduce((acc, tool) => {
      (acc[tool.category] = acc[tool.category] || []).push(tool);
      return acc;
    }, {} as Record<string, ToolLink[]>);
  }, [filteredTools]);

  const handleAddTool = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newDescription.trim() || !newUrl.trim() || !newCategory.trim()) {
      setError('All fields are required.');
      return;
    }
    try {
      new URL(newUrl);
    } catch (_) {
      setError('Please enter a valid URL (e.g., https://example.com).');
      return;
    }

    const newTool: ToolLink = {
      id: Date.now(),
      name: newName.trim(),
      description: newDescription.trim(),
      url: newUrl.trim(),
      category: newCategory.trim(),
    };

    setUserTools(prevTools => [...prevTools, newTool]);
    
    setNewName('');
    setNewDescription('');
    setNewUrl('');
    setNewCategory('');
    setError('');
    setIsFormVisible(false);
  };

  const AddToolForm = () => (
    <div className={`grid transition-all duration-500 ease-in-out ${isFormVisible ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
      <div className="overflow-hidden">
        <Card className="my-8 border-sky-600/50">
          <h3 className="text-xl font-bold mb-4 text-sky-400">Add a New Tool or Link</h3>
          <form onSubmit={handleAddTool} className="space-y-4">
            <input
              type="text"
              placeholder="Tool Name (e.g., Semrush)"
              value={newName}
              onChange={e => setNewName(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <textarea
              placeholder="Short Description"
              value={newDescription}
              onChange={e => setNewDescription(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              rows={3}
            />
            <input
              type="url"
              placeholder="Full URL (e.g., https://www.semrush.com)"
              value={newUrl}
              onChange={e => setNewUrl(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
             <input
              type="text"
              placeholder="Category (e.g., SEO & Keyword Research)"
              value={newCategory}
              onChange={e => setNewCategory(e.target.value)}
              list="categories-datalist"
              className="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <datalist id="categories-datalist">
              {categories.filter(c => c !== 'All').map(cat => <option key={cat} value={cat} />)}
            </datalist>

            {error && <p className="text-red-400 text-sm">{error}</p>}

            <div className="flex justify-end gap-4">
              <button type="button" onClick={() => setIsFormVisible(false)} className="px-6 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg font-semibold transition-colors">Cancel</button>
              <button type="submit" className="px-6 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-lg font-semibold transition-colors">Save Tool</button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );

  return (
    <div>
      <div className="flex flex-wrap justify-between items-center gap-4 mb-4">
        <h2 className="text-3xl font-extrabold text-white">Tools &amp; Links Directory</h2>
        <button
          onClick={() => setIsFormVisible(!isFormVisible)}
          className="px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 border bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700 hover:border-slate-600 flex items-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className={`w-5 h-5 transition-transform duration-300 ${isFormVisible ? 'rotate-45' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          {isFormVisible ? 'Cancel' : 'Add New Tool'}
        </button>
      </div>
      <p className="text-slate-400 mb-8 max-w-3xl">
        A curated list of useful tools and resources. Add your own discoveries to build your personal marketing toolkit.
      </p>

      <AddToolForm />

      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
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

      <div className="space-y-8">
        {/* FIX: Replaced Object.entries with Object.keys to avoid a TypeScript type inference issue. Added .sort() for consistent ordering. */}
        {Object.keys(groupedTools).length > 0 ? Object.keys(groupedTools).sort().map((category) => (
          <div key={category}>
            <h3 className="text-2xl font-bold text-sky-400 mb-4 pb-2 border-b-2 border-slate-700">{category}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {groupedTools[category].map((tool) => (
                <Card key={tool.id} className="flex flex-col justify-between hover:border-sky-500 transition-all duration-300">
                  <div>
                    <h4 className="text-lg font-bold text-slate-100 mb-2">{tool.name}</h4>
                    <p className="text-sm text-slate-400 mb-4">{tool.description}</p>
                  </div>
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-auto bg-slate-700 text-center text-sky-300 font-semibold py-2 px-4 rounded-lg hover:bg-sky-600 hover:text-white transition-colors"
                  >
                    Visit Tool &rarr;
                  </a>
                </Card>
              ))}
            </div>
          </div>
        )) : (
          <p className="text-slate-400 text-center py-8">No tools found for this category. Try adding one!</p>
        )}
      </div>
    </div>
  );
};

export default ToolsView;

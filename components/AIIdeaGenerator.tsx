import React, { useState } from 'react';
import Card from './Card';
import { generateMarketingIdeas } from '../services/geminiService';

const AIIdeaGenerator: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [ideas, setIdeas] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      setError('Please enter a topic.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setIdeas('');

    try {
      const result = await generateMarketingIdeas(topic);
      setIdeas(result);
    } catch (err) {
      setError('Failed to generate ideas. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <h3 className="text-2xl font-bold mb-4 text-sky-400">AI Marketing Idea Generator</h3>
      <p className="text-slate-400 mb-4">
        Stuck for ideas? Enter a topic, product, or business below and let AI generate some creative marketing angles for you.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-2 mb-4">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g., 'A new vegan coffee shop in Brooklyn'"
          className="flex-grow bg-slate-900 border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
          disabled={isLoading}
        />
        <button
          onClick={handleGenerate}
          disabled={isLoading}
          className="bg-sky-600 text-white font-bold py-2 px-6 rounded-md hover:bg-sky-500 transition-colors disabled:bg-slate-600 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isLoading ? (
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : 'Generate Ideas'}
        </button>
      </div>

      {error && <p className="text-red-400 mb-4">{error}</p>}

      {ideas && (
        <div className="mt-6 p-4 bg-slate-900/50 border border-slate-700 rounded-lg">
          <h4 className="text-lg font-semibold mb-2 text-white">Generated Ideas:</h4>
          <pre className="whitespace-pre-wrap text-slate-300 text-sm font-sans">{ideas}</pre>
        </div>
      )}
    </Card>
  );
};

export default AIIdeaGenerator;

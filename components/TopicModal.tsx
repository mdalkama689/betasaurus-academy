import React from 'react';
import { Topic } from '../types';
import Card from './Card';

interface TopicModalProps {
  topic: Topic;
  onClose: () => void;
}

const TopicModal: React.FC<TopicModalProps> = ({ topic, onClose }) => {
  // Prevent modal close on content click
  const handleContentClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <div
      className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <Card
        className="w-full max-w-2xl max-h-[90vh] flex flex-col !p-0"
        onClick={handleContentClick}
      >
        <div className="flex justify-between items-center p-6 border-b border-slate-700">
          <h2 className="text-2xl font-bold text-sky-400">{topic.title}</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-6 overflow-y-auto">
          <p className="whitespace-pre-wrap text-slate-300 font-sans leading-relaxed">{topic.content}</p>
        </div>
      </Card>
    </div>
  );
};

export default TopicModal;

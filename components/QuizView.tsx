import React, { useState, useCallback, useMemo } from 'react';
import { QUIZ_DATA } from '../constants';
import { QuizCard } from '../types';

const Flashcard: React.FC<{ card: QuizCard }> = ({ card }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const flipCard = () => {
    setIsFlipped(!isFlipped);
  };
  
  React.useEffect(() => {
    setIsFlipped(false);
  }, [card]);

  return (
    <div className="w-full h-80 [perspective:1000px]" onClick={flipCard}>
      <div
        className={`relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}
      >
        {/* Front of card */}
        <div className="absolute w-full h-full bg-slate-800 border-2 border-sky-500 rounded-xl flex items-center justify-center p-6 [backface-visibility:hidden]">
          <p className="text-xl md:text-2xl font-semibold text-center text-sky-300">{card.question}</p>
        </div>
        {/* Back of card */}
        <div className="absolute w-full h-full bg-sky-800 border-2 border-sky-400 rounded-xl flex items-center justify-center p-6 [transform:rotateY(180deg)] [backface-visibility:hidden]">
          <p className="text-lg md:text-xl text-center text-white">{card.answer}</p>
        </div>
      </div>
    </div>
  );
};

const QuizView: React.FC = () => {
  const [shuffledCards, setShuffledCards] = useState(() => [...QUIZ_DATA].sort(() => Math.random() - 0.5));
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % shuffledCards.length);
  }, [shuffledCards.length]);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + shuffledCards.length) % shuffledCards.length);
  }, [shuffledCards.length]);

  const shuffle = useCallback(() => {
    setShuffledCards(prev => [...prev].sort(() => Math.random() - 0.5));
    setCurrentIndex(0);
  }, []);

  const currentCard = useMemo(() => shuffledCards[currentIndex], [shuffledCards, currentIndex]);

  return (
    <div>
      <h2 className="text-3xl font-extrabold mb-6 text-white">Flashcard Quiz</h2>
      <div className="max-w-2xl mx-auto">
        <Flashcard card={currentCard} />
        <div className="flex justify-between items-center mt-6">
          <button onClick={goToPrev} className="px-6 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg font-semibold transition-colors">Prev</button>
          <span className="text-slate-400 font-medium">{currentIndex + 1} / {shuffledCards.length}</span>
          <button onClick={goToNext} className="px-6 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg font-semibold transition-colors">Next</button>
        </div>
        <div className="text-center mt-4">
           <button onClick={shuffle} className="px-6 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-lg font-semibold transition-colors">Shuffle Deck</button>
        </div>
      </div>
    </div>
  );
};

export default QuizView;

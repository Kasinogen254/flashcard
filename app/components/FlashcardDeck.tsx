// app/components/FlashcardDeck.tsx
'use client'; 

import { useState, useMemo } from 'react';

// Define the type for a single card
interface Card {
  question: string;
  answer: string;
}

// Define the props for the component
interface FlashcardDeckProps {
  cards: Card[];
}

export default function FlashcardDeck({ cards }: FlashcardDeckProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentCard = useMemo(() => cards[currentIndex], [cards, currentIndex]);
  
  const progressPercentage = useMemo(() => 
    ((currentIndex + 1) / cards.length) * 100,
    [currentIndex, cards.length]
  );

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNext = () => {
    setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % cards.length);
    }, 150);
    if (isFlipped) {
      setIsFlipped(false);
    }
  };

  const handlePrevious = () => {
    setTimeout(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === 0 ? cards.length - 1 : prevIndex - 1
      );
    }, 150);
    if (isFlipped) {
        setIsFlipped(false);
    }
  };

  return (
    <div className="w-full max-w-xl">
      {/* The Card container with perspective and a responsive aspect ratio */}
      <div className="w-full aspect-[5/3] [perspective:1000px]" onClick={handleFlip}>
        {/* The Card flipper */}
        <div
          className={`relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] ${
            isFlipped ? '[transform:rotateY(180deg)]' : ''
          }`}
        >
          {/* FRONT SIDE */}
          <div className="absolute w-full h-full rounded-xl bg-slate-800 shadow-2xl p-4 sm:p-6 md:p-8 flex items-center justify-center text-center [backface-visibility:hidden]">
            <p className="text-lg sm:text-xl md:text-2xl font-bold text-slate-100">{currentCard.question}</p>
          </div>

          {/* BACK SIDE */}
          <div className="absolute w-full h-full rounded-xl bg-purple-900 shadow-2xl p-4 sm:p-6 md:p-8 flex items-center justify-center text-center [transform:rotateY(180deg)] [backface-visibility:hidden]">
            <p className="text-base sm:text-lg md:text-xl text-purple-100">{currentCard.answer}</p>
          </div>
        </div>
      </div>

      <p className="text-center text-sm text-slate-500 mt-3 sm:mt-4">
        Click card to flip
      </p>

      {/* Progress Section */}
      <div className="my-5 sm:my-6">
        <p className="text-center text-sm mb-2 text-slate-400 font-medium">
          Card {currentIndex + 1} of {cards.length}
        </p>
        <div className="w-full bg-slate-700 rounded-full h-2.5">
          <div 
            className="bg-gradient-to-r from-purple-500 to-pink-500 h-2.5 rounded-full transition-all duration-300 ease-out" 
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex justify-between items-center mt-5 sm:mt-6">
        <button
          onClick={handlePrevious}
          className="p-3 bg-slate-700 text-slate-300 rounded-full hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all duration-200"
          aria-label="Previous card"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={handleNext}
          className="px-6 sm:px-8 py-3 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all duration-200 shadow-lg"
        >
          {/* Responsive button text */}
          <span className="hidden sm:inline">Next Card</span>
          <span className="sm:hidden">Next</span>
        </button>
      </div>
    </div>
  );
}
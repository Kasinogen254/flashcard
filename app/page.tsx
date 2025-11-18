// app/page.tsx
import path from 'path';
import fs from 'fs/promises';
import FlashcardDeck from './components/FlashcardDeck';

// The interface for our flashcard data structure
interface Flashcard {
  question: string;
  answer: string;
}

/**
 * This server-side function reads your JSON file.
 */
async function getFlashcards(): Promise<Flashcard[]> {
  const jsonDirectory = path.join(process.cwd(), 'data');
  const fileContents = await fs.readFile(path.join(jsonDirectory, 'flashcards.json'), 'utf8');
  const data = JSON.parse(fileContents);
  return data;
}

export default async function HomePage() {
  const flashcards = await getFlashcards();

  return (
    <div className="flex flex-col min-h-screen bg-slate-900 text-white font-sans">
      <main className="flex-grow flex flex-col items-center justify-center w-full p-4 sm:p-8">
          <div className="text-center mb-8 sm:mb-10 w-full max-w-2xl">
              <h1 className="text-4xl sm:text-5xl font-extrabold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
                  Mobile Dev Flashcards
              </h1>
              <p className="text-base sm:text-lg text-slate-400">
                  Sharpen your knowledge with this premium study experience.
              </p>
          </div>
        
        <FlashcardDeck cards={flashcards} />
      </main>

      <footer className="w-full text-center p-4 mt-auto">
          <p className="text-xs text-slate-600">
              Fueled by caffeine & code. Appreciate the design? Send the designer a coffee via Mpesa: 0743400734 😉
          </p>
      </footer>
    </div>
  );
}
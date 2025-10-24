import './App.css';
import { useState } from 'react';
import { languages } from './data/languages';
import Header from './components/Header';
import Banner from './components/Banner';
import Language from './components/Language';
import Word from './components/Word';
import Keyboard from './components/Keyboard';
import { getRandomWord } from './data/words';
import Confetti from 'react-confetti';

function App() {
  const [currentWord, setCurrentWord] = useState(() => getRandomWord());
  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);

  const guessedLettersInfo = guessedLetters.map((letter) => {
    return { letter, correct: currentWord.includes(letter) };
  });

  const incorrectGuesses = guessedLetters.filter(
    (letter) => !currentWord.includes(letter)
  );
  const lastGuessedLetter = guessedLetters[guessedLetters.length - 1];
  const lastGuessedLetterIncorrect = lastGuessedLetter
    ? !currentWord.includes(lastGuessedLetter)
    : false;
  const isGameWon = currentWord
    .split('')
    .every((letter) => guessedLetters.includes(letter));
  const isGameLost = incorrectGuesses.length >= languages.length - 1;
  const isGameOver = isGameWon || isGameLost;

  const languagesElements = languages.map((language, index) => (
    <Language
      key={language.name}
      name={language.name}
      backgroundColor={language.backgroundColor}
      color={language.color}
      isLost={index < incorrectGuesses.length}
    />
  ));

  function addGuessedLetter(letter: string) {
    setGuessedLetters((previousGuessedLetters) => {
      if (!previousGuessedLetters.includes(letter)) {
        return [...previousGuessedLetters, letter];
      }
      return previousGuessedLetters;
    });
  }

  function newGame() {
    setCurrentWord(getRandomWord());
    setGuessedLetters([]);
  }

  return (
    <main>
      {isGameWon && <Confetti />}
      <Header />
      <Banner
        gameStatus={{
          isGameOver,
          isGameWon,
          isGameLost,
        }}
        lastGuessedLetterIncorrect={lastGuessedLetterIncorrect}
        removedLanguage={languages[incorrectGuesses.length - 1]?.name}
      />
      <section className="language-chips">{languagesElements}</section>
      <section className="word">
        <Word
          value={currentWord}
          guessedLetters={guessedLetters}
          isGameLost={isGameLost}
        />
      </section>
      <section className="keyboard">
        <Keyboard
          handleClick={addGuessedLetter}
          guessedLettersInfo={guessedLettersInfo}
          disabled={isGameOver}
        />
      </section>
      {isGameOver && (
        <button className="new-game" onClick={newGame}>
          Novo Jogo
        </button>
      )}
    </main>
  );
}

export default App;

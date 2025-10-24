import clsx from 'clsx';

export default function Keyboard({
  handleClick,
  guessedLettersInfo,
  disabled,
}: {
  handleClick: (letter: string) => void;
  guessedLettersInfo: { letter: string; correct: boolean }[];
  disabled: boolean;
}) {
  const keyboardLetters = [
    'q',
    'w',
    'e',
    'r',
    't',
    'y',
    'u',
    'i',
    'o',
    'p',
    'a',
    's',
    'd',
    'f',
    'g',
    'h',
    'j',
    'k',
    'l',
    'ç',
    'z',
    'x',
    'c',
    'v',
    'b',
    'n',
    'm',
  ];

  const keyboardButtons = keyboardLetters.map((letter) => {
    const existingLetter = guessedLettersInfo.find(
      (info) => info.letter === letter
    );
    const className = clsx({
      correct: existingLetter ? existingLetter.correct : false,
      wrong: existingLetter ? !existingLetter.correct : false,
    });
    return (
      <button
        className={className}
        key={letter}
        onClick={() => handleClick(letter)}
        disabled={disabled}
      >
        {letter.toUpperCase()}
      </button>
    );
  });

  return <>{keyboardButtons}</>;
}

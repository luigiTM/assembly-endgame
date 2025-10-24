import clsx from 'clsx';

export default function Word({
  value,
  guessedLetters,
  isGameLost,
}: {
  value: string;
  guessedLetters: string[];
  isGameLost: boolean;
}) {
  const wordElements = value.split('').map((char, index) => {
    const className = clsx(
      isGameLost && !guessedLetters.includes(char) && 'missed-letter'
    );
    return (
      <span key={index} className={className}>
        {guessedLetters.includes(char) || isGameLost ? char.toUpperCase() : ''}
      </span>
    );
  });
  return <>{wordElements}</>;
}

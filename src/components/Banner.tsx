import clsx from 'clsx';
import { getFarewellText } from '../data/farewell';

export default function Banner({
  gameStatus,
  lastGuessedLetterIncorrect,
  removedLanguage,
}: {
  gameStatus: { isGameOver: boolean; isGameWon: boolean; isGameLost: boolean };
  lastGuessedLetterIncorrect: boolean;
  removedLanguage: string;
}) {
  const className = clsx('game-status', {
    won: gameStatus.isGameWon,
    lost: gameStatus.isGameLost,
    farewell: !gameStatus.isGameLost && lastGuessedLetterIncorrect,
  });
  return (
    <>
      <section className={className}>
        {gameStatus.isGameOver && gameStatus.isGameWon ? (
          <>
            <h2>Você ganhou</h2>
            <p>Parabéns 🎉</p>
          </>
        ) : (
          gameStatus.isGameLost && (
            <>
              <h2>Fim do jogo</h2>
              <p>Você perdeu! Melhor começar a aprender Assembly! 😭</p>
            </>
          )
        )}
        {!gameStatus.isGameOver && lastGuessedLetterIncorrect && (
          <p className="farewell-message">{getFarewellText(removedLanguage)}</p>
        )}
      </section>
    </>
  );
}

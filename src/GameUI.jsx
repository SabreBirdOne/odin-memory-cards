import { useState } from "react";
import CardDeck from "./CardDeck";

function GameUI() {
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);

  const addOnePointToScore =  () => setScore(score => score + 1);
  const updateBestScore =     () => setBestScore((score) => score > bestScore ? score : bestScore);
  const resetScore =          () => setScore(0);

  return (
    <main className="gameUI">
      <h1>Memory Card Game</h1>
      <section className="howToPlaySection">
        <h2>How to play</h2>
        <p>Pick a card in the deck below.
          <br/>Every new card earns 1 point, but a previous card will end the game.
          <br/>How many can you remember?
        </p>
      </section>
      
      <section className="scoreSection">
        <h2>Score</h2>
        <p>Current: {score}</p>
        <p>Best: {bestScore}</p>
      </section>
      
      <section className="cardDeckSection">
        <h2>Cards</h2>
        <CardDeck 
          addScoreFn={addOnePointToScore}
          updateBestScoreFn={updateBestScore}
          resetScoreFn={resetScore}
        />
        <button onClick={addOnePointToScore}>Add Score</button>
        <button onClick={updateBestScore}>Update Best Score</button>
      </section>
    </main>
  )
}

export default GameUI;

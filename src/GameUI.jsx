import { useState } from "react";
import CardDeck from "./CardDeck";

function GameUI() {
  const [scores, setScores] = useState({
    current: 0,
    best: 0
  });

  const addOnePointToScore = () => {
    setScores((scores) => {
      return {...scores, current: scores.current + 1} 
    })
  }

  const updateBestScore = () => {
    setScores((scores) => {
      return {...scores, best: scores.current > scores.best ?
        scores.current : scores.best} 
    })
  }

  const resetScore = () => {
    setScores((scores) => { return {...scores, current: 0} })
  }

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
        <p>Current: {scores.current}</p>
        <p>Best: {scores.best}</p>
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

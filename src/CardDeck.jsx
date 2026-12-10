import { useState } from "react";
import { MAX_CARDS, WORD_POOL } from "./cardDeckConfig.js";
import shuffle from "./shuffleArray.js";

function getRandomWords(count){
    let wordPoolCopy = Array.from(WORD_POOL);
    shuffle(wordPoolCopy); 
    return wordPoolCopy.slice(0, count);
}

function fetchWords(){
    let newWords = {};
    for (const word of getRandomWords(MAX_CARDS)){
        console.log("fetching definition for word: " + word);
        // fetch the definitions from the API
        newWords[word] = `placeholder definition for word ${word}`;
    }
    return newWords;
}

export default function CardDeck(){

    const [words, setWords] = useState(fetchWords());

    const getNewWords = () => setWords(fetchWords());

    return (
        <div>
            {[MAX_CARDS, Object.entries(words)].join(" ")}
            <button onClick={getNewWords}> Set New Words </button>
        </div>
    )
}
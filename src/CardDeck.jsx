import { useState, useEffect } from "react";
import { MAX_CARDS, WORD_POOL } from "./cardDeckConfig.js";
import shuffle from "./shuffleArray.js";

function getRandomWords(count){
    let wordPoolCopy = Array.from(WORD_POOL);
    shuffle(wordPoolCopy); 
    return wordPoolCopy.slice(0, count);
}

export default function CardDeck(){

    const [words, setWords] = useState({});

    useEffect(() => {
            console.log("useEffect!")

            console.log("get random words list")
            let newWordList = getRandomWords(MAX_CARDS);
            let newWords = {};

            for (const word of newWordList){
                console.log("fetching definition for word: " + word);
                // fetch the definitions from the API
                newWords[word] = `placeholder definition for word ${word}`;

            }

            // save it to the words state variable.
            setWords(newWords);
        }, 
        []
    );

    return (
        <div>
            {[MAX_CARDS, Object.entries(words)].join(" ")}
        </div>
    )
}
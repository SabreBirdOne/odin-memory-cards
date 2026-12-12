import { useState } from "react";
import { MAX_CARDS, WORD_POOL } from "./cardDeckConfig.js";
import shuffle from "./shuffleArray.js";
import Card from "./Card.jsx";

function getRandomWords(count){
    let wordPoolCopy = Array.from(WORD_POOL);
    shuffle(wordPoolCopy); 
    return wordPoolCopy.slice(0, count);
}

function fetchWords(){
    let newWords = [];
    for (const word of getRandomWords(MAX_CARDS)){
        console.log("fetching definition for word: " + word);
        // fetch the definitions from the API
        newWords.push({
            word: word,
            definition: `placeholder definition for word ${word}`,
            selected: false,
        })
    }
    return newWords;
}

export default function CardDeck(){

    const [words, setWords] = useState(fetchWords());

    const getNewWords = () => setWords(fetchWords());

    const shuffleWords = () => {
        let newWords = Array.from(words);
        shuffle(newWords);
        setWords(newWords);
    }

    return (
        <div>
            { words.map((word) => {
                return <Card 
                    key={word.word}
                    word={word.word}
                    definition={word.definition}
                    reportSelection={ (word)=>{console.log(word)}        
                    }
                />
            }) }
            <button onClick={shuffleWords}> Shuffle Cards </button>
            <button onClick={getNewWords}> Set New Words </button>
        </div>
    )
}
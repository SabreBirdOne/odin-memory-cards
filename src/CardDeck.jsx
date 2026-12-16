import { useState, useEffect } from "react";
import { MAX_CARDS, KEY } from "./cardDeckConfig.js";
import shuffle from "./shuffleArray.js";
import Card from "./Card.jsx";

const url = "https://api.giphy.com/v1/gifs/trending?api_key="
            + KEY +
            "&limit="
            + MAX_CARDS
            + "&offset=0&rating=pg-13&bundle=messaging_non_clips";

async function fetchNewCards(){
    try {
        const response = await fetch(url);
        const responseJSON = await response.json();
        return responseJSON.data.map((entry) => {
            return { 
                id: entry.id, 
                title: entry.title,
                url: entry.images.original.url,
                selected: false,
            }
        });
    } catch (error) {
        console.log(error);
        return [];
    }
}

export default function CardDeck(){

    const [cardsData, setCardsData] = useState([]);

    const getNewCards = () => { 
        fetchNewCards()
        .then((result) => { setCardsData(result) })
    };

    const shuffleCards = () => {
        let shuffledCardsData = Array.from(cardsData);
        shuffle(shuffledCardsData);
        setCardsData(shuffledCardsData);
    }

    const cardSelectedHandler = (selectedId) => {
        console.log(`Card ${cardsData.find((entry) => entry.id === selectedId).title} (${selectedId})`);
        shuffleCards();
    }

    useEffect(() => {
        fetchNewCards()
        .then((result) => { setCardsData(result) })
    }, []); /* ONLY DURING FIRST MOUNT */

    return (
        <div>
            {
                cardsData.map((entry) => {
                    return <Card 
                        key={entry.id}
                        id={entry.id}
                        title={entry.title}
                        url={entry.url}
                        onClickFn={cardSelectedHandler}
                    />
                })
            }
            <button onClick={shuffleCards}> Shuffle Cards </button>
            <button onClick={getNewCards}> Get New Cards </button>
        </div>
    )
}
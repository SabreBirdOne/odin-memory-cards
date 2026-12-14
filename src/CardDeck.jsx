import { useState } from "react";
import { MAX_CARDS, KEY } from "./cardDeckConfig.js";
import shuffle from "./shuffleArray.js";

const url = "https://api.giphy.com/v1/gifs/trending?api_key="
            + KEY +
            "&limit="
            + MAX_CARDS
            + "&offset=0&rating=pg-13&bundle=messaging_non_clips";

export default function CardDeck(){

    const [cardsData, setCardsData] = useState([]);

    async function fetchNewCards(){
        try {
            const response = await fetch(url);
            const responseJSON = await response.json();
            return responseJSON.data.map((entry) => {
                return { 
                    id: entry.id, 
                    title: entry.title,
                    url: entry.url,
                    selected: false,
                }
            });
        } catch (error) {
            console.log(error);
            return [];
        }
    }

    const getNewCards = () => { 
        fetchNewCards()
        .then((result) => { setCardsData(result) })
    };

    const shuffleCards = () => {
        let shuffledCardsData = Array.from(cardsData);
        shuffle(shuffledCardsData);
        setCardsData(shuffledCardsData);
    }

    const cardSelectedHandler = () => {
        shuffleCards();
    }

    return (
        <div>
            {
                cardsData.map((entry) => {
                    console.log(entry);
                })
            }
            <button onClick={shuffleCards}> Shuffle Cards </button>
            <button onClick={getNewCards}> Get New Cards </button>
        </div>
    )
}
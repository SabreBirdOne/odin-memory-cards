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

export default function CardDeck({ addScoreFn, updateBestScoreFn, resetScoreFn}){

    const [cardsData, setCardsData] = useState([]);

    const getNewCards = () => { 
        fetchNewCards()
        .then((result) => { 
            shuffle(result);
            return result;
         })
        .then((result) => { setCardsData(result) })
    };

    const shuffleCards = () => {
        let shuffledCardsData = Array.from(cardsData);
        shuffle(shuffledCardsData);
        setCardsData(shuffledCardsData);
    }

    const cardSelectedHandler = (selectedId) => {
        // console.log(`Card ${cardsData.find((entry) => entry.id === selectedId).title} (${selectedId})`);
        
        let newCardData = Array.from(cardsData);
        let selectedCard = newCardData.find(
            (entry) => entry.id === selectedId
        )

        const wasSelectedBefore = selectedCard.selected;
        // If card is not selected before, addOnePointToScore
        if (!wasSelectedBefore){
            selectedCard.selected = true;
            addScoreFn();
        }
        
        // If the new card is the last card, end the game
        const allCardsSelected = newCardData.reduce(
            (result, entry) => result && entry.selected,
            true
        )

        // If card is selected before, or allCardsSelected
        // end the game (resetScore, updateBestScore, getNewCards)
        if (wasSelectedBefore || allCardsSelected){
            updateBestScoreFn();
            resetScoreFn();
            getNewCards();
        } else {
            setCardsData(newCardData);
        }
        shuffleCards()                
    }

    useEffect(() => {
        fetchNewCards()
        .then((result) => { 
            shuffle(result);
            return result;
         })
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
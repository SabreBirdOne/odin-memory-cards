export default function Card({ word, definition, reportSelection }){
    // reportSelection(word): when card is selected, use this function to tell parents.
    return (
        <div onClick={() => { reportSelection(word) }}>
            <h3>{word}</h3>
            <p>{definition}</p>
        </div>
    )
}
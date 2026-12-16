export default function Card({ id, title, url }){
    return (
        <div 
            className="card"
            onClick={() => { console.log(`Card ${id} selected`) }}
        >
            <img src={url} />
            <h3>{title}</h3>
        </div>
    )
}
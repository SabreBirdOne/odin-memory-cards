export default function Card({ id, title, url, onClickFn }){
    // onClickFn: takes the Card id as an argument. 
    return (
        <div 
            className="card"
            onClick={() => {onClickFn(id)}}
        >
            <img src={url} />
            <h3>{title}</h3>
        </div>
    )
}
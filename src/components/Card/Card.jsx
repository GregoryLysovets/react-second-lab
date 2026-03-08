import "./Card.css";

function Card(props) {
  const handleClick = () => {
    alert(props.title);
  };

  return (
    <div className="card">
      <img src={props.image} alt={props.title} className="card-image" />
      <h2 className="card-title">{props.title}</h2>
      <p className="card-description">{props.description}</p>
      <button className="card-button" onClick={handleClick}>
        Дізнатися більше
      </button>
    </div>
  );
}

export default Card;
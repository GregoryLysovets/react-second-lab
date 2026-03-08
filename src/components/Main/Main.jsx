import Card from "../Card/Card";
import "./Main.css";

function Main({ cards }) {
  return (
    <main className="main">
      {cards.map((card) => (
        <Card
          key={card.id}
          title={card.title}
          description={card.description}
          image={card.image}
        />
      ))}
    </main>
  );
}

export default Main;
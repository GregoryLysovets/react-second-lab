import Card from "../Card/Card";

function Main({ cards }) {
  return (
    <div className="flex flex-wrap justify-center gap-6 p-6 bg-gray-100">
      {cards.map((card) => (
        <Card
          key={card.id}
          title={card.title}
          description={card.description}
          image={card.image}
        />
      ))}
    </div>
  );
}

export default Main;
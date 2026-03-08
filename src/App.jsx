import Main from "./components/Main/Main";
import cardsData from "./data";

function App() {
  return (
    <div>
      <Main cards={cardsData} />
    </div>
  );
}

export default App;
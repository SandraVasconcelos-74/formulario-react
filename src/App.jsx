import MainContent from "./components/MainContent";
import Card from "./components/Card";
import "./App.css";
import FeedbackForm from "./components/FeedbackForm";

function App() {
  return (
    <div className="app">
      <MainContent subtitle="Meu conteúdo React">

        <Card title="Primeiro Card">
          <p>Olá! Eu estou dentro do Card.</p>
        </Card>

        <Card title="Segundo Card">
          <p>Eu sou outro conteúdo!</p>
        </Card>

      </MainContent>

      <FeedbackForm />
      
    </div>
  );
}

export default App;


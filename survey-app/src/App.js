import { useState } from "react";
import questions from "./data/questions";
import Question from "./components/Question";
import Summary from "./components/Summary";
import "./App.css";

function App() {
  const [currentId, setCurrentId] = useState("q1");
  const [answers, setAnswers] = useState({});
  const [isComplete, setIsComplete] = useState(false);

  const question = questions.find((q) => q.id === currentId);

  function handleAnswer(selectedOption) {
    const updatedAnswers = {
      ...answers,
      [question.id]: selectedOption,
    };
    setAnswers(updatedAnswers);

    const nextId = question.next?.[selectedOption];

    if (nextId) {
      setCurrentId(nextId);
    } else {
      setIsComplete(true);
    }
  }

  function handleRestart() {
    setCurrentId("q1");
    setAnswers({});
    setIsComplete(false);
  }

  if (isComplete) {
    return (
      <div className="app">
        <div className="app-header">
          <h1>Healthcare Survey</h1>
          <p>Your responses have been recorded</p>
        </div>
        <Summary answers={answers} onRestart={handleRestart} />
      </div>
    );
  }

  return (
    <div className="app">
      <div className="app-header">
        <h1>Healthcare Survey</h1>
        <p>Please answer each question honestly</p>
      </div>
      <Question question={question} onAnswer={handleAnswer} />
    </div>
  );
}

export default App;
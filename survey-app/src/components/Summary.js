import questions from "../data/questions";
import "./Summary.css";

function Summary({ answers, onRestart }) {
  return (
    <div className="summary-container">
      <h2 className="summary-title">Your Responses</h2>
      <p className="summary-subtitle">
        {Object.keys(answers).length} questions answered
      </p>

      <ul className="summary-list">
        {Object.entries(answers).map(([id, answer]) => {
          const question = questions.find((q) => q.id === id);
          return (
            <li key={id} className="summary-card">
              <p className="summary-question">{question.text}</p>
              <p className="summary-answer">{answer}</p>
            </li>
          );
        })}
      </ul>

      <button className="restart-button" onClick={onRestart}>
        ↺ Restart Survey
      </button>
    </div>
  );
}

export default Summary;
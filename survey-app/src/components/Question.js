import "./Question.css";

function Question({ question, onAnswer }) {
  return (
    <div className="question-container">
      <p className="question-text">{question.text}</p>
      <ul className="options-list">
        {question.options.map((option) => (
          <li key={option}>
            <button
              className="option-button"
              onClick={() => onAnswer(option)}
            >
              {option}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Question;
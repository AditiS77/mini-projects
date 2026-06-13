const questions = [
  {
    id: "q1",
    text: "What is your role in healthcare?",
    options: ["Doctor", "Nurse", "Patient", "Administrator"],
    next: {
      Doctor:        "q2",
      Nurse:         "q2",
      Patient:       "q3",
      Administrator: "q4",
    },
  },
  {
    id: "q2",
    text: "How many years have you worked in healthcare?",
    options: ["Less than 1 year", "1–5 years", "6–10 years", "10+ years"],
    next: {
      "Less than 1 year": "q5",
      "1–5 years":        "q5",
      "6–10 years":       "q5",
      "10+ years":        "q5",
    },
  },
  {
    id: "q3",
    text: "How often do you visit a healthcare facility?",
    options: ["Rarely", "A few times a year", "Monthly", "Weekly"],
    next: {
      Rarely:             "q5",
      "A few times a year":"q5",
      Monthly:            "q5",
      Weekly:             "q5",
    },
  },
  {
    id: "q4",
    text: "How large is your organization?",
    options: ["1–50 staff", "51–200 staff", "201–500 staff", "500+ staff"],
    next: {
      "1–50 staff":   "q5",
      "51–200 staff": "q5",
      "201–500 staff":"q5",
      "500+ staff":   "q5",
    },
  },
  {
    id: "q5",
    text: "How satisfied are you with current healthcare technology?",
    options: ["Very Satisfied", "Satisfied", "Neutral", "Dissatisfied"],
    // no "next" → means survey is complete
  },
];

export default questions;
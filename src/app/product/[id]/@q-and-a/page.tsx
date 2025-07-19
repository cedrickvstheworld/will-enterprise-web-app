import QAItem from "./q-and-a-item";
import styles from "./q-and-a.module.css";

const qaList = [
  {
    question: "What is your name?",
    answer: "John Doe",
  },
  {
    question: "How old are you?",
    answer: "28",
  },
  {
    question: "What is your favorite programming language?",
    answer: "JavaScript",
  },
  {
    question: "Where are you located?",
    answer: "Manila, Philippines",
  },
  {
    question: "What are your hobbies?",
    answer: "Coding, reading tech blogs, and cycling",
  }
];

export default function QAndA() {
  return (
    <div className={`space-y-5 ${styles.container}`}>
      <h1 className={`text-4xl ${styles.heading}`}>Frequently Asked Questions</h1>
      <div className={`space-y-2 ${styles.qaItemContainer}`}>
        {qaList.map((i, k) => (
          <QAItem key={k} props={i} />
        ))}
      </div>
    </div>
  )
}

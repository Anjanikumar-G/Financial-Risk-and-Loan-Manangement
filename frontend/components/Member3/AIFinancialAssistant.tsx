
"use client";

import { useState } from "react";
import styles from "./AIFinancialAssistant.module.css";

type Sender = "ai" | "user";

type ChatMessage = {
  sender: Sender;
  text: string;
};

const suggestedQuestions = [
  "Summarize the current loan risk situation.",
  "How can we identify suspicious loan applications?",
  "Explain the importance of credit score.",
  "What should an employee check before approving a loan?",
];

const getAIResponse = (question: string): string => {
  const text = question.toLowerCase();

  if (text.includes("risk")) {
    return "Loan risk assessment helps employees identify applicants who may have difficulty repaying loans. Review credit scores, repayment history, existing debt, income stability, and outstanding obligations before making a decision.";
  }

  if (text.includes("fraud") || text.includes("suspicious")) {
    return "To identify potentially suspicious applications, verify identity documents, compare submitted financial information, check for unusual transaction patterns, and review repeated applications. Always investigate alerts before reaching a conclusion.";
  }

  if (text.includes("credit score")) {
    return "A credit score is an indicator of a borrower's credit history and repayment behaviour. A higher score generally indicates stronger creditworthiness, but employees should also evaluate income, existing debt, and repayment capacity.";
  }

  if (text.includes("approv") || text.includes("loan")) {
    return "Before approving a loan, verify customer identity, review income documents, calculate debt-to-income ratio, examine credit history, check repayment capacity, and follow your organisation's lending policies.";
  }

  if (text.includes("hello") || text.includes("hi")) {
    return "Hello! I am your AI Financial Assistant demo. You can ask me about loan risk, fraud alerts, credit scores, and financial assessment.";
  }

  return "I can help with loan risk analysis, fraud detection, credit scores, and loan approval considerations. Try asking a more specific question about one of these topics.";
};

export default function AIFinancialAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: "ai",
      text: "Hello! Welcome to the AI Financial Assistant. How can I help you with financial risk and loan management today?",
    },
  ]);

  const [input, setInput] = useState("");

  const sendMessage = (message: string) => {
    const question = message.trim();

    if (!question) return;

    const userMessage: ChatMessage = {
      sender: "user",
      text: question,
    };

    const aiMessage: ChatMessage = {
      sender: "ai",
      text: getAIResponse(question),
    };

    setMessages((previous) => [
      ...previous,
      userMessage,
      aiMessage,
    ]);

    setInput("");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage(input);
  };

  return (
    <main className={styles.aiAssistantPage}>
      <div className={styles.aiAssistantHeader}>
        <div>
          <h2>AI Financial Assistant</h2>
          <p>
            Your smart assistant for financial risk and loan management.
          </p>
        </div>

        <span className={styles.aiDemoBadge}>Demo Mode</span>
      </div>

      <div className={styles.aiAssistantLayout}>
        <section className={styles.aiChatSection}>
          <div className={styles.aiChatHeader}>
            <div className={styles.aiAvatar}>AI</div>

            <div>
              <h3>Financial Assistant</h3>
              <span>Frontend demonstration</span>
            </div>
          </div>

          <div
            className={styles.aiMessages}
            aria-live="polite"
            aria-label="Chat messages"
          >
            {messages.map((message, index) => (
              <div
                key={index}
                className={`${styles.aiMessageRow} ${
                  message.sender === "user" ? styles.user : styles.ai
                }`}
              >
                <div className={styles.aiMessage}>
                  <span className={styles.aiSender}>
                    {message.sender === "ai" ? "Assistant" : "You"}
                  </span>

                  <p>{message.text}</p>
                </div>
              </div>
            ))}
          </div>

          <form
            className={styles.aiInputArea}
            onSubmit={handleSubmit}
          >
            <input
              type="text"
              placeholder="Ask about loans, risk, or fraud detection..."
              value={input}
              onChange={(event) => setInput(event.target.value)}
              aria-label="Enter your question"
            />

            <button type="submit" disabled={!input.trim()}>
              Send
            </button>
          </form>
        </section>

        <aside className={styles.aiSuggestions}>
          <h3>Suggested Questions</h3>

          <p>Choose a question to get started.</p>

          {suggestedQuestions.map((question, index) => (
            <button
              key={index}
              type="button"
              className={styles.aiSuggestionBtn}
              onClick={() => sendMessage(question)}
            >
              {question}
            </button>
          ))}

          <div className={styles.aiAssistantNote}>
            <strong>Note</strong>

            <p>
              This is a frontend demo using predefined responses. It does
              not connect to an actual AI model or access real customer
              records.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
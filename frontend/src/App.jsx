import { useState, useEffect, useRef } from "react";

export default function App() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const chatRef = useRef(null);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { role: "user", text: input }];
    setMessages(newMessages);

    try {
      const res = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: input }),
      });

      const data = await res.json();

      setMessages([
        ...newMessages,
        { role: "ai", text: data.reply || "No response" },
      ]);
    } catch (err) {
      setMessages([
        ...newMessages,
        { role: "ai", text: "Error connecting to server" },
      ]);
    }

    setInput("");
  };

  // Auto scroll
  useEffect(() => {
    chatRef.current?.scrollTo({
      top: chatRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        <h1 style={styles.title}>GEMINI TERMINAL v1.0</h1>

        <div style={styles.chatBox} ref={chatRef}>
          {messages.map((msg, i) => (
            <div key={i} style={styles.line}>
              <span style={styles.prefix}>
                {msg.role === "user" ? ">" : "AI>"}
              </span>
              {msg.text}
            </div>
          ))}
        </div>

        <div style={styles.inputBox}>
          <span style={styles.prefix}>{">"}</span>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            style={styles.input}
            placeholder="type your command..."
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button style={styles.button} onClick={sendMessage}>
            SEND
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    background: "black",
    color: "white",
    minHeight: "100vh",
    fontFamily: "monospace",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "10px",
  },

  wrapper: {
    width: "100%",
    maxWidth: "800px",
    height: "95vh",
    display: "flex",
    flexDirection: "column",
  },

  title: {
    textAlign: "center",
    border: "2px solid white",
    padding: "10px",
    boxShadow: "4px 4px 0 white",
    marginBottom: "10px",
    fontSize: "clamp(14px, 3vw, 22px)", // responsive text
  },

  chatBox: {
    flex: 1,
    border: "2px solid white",
    padding: "10px",
    overflowY: "auto",
    boxShadow: "4px 4px 0 white",
    fontSize: "clamp(12px, 2.5vw, 16px)",
  },

  line: {
    marginBottom: "8px",
    wordWrap: "break-word",
  },

  prefix: {
    marginRight: "6px",
  },

  inputBox: {
    display: "flex",
    alignItems: "center",
    border: "2px solid white",
    padding: "8px",
    marginTop: "10px",
    boxShadow: "4px 4px 0 white",
    gap: "6px",
  },

  input: {
    flex: 1,
    background: "black",
    color: "white",
    border: "none",
    outline: "none",
    fontFamily: "monospace",
    fontSize: "clamp(12px, 2.5vw, 16px)",
  },

  button: {
    border: "2px solid white",
    background: "black",
    color: "white",
    padding: "6px 10px",
    cursor: "pointer",
    boxShadow: "2px 2px 0 white",
  },
};
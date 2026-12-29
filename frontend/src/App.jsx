
import { useState } from "react";
import "./App.css";

function App() {
  const [file, setFile] = useState(null);
  const [filename, setFilename] = useState("");
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState("");
  const [uploading, setUploading] = useState(false);
  const [asking, setAsking] = useState(false);
  const [error, setError] = useState("");

  const API_URL = "http://127.0.0.1:8000/api";

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a PDF first.");
      return;
    }

    setUploading(true);
    setError("");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(`${API_URL}/upload-pdf`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "PDF upload failed.");
      }

      setFilename(data.saved_file);
      setMessages([
        {
          role: "assistant",
          content: `Your PDF "${data.filename}" was uploaded successfully! You can now ask questions about it.`,
        },
      ]);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleAsk = async (e) => {
    e.preventDefault();

    if (!filename) {
      setError("Please upload a PDF before asking questions.");
      return;
    }

    if (!question.trim()) {
      return;
    }

    const currentQuestion = question.trim();

    setMessages((previous) => [
      ...previous,
      { role: "user", content: currentQuestion },
    ]);

    setQuestion("");
    setAsking(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/ask`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          filename: filename,
          question: currentQuestion,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Unable to get an answer.");
      }

      setMessages((previous) => [
        ...previous,
        { role: "assistant", content: data.answer },
      ]);
    } catch (err) {
      setError(err.message);
    } finally {
      setAsking(false);
    }
  };

  return (
    <div className="app">
      <header className="navbar">
        <div className="brand">
          <div className="brand-icon">AI</div>
          <span>Cloud AI Chatbot</span>
        </div>
        <div className="status">
          <span className="status-dot"></span>
          AI Assistant
        </div>
      </header>

      <main className="main-container">
        <section className="hero">
          <span className="eyebrow">YOUR DOCUMENT, YOUR AI ASSISTANT</span>
          <h1>
            Chat with your <span>Documents.</span>
          </h1>
          <p>
            Upload a PDF and let AI help you understand, explore and find
            answers from your documents.
          </p>
        </section>

        <section className="workspace">
          <div className="upload-card">
            <div className="section-heading">
              <div>
                <h2>Upload Document</h2>
                <p>Select a PDF to get started.</p>
              </div>
              <span className="step-number">01</span>
            </div>

            <label className="file-drop">
              <div className="upload-icon">↑</div>
              <strong>
                {file ? file.name : "Choose your PDF file"}
              </strong>
              <span>Click here to browse your computer</span>
              <input
                type="file"
                accept=".pdf,application/pdf"
                onChange={(e) => {
                  setFile(e.target.files[0] || null);
                  setError("");
                }}
              />
            </label>

            <button
              className="upload-button"
              onClick={handleUpload}
              disabled={uploading}
            >
              {uploading ? "Uploading..." : "Upload PDF"}
            </button>

            {filename && (
              <div className="file-success">
                <span>✓</span>
                Document uploaded and ready!
              </div>
            )}

            {error && <div className="error-message">{error}</div>}
          </div>

          <div className="chat-card">
            <div className="section-heading">
              <div>
                <h2>Ask Your Document</h2>
                <p>Get answers powered by Groq AI.</p>
              </div>
              <span className="step-number">02</span>
            </div>

            <div className="chat-window">
              {messages.length === 0 ? (
                <div className="empty-chat">
                  <div className="chat-icon">✦</div>
                  <h3>Start a conversation</h3>
                  <p>Upload a PDF first, then ask anything about it.</p>
                </div>
              ) : (
                messages.map((message, index) => (
                  <div
                    key={index}
                    className={`message ${message.role}`}
                  >
                    <div className="message-label">
                      {message.role === "user" ? "You" : "AI Assistant"}
                    </div>
                    <div className="message-content">
                      {message.content}
                    </div>
                  </div>
                ))
              )}

              {asking && (
                <div className="message assistant">
                  <div className="message-label">AI Assistant</div>
                  <div className="message-content">Thinking...</div>
                </div>
              )}
            </div>

            <form className="question-form" onSubmit={handleAsk}>
              <input
                type="text"
                placeholder="Ask a question about your PDF..."
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                disabled={!filename || asking}
              />
              <button
                type="submit"
                disabled={!filename || asking || !question.trim()}
              >
                {asking ? "..." : "Ask AI ↑"}
              </button>
            </form>
          </div>
        </section>

        <footer>
          Built with React, FastAPI, Python and Groq AI.
        </footer>
      </main>
    </div>
  );
}

export default App;

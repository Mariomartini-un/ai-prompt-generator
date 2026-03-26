import { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [topic, setTopic] = useState('');
  const [goal, setGoal] = useState('');
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const generatePrompt = async () => {
    if (!topic.trim() || !goal.trim()) {
      alert('Please fill in both fields!');
      return;
    }

    setLoading(true);
    setPrompt('');
    setCopied(false);
    
    try {
      const res = await axios.post('http://localhost:5000/api/generate', {
        topic,
        goal
      });
      setPrompt(res.data.prompt);
    } catch (error) {
      console.error('Error:', error);
      alert("Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      generatePrompt();
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>
          <span className="emoji">🧠</span>
          AI Prompt Generator
        </h1>
        <p className="subtitle">Create powerful AI prompts in seconds</p>
      </div>

      <div className="form-group">
        <label htmlFor="topic">📌 Topic</label>
        <input
          id="topic"
          type="text"
          placeholder="e.g., Marketing, Coding, Fitness"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          onKeyPress={handleKeyPress}
        />
      </div>

      <div className="form-group">
        <label htmlFor="goal">🎯 Goal</label>
        <input
          id="goal"
          type="text"
          placeholder="e.g., Create content, Learn faster, Build an app"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          onKeyPress={handleKeyPress}
        />
      </div>

      <button 
        className="generate-btn"
        onClick={generatePrompt} 
        disabled={loading}
      >
        {loading ? (
          <>
            <span className="loading"></span>
            Generating...
          </>
        ) : (
          '✨ Generate Prompt'
        )}
      </button>

      {prompt && (
        <div className="result success">
          <h3>
            <span className="result-icon">🎨</span>
            Your Prompt:
          </h3>
          <p>{prompt}</p>
          <button className="copy-btn" onClick={copyToClipboard}>
            {copied ? '✓ Copied!' : '📋 Copy to Clipboard'}
          </button>
        </div>
      )}

      <div className="footer">
        <p>Built with ❤️ using React & Node.js</p>
      </div>
    </div>
  );
}

export default App;
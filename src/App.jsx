import './App.css'
import { useState } from 'react'
import axios from 'axios'
import Markdown from 'react-markdown'
function App() {
  let [input, setInput] = useState("");
  let [output, setOutput] = useState("");
  let [loading , setLoading] = useState(false);

  const handleInputChange = (e) => {
    setLoading(false); // Reset loading state on input change
    setInput(e.target.value);
  };

  const handleSubmit = async () => {
    if (!input.trim()) {
      console.error("Input cannot be empty");
      alert("Please enter a valid input before submitting.");
      return;
      
    }

    setLoading(true); // Start loading state
    try {
      let response = await axios.post('https://ai-chatbox-lyai.onrender.com', { prompt : input  });
      setOutput(response.data);
      setInput("");
      setLoading(false);
    } catch (error) {
      console.error("Error:", error.response ? error.response.data : error.message);
    }finally {
      setLoading(false); // End loading state
    }
  };


  

  return (
    <div id="main">  
      <div id="left">
      <h1>Code review</h1>
      <h1>ASK me Anything</h1>
      <p>Debugging made easy with AI</p>
      <p> Write ➡️ debug ➡️ analysis ➡️ impove</p>
      <p>write ⤵️⤵️⤵️⤵️ here</p>

       <div id='inputs'><input placeholder='write your code here' type="text" value={input} onChange={(e)=> handleInputChange(e)}/>
       <button onClick={handleSubmit} disabled={loading}>
          {loading ? "Sending..." : "Send"}
        </button>
        </div>
      </div>
      <div id="right" className={loading ? 'loading-text' : ''}>
  {loading ? 'Loading...' : <Markdown>{output.response}</Markdown> || output ||  "Ask me anything" }
</div>
    </div>
  )
}

export default App

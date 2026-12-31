import{useState]from"react";
import"./Chatbot.css";

function Chatbot(){
  const[message,setMessage]=
    useState("");
  const[message,setMessage]=
    useState([]);
  function sendMessage(){
    if(message.trim()==="")return;
    setMessage([...messages,message]);
    setMessage("");
  }
  return(
    <div className=""Chatbot-container">
    <h2>AI Education Assistant</h2>

      {messages.map((msg, index)=>(
      <p key={index}>[msg}</p>
      ))}
      <input
        placeholder ="Ask your question..."
    value={message}
    onChange={(e)=>
  setMessage(e.target.value)}
/>
<button onClick={sendMessage}
>Send</button>
  </div>
);
}

export default Chatbot;

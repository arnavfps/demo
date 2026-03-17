import { useState } from "react"

function Chat() {

  const [message, setMessage] = useState("")
  const [reply, setReply] = useState("")

  const sendMessage = async () => {

    const res = await fetch("http://localhost:5000/chat",{
      method:"POST",
      headers:{ "Content-Type":"application/json"},
      body:JSON.stringify({message})
    })

    const data = await res.json()
    setReply(data[0].generated_text)

  }

  return (
    <div>

      <h1>AI Chatbot</h1>

      <input
        value={message}
        onChange={(e)=>setMessage(e.target.value)}
      />

      <button onClick={sendMessage}>Send</button>

      <p>{reply}</p>

    </div>
  )
}

export default Chat
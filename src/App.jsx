import './index.css'
import ChatText from './components/ChatText'
import ChatInput from './components/ChatInput'
import { useRef, useEffect, useState } from "react"

function App() {

  const [chatMessages, setChatMessages] = useState(
    [
      {
        id: "id1",
        message: "hello",
        sender: "user"
      },
      {
        id: "id2",
        message: "how can i help you",
        sender: "AI"
      }
    ]
  )
  const boxRef = useRef(null)

  useEffect(() =>{
    const container = boxRef.current
    if(container){
      container.scrollTop = container.scrollHeight
    }
  }
)

      return (
        <>
          <div className="app">
            <div className="chat-box" >

              <div className="chat-messages" ref={boxRef}>
                {chatMessages.map((msg) => (
                  <ChatText
                    key={msg.id}
                    message={msg.message}
                    sender={msg.sender}
                  />
                ))}
              </div>

              <ChatInput
                chatMessages={chatMessages}
                setChatMessages={setChatMessages}
              />

            </div>
          </div>

        </>
      )
  }

export default App

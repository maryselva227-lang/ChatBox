import { useState } from "react"

function ChatInput({ chatMessages, setChatMessages }) {
    const [inputText, setInputText] =useState("")
    
    
    function handleChange(e){
        setInputText(e.target.value)
    }


    function chatResponse(inputText){
        const msg = inputText.toLowerCase();

        if(msg.includes('hi') || msg.includes('hey') ){
            return "Hii user"
        }

        else{
            return "notfound"
        }

    }
    

    function clickBtn(){

        const newMessage = [
            ...chatMessages,
            {
                message: inputText,
                sender: "user",
                id: crypto.randomUUID()
            }
        ]
        setChatMessages(newMessage)


        const chatReply = chatResponse(inputText)

        setTimeout(() => {
            setChatMessages([
                ...newMessage,
                {
                    message: chatReply,
                    sender:"AI",
                    id:crypto.randomUUID()
                }
            ])
        },1000)

        setInputText("")
    }
    function handleKeyDown(e) {
        if (e.key === "Enter") {
            clickBtn()
            
        }
            
    }

    return (
        <>
           <div className="chat-input">
               <input 
                  value={inputText} 
                  onChange={handleChange}
                  onKeyDown={handleKeyDown}
                  placeholder ="Send a messages.." size={50} 
                />
                <button onClick={clickBtn}>Send</button>
           </div>
        </>
    );
}
export default ChatInput 
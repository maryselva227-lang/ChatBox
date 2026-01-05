import AI from "../assets/AI.jpg"
import user from "../assets/users.png"


function ChatText({ message, sender}) {
    return (
        <>
         <div className={`chat-message ${sender}`}>



            {sender ==="AI" && (

                <img src={AI} className="avatar" width={50} />
            )}
            <div className="chat-bubble">{message}</div>

            {sender ==="user" && (
                <img src={user} className="avatar" width={30} />
            )}
         </div>
        </>
    )
}
export default ChatText
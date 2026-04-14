import { useEffect, useRef, useState } from "react";
import ws from "../helpers/ws";

interface ChatMessages {
  userId: string;
  content: string;
}

const ChatClient = () => {
  const [messages, setMessages] = useState<ChatMessages[]>([]);
  const [chatInput, setChatInput] = useState("");
  const hasJoined = useRef(false);
  const [clientId, setClientId] = useState("");
  //   const [otherChatRoomId,setOtherChatroomId]=

  const handleSubmit = (e: any) => {
    e.preventDefault();
    ws.send(
      JSON.stringify({
        type: "message",
        payload: {
          message: chatInput,
        },
      }),
    );
    //   console.log(roomId, userId);
  };

  useEffect(() => {
    const handleOpen = () => {
      const urlParmas = new URLSearchParams(window.location.search);
      const roomId = urlParmas.get("roomId")!;
      const userId = urlParmas.get("userId")!;
      setClientId(userId);

      if (hasJoined.current) return;
      ws.send(
        JSON.stringify({
          type: "join",
          payload: {
            roomId,
            userId,
          },
        }),
      );

      hasJoined.current = true;
    };

    // this is how to check that onpen runs afer the connection is establised , If not do this the websokcet is in other file where the compnent mounts and whe this component moounts it to late of .open to run
    if (ws.readyState === WebSocket.OPEN) handleOpen();
    else ws.onopen = handleOpen;

    ws.onmessage = (event) => {
      let data = JSON.parse(event.data);
      let message = data["content"];
      let userId = data["userId"];
      console.log(event.data);
      console.log(message, userId, data);

      setMessages((prev) => [...prev, { userId, content: message }]);
    };
  }, []);

  useEffect(() => {
    console.log(messages);
  }, [messages]);

  return (
    <>
      <input value={chatInput} onChange={(e) => setChatInput(e.target.value)} />
      <br />
      <button type="submit" onClick={handleSubmit}>
        Send
      </button>
      <br />
      <br />
      <div>
        <h1>Chat</h1>
        <div style={{ overflowY: "scroll" }}>
          {messages.map((elem) => (
            <h2
              style={
                elem.userId === clientId
                  ? { textAlign: "right" }
                  : { textAlign: "left" }
              }
            >
              {elem.userId} : {elem.content}
            </h2>
          ))}
        </div>
      </div>
    </>
  );
};

export default ChatClient;

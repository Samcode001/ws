// import React, {  useState } from "react";
// import ws from "../helpers/ws";

// const ChatBox = () => {
//   const [messages, setMessages] = useState([1, 2, 3, 4]);
//   const [chatInput, setChatInput] = useState("");

//   //   useEffect(() => {

//   //   }, []);
//   ws.onmessage = (elem) => {
//     console.log(elem);
//   };
//   const handleMessage = (e: React.MouseEvent<HTMLButtonElement>) => {
//     e.preventDefault();
//     ws.send(chatInput);
//   };
//   return (
//     <>
//       <div>
//         chat box
//         <div>{messages.map((ele) => ele)}</div>
//         <input
//           value={chatInput}
//           onChange={(e) => setChatInput(e.target.value)}
//         />
//         <button type="submit" onClick={handleMessage}>
//           {" "}
//           Submit{" "}
//         </button>
//       </div>
//     </>
//   );
// };

// export default ChatBox;

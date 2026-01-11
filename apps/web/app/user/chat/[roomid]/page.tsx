export default function ChatRoom() {
  return (
    <div
      className="flexContainer"
      style={{
        padding: "80px",
        alignSelf:"center"
      }}
    >
      <div
        style={{
          backgroundColor: "powderblue",
          paddingTop: "480px",
          height: "400px",
          width: "250px",
          alignSelf:"center"
        }}
      >
         <div>
            <input 
        style={{
           width:"180px",
           height:"30px",
           borderRadius:"5px",
           borderStyle: "hidden"
        }}
        placeholder="send your message" />

         <button style={{
           width:"70px",
           height:"30px",
           backgroundColor:"black",
           


         }}>
            send
         </button>
         </div>
        
      </div>
    </div>
  );
}

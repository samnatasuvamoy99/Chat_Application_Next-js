"use client"
import { Button } from "@repo/ui/button";
import { TextInput } from "@repo/ui/text-input-box";
import {useRouter} from "next/navigation";

export default function Home() {

   const router = useRouter()
  return (
    <div style={{
      height: "100vh",
      width: "100vw",
      background: "black",
      display: "flex",
      justifyContent: "center",
      justifyItems: "center"
    }}>

      <div style={{
        display: "flex",
        justifyContent: "center",
        flexDirection: "column"
      }}>
        <TextInput onChange={()=>{
           alert("welcome to my chat application")
        }} size="big" placeholder="Write something Here ">

        </TextInput>
        <Button routerlink="user/chat/1234" >
          Join Room
        </Button>
      </div>

    </div>
  );
}

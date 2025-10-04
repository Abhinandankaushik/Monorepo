"use client"
import { TextInput } from "@repo/ui/text-input"
import { useRouter } from "next/navigation"
import { useState } from "react";




export default function Home() {
  const router = useRouter();
  const [inputValue, setInput] = useState();

  return (
    <div>

      <TextInput placeholders="Name" Change={(e: any) => setInput(e.target.value)} />
      <button
        onClick={() => { router.push(`/chat/${inputValue}`); console.log(inputValue) }}
      >Join Room</button>
    </div>
  );
}

"use client"
import Image from "next/image";

export default function Home() {
  const handleClick = async () => {
    let data = {
      name: "divyanshu",
      age: 19
    }
    let a = await fetch("/api/add", {
      method: "POST", headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });
    let res = await a.json()
    console.log(res)
  }
  return (
    <div>
      Api Demo <br />
      <button onClick={handleClick}>Click Me</button>
    </div>
  );
}

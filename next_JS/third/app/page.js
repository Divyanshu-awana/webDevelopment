import Image from "next/image"; // Helps to render image faster and in less size 

export default function Home() {
  return (
    <div>
      Home
      <Image src = "https://images.unsplash.com/photo-1586810724476-c294fb7ac01b?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      width = {400}
      height = {400}>
      </Image>
    </div>
  );
}

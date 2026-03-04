import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
function App() {
  const [cards, setCards] = useState([]);
  const fetchData = async () => {
    let a = await fetch("https://jsonplaceholder.typicode.com/posts")
    let data = await a.json();
    setCards(data);
    console.log(data);
  }
  useEffect(() => {
    fetchData(); 
  }, []);

  return (
    <>
      <div>
        <div className="container mx-auto p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {cards.map((card) => {
            return <div key={card.id} className="card border border-gray-300 rounded-lg p-4 shadow-md">
              <h1>{card.title}</h1>
              <p>{card.body}</p>
              <span> By User: {card.userId} </span>
            </div>
            })}
        </div>
      </div>

    </>
  )
}

export default App

import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <div className="container  bg-purple-100 border border-purple-200 rounded-lg shadow-md p-4 mx-auto my-4 max-w-md">
        <h1 className="text-xl font-bold text-purple-800">Welcome to TODO List</h1> 
      </div>
    </>
  )
}

export default App

import { useState } from 'react'
import './App.css'
import { Link } from 'react-router'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <p><Link to="/register">register</Link></p>
        <p><Link to="/login">login</Link></p>
      </div>
    </>
  )
}

export default App

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import GreetingCard from './components/GreetingCard'

function App() {
  const [count, setCount] = useState(0)

  return (
      <div>
          <h1>Hello React</h1>
          <GreetingCard name="David" message="You're gonna keep winning" />
          <GreetingCard name="Mary" message="Keep winning!" />
          <GreetingCard name="Favour" message="React WIN!" /> 
      </div>
        
  )
}

export default App

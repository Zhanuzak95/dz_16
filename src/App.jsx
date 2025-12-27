import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MainDashboard from './components/MainDashboard/MainDashboard.jsx'
import Header from './Header.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="min-h-screen bg-slate-900">
      <Header />
      <MainDashboard />
      </div>
    </>
  )
}

export default App;
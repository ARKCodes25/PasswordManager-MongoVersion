import { useState } from 'react'
import './output.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Manager from './components/Manager'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
      <Navbar/>
      <Manager/>
   
      <div className='relative bottom-0'>
      <Footer/>
      </div>
    </>
  )
}

export default App
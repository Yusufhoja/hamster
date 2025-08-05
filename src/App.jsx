
import { useState } from 'react'
import './App.css'

function App() {
const[number, setNumber]=useState(0)
const[num, setNum]=useState(false)
const[ozgar, setOzgar]=useState('+1')
const[img, setImg]=useState("/1.png")
let a=()=>{
  setNumber(number+1)
  setNum(true)
  number>4?setOzgar("+2"):""
  setTimeout(()=>{
    setNum(false)},500)
  number>5?setNumber(number+2):""
  number>3?setImg("/2.png"):""
  number>7?setImg("https://krüptovaluuta.ee/wp-content/uploads/2024/05/hamster-1.png"):""
  number>14?setImg("/4.png"):""
  number>20?setImg("/5.png"):""

}
  return (
    <div>
      <p>{number}</p>
      {/* <img onClick={a} style={{width:"500px"}} src={number>5? "https://static.hamsterkombatgame.io/hamsters/11.png":""} /> */}
      <img style={{width:"500px"}} onClick={a} src={img} alt="" />
      {num && <h1 className='plus'>{ozgar}</h1>} 
      
    </div>
  )
}

export default App

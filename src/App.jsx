import { useState } from 'react'
import heroImg from './assets/chocolate.png'

import './App.css'
import { contador } from '../utils/contador.js'
import { mejoramor } from '../utils/mejorador2.js'

function App() {
  
  const [count, recuento] = useState(0);
  const [click, clicker] = useState(1);
   
  return (
    <>
      <section id="center">
      <h1>Cookie Clicker</h1>
        <div className="hero">
          <img src={heroImg}   width="370"  alt="" 
          onClick={() =>{ recuento(contador(count, click))}}
          />
          
        <div>
        <button
          className="counter"
           onClick={() => {
            const [ salida1, salida2 ] = mejoramor(count, click, 20, 3)
            recuento(salida1)
            clicker(salida2)

            }}>20c x mejorar +3 Cookies
            </button>
            
            
        </div>
        <button
          className="counter"
           onClick={() => {
            if (count >= 70) {
              recuento(count -70)
              clicker(click + 20);
            }}}>70c x mejorar +20 Cookies
            </button>
          <h1>
          {count}
          </h1>
        </div>
        
      </section>
      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App

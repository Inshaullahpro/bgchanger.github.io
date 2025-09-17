import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [color, setColor] = useState("olive");
  console.log("the color value: ",color);

  return (
    <div className="duration-200 w-[90vw] h-[90vh] border-2 border-red-500"
    style={{backgroundColor:color}}
    >
      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">
          <button
          onClick={() => setColor("red")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-sm"
          style={{backgroundColor:"red"}}
          >Red</button>
          <button
           onClick={() => setColor("green")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-sm"
          style={{backgroundColor:"green"}}
          >Green</button>
          <button
           onClick={() => setColor("blue")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-sm"
          style={{backgroundColor:"blue"}}
          >blue</button>
          <button
          onClick={() => setColor("yellow")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-sm"
          style={{backgroundColor:"yellow"}}
          >yellow</button>
          <button
          onClick={() => setColor("black")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-sm"
          style={{backgroundColor:"black"}}
          >black</button>
          <button
          onClick={() => setColor("pink")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-sm"
          style={{backgroundColor:"pink"}}
          >pink</button>
          <button
          onClick={() => setColor("white")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-sm"
          style={{backgroundColor:"white"}}
          >white</button>
          <button
          onClick={() => setColor("gray")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-sm"
          style={{backgroundColor:"gray"}}
          >gray</button>
          <button
          onClick={() => setColor("purple")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-sm"
          style={{backgroundColor:"purple"}}
          >purple</button>
        </div>
      </div>
    </div> 
   
  )
}

export default App


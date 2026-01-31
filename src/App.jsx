import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react'
import TimerComponent from './components/TimerComponent'
import DataFetcher from './components/DataFetcher'
import ResizeComponent from './components/ResizeComponent'
import MultiEffectComponent from './components/MultiEffectComponent'
function App() {
  // const [count, setCount] = useState(0);
  // const [total,setTotal] = useState(1);


  //variation 1: clicks on every render 
  // useEffect(()=> {
  //   alert("i will work on every render")
  // })


  //variation 2: runs on only first render 
  // useEffect(()=>{
  //   alert("will work for first render only")

  // },[])

  //variation 3
  // useEffect(()=>{
  //   alert("I will run every time when count is updated")
  // })

  //variation 4
  //multiple dependencies
  // useEffect(()=>{
  //   alert("I will run everytime count/total is updated")
  // },[count,total]);

  //variation5:
  //add a cleanup function
  // useEffect(()=>{
  //   alert("Count is updated")
  //   return()=>{ //---> cleanup function
  //     alert("Count is unmounted from ui");
  //   }//prev val count is removed or unmounted and a new count comes up 
  // },[count])



  // function handleClick(){
  //   setCount(count+1);
    
  // }
  // function handleClicktotal(){
  //   setTotal(total+1);

  // }
  return (
    <>
      {/* <button onClick={handleClick}>Update Count</button>
      <p>Update Total: {count}</p>
      <button onClick={handleClicktotal}>Update total</button>
      <p>Total is : {total}</p> */}
      {/* <TimerComponent/> */}
      {/* <DataFetcher/> */}
      {/* <ResizeComponent/> */}
      <MultiEffectComponent/>
    </>
  )
}

export default App

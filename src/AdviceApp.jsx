import { useEffect, useState } from "react"


const AdviceApp = () => {
    const [advice,setAdvice] =useState("Please click button to get Advice");
    const [count,setCount] = useState(0);

    async function getAdvice(){
        const result =await fetch("https://api.adviceslip.com/advice");
        // console.log(result);
        
        const data = await result.json();
        setAdvice(data.slip.advice)
        setCount((c)=> c + 1);
       
        useEffect(function(){
        getAdvice();
        },[]);
         
    }
  return (
    <div>
      <h3>{advice}</h3>
      <button onClick={getAdvice}>Get advice</button>
      <p>You have read <b>{count}</b> pieces of advice</p>
    </div>
  )
}

export default AdviceApp

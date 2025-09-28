import { useEffect, useState } from "react"

function Color(){
const[count,setCount]=useState (0)

useEffect(()=>{
   fetch('https://jsonplaceholder.typicode.com/todos/1')
      .then(response => response.json())
      .then(json => setCount(json))
},[]);
    return(
        <>
            <h2>I've rendered {count.title} times!</h2>
        </>
    )
}
export default Color;
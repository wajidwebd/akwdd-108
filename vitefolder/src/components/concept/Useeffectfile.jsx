import axios from 'axios';
import React, { useEffect, useState } from 'react'

export const Useeffectfile = () => {
    // Useeffect act as a side effect.
    const [mynumber,setMynumber] = useState(0);
    const [sideremove,setSideremove] = useState([]);
    console.log(sideremove);
    

    useEffect(()=>{
        axios.get("https://jsonplaceholder.typicode.com/todos/1").then((datas)=>{
            setSideremove(datas.data);            
            // setSideremove(output.data);        
        })

        // setNewnumber(mynumber*12)
    },[mynumber])

    // axios.get("url").then((output)=>{
    //     console.log(output.data);
        
    // })



  return (
    <div>
        {sideremove.title}
        <input type="number" onChange={(e)=>setMynumber(e.target.value)}/>
        <input type="text" />
    </div>
  )
}

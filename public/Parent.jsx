import { Child } from "./Child"
import React from "react"
export const Parent=()=>{
    const hello =()=>{
      'hello'
    }
return(
<Child onClick={hello}/>
)
}
import React from "react"
import Recipeslist from "./Recipes"


function App() {
  return(
    <div className="border border-3 m-5 p-5 border-success">
      <h1 style={{textDecoration:"underline",marginLeft:"30%",color:"red"}}>Our Special Recipes Here:</h1>
      <Recipeslist></Recipeslist>
    </div>
  )
}

export default App

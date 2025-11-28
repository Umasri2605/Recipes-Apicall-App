import React, { useEffect } from "react"
import './Recipes.css'
function Recipeslist(){
  var[recipes,setrecipes]=React.useState([]);
  
  useEffect(function () {
    fetch('https://dummyjson.com/recipes')
    .then((res)=>res.json())
    .then((data)=>{
     setrecipes([...data.recipes]);
  });
},[])

  return(
    <div className="border border-1 border-secondary p-4 m-4 bg-light" >
    {/* <h1>Recipes Length:{recipes.length}</h1> */}
    <ul className="recipes-list">
    {
      recipes.map((recipe)=>{
      return (
      <li>
        <img src={recipe.image}  style={{width:"150px",height:"150px"}}alt=""/> 
        <h5>{recipe.name.slice(0,20)}</h5>
        <div className="footer">
        <h5>{recipe.rating}<i class="bi bi-star-fill"></i></h5>
        <h5>From:{recipe.cuisine}</h5>
        </div>
        </li>
      )
      })
    }
      </ul>
    </div>
  )
}
export default Recipeslist
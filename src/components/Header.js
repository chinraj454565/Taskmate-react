
import logo from "../assets/logo.svg"
import {useState, useEffect} from "react";
export const Header = () => {

  const [theme, setTheme]=useState(localStorage.getItem("theme")||"light")
  useEffect(()=>{
    document.documentElement.removeAttribute("class")
    localStorage.setItem("theme",theme)
    document.documentElement.classList.add(theme)
  },[theme])

  return (
    <header>
      <div className="logo">
        <img src={logo} alt="Taskmate Logo" />
        <span>Taskmate</span>
      </div>
      <div className="themeSelector" >
         <span onClick={()=>setTheme("light")} className={theme==="light"?"light activeTheme":"light"}></span>
         <span onClick={()=>setTheme("medium")} className={theme==="medium"?"medium activeTheme":"medium"}></span>
         <span onClick={()=>setTheme("dark")} className={theme==="dark"?"dark activeTheme":"dark"}></span>
         <span onClick={()=>setTheme("gOne")} className={theme==="gOne"?"gOne activeTheme":"gOne"}></span>
         <span onClick={()=>setTheme("gTwo")} className={theme==="gTwo"?"gTwo activeTheme":"gTwo"}></span>
         <span onClick={()=>setTheme("gThree")} className={theme==="gThree"?"gThree activeTheme":"gThree"}></span>
      </div>  
   </header>
  )
}

import React from 'react'
import './Preloader.css'
import Logo from "../../assets/ChefGroq/logo.png"

export default function Preloader({isLoading}){
  return(
    <div className={isLoading ? "preloader-container" : "preloader-container slide-up"}>
      <div className="text">
        <img src={Logo} alt="Chef Groq Logo"/>
        <p><span className={isLoading ? "groq" : "groq slide-up"}>Chef Groq</span>Welcomes You</p>
      </div>
      <div className="custom-loader">
        <div className="load"></div>
      </div>
    </div>
  )
}
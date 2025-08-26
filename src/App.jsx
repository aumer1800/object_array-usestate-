import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Number_state from './components/change_number/chang_number_state';
import String_State from './components/change_string/change_string';
import Object_change from './components/object/object_change';
import Array from './components/array/array';
import Bool from './components/boolean/boolean';
function App() {

  return (
    <>
    <div className="main-text">
    <h1>useState</h1>
    <p>We use useState in React to store and manage values (state) in a function component. It lets the component remember data (like user input, counters, etc.) and update the UI when that data changes.</p>
    </div>
    <div className="main">
     <Number_state></Number_state> 
     <String_State></String_State>
     <Bool></Bool>
     <Object_change></Object_change>   
     <Array></Array>
     </div>
    </>
  )
}

export default App

import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import './../styles/App.css';
import Layout from "./Layout";
import Grooming from "./Grooming";
import Jewellery from "./Jewellery";
import Shirt from "./Shirt";
import Trouser from "./Trouser";


const App = () => {
  return (
    <Router>
    <div>
      <nav>
        <ul>
        <li><Link to="#">Home</Link></li>
        <br/>
        <li><Link to="/women">Women</Link></li>
        </ul>
      </nav>
      
        <Routes>
          <Route path="/women" element={<Layout/>}/>
          <Route path="/women/Grooming" element={
            <Grooming/>}/>
          <Route path="/women/Jewellery" element={<Jewellery/>}/>
          <Route path="/women/Shirt" element={<Shirt/>}/>
          <Route path="women/Trouser" element={<Trouser/>}/>
        </Routes>
    </div>
      </Router>
  )
}

export default App

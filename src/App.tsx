import React from 'react';
import './App.css';
import UploadImage from "./layout/uploadImage";
import {BrowserRouter, Route, Routes} from "react-router-dom";

function App() {
  return (
    <div className="App">
        <BrowserRouter>
            <Routes>
                  <Route path="/" element={<UploadImage/>}></Route>
            </Routes>
        </BrowserRouter>
    </div>
  );
}

export default App;

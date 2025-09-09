import "./App.css";
import React from "react";

import LotteryGame from "./LotteryGame";


function App() {
  return (
    <>
      <h2 style={{textAlign:"center"}}>LotteryGame : Understanding State Design Principle</h2>
    <LotteryGame n={4} winningSum={20}/>

    </>
  );
}

export default App;

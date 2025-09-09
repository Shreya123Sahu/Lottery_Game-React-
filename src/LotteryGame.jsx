import React, { useState } from "react";
import "./LotteryGame.css";
import { generateTicket,generatedSum } from "../helper.js";
import Ticket from "./Ticket.jsx";

export default function LotteryGame({n=3,winningSum=15}) {
  let [ticket, setTicket] = useState(generateTicket(n));
  let genNewTicket = ()=>{
  setTicket(generateTicket(n))
  }
  const isWinning = generatedSum(ticket)=== winningSum;

  return (
    <div className="container">
      <h1 className="heading">💎"Lottery Game"💎</h1>
      <div>
        <Ticket ticket={ticket}/>
      </div>
      <h3 className="win">{isWinning && "Congratulations🎉 , you Won !!"}</h3>
      <button className="button" onClick={genNewTicket}>Generate Ticket</button>
    </div>
  );
}

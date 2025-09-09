import React from "react";
import TicketNumber from "./TicketNumber";
import "./Ticket.css";

export default function Ticket({ticket}) {
    return(
        <>
        <div className="ticket-container">
            {ticket.map((val,indx)=>{
            return <TicketNumber key={indx} num={val}/>
        })}
        </div>
        </>
    )
}
import React, { useState, useEffect } from "react";
import Color from "./Color";
import ToDoList from "./ToDoList";
import TraficLight from "./TraficLight";
import TodoApp from "./TodoApp";
import Trafic from "./Trafic";


export default function App() {
 
  return(
    <>
    <Color />
    <ToDoList />
    <Trafic />
    <TodoApp />
    <TraficLight />
    </>
  );
  
}

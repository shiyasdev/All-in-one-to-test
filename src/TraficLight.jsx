import React, { useEffect, useState } from "react";

function TraficLight() {
  const [value, setValue] = useState(0);
  const colors = ["red", "yellow", "green"];

  const [stop ,setStop ] =useState(false);


  useEffect(() => {
    if (!stop) return
    const interval = setInterval(() => {
      setValue((pre) => (pre + 1) % colors.length)
    }, 2000);
    return () => clearInterval(interval)
  },[stop,colors])

  
  return (
    <div style={{
      background:"black",
      width:"150px",
      height:"300px",
      borderRadius:"20px",
    }}>
      <div style={{
        background:colors[value] === "red" ? "red" : "gray",
        borderRadius:"50%",
        width:"60px",
        height:"60px",
        margin:"10px auto",
      }}></div>
      <div style={{
        background:colors[value] === "yellow" ? "yellow" : "gray",
        borderRadius:"50%",
        width:"60px",
        height:"60px",
        margin:"10px auto",
      }}></div>
      <div style={{
        background:colors[value] === "green" ? "green" : "gray",
        borderRadius:"50%",
        width:"60px",
        height:"60px",
        margin:"10px auto",
      }}></div>
      <button onClick={() => setStop(!stop)}>{stop ? "Stop" : "Start"}</button>
    </div>
  );
}

export default TraficLight;

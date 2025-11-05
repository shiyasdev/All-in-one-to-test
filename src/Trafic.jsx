import React, { useEffect, useState } from "react";

function Trafic() {

    const [value ,setValue ] =useState(0);
    const colors = ["red","yellow","green"]
    const [stop ,setStop ] = useState(false)

    useEffect(() => {
        if(!stop) return
        const interval = setInterval(() => {
            setValue((pre) => (pre + 1) % colors.length)
        }, 1000);
        return () => clearInterval(interval)
    },[stop,colors])

  return (
    <div style={{
        background:"black",
        width:"100px",
        height:"260px",
        borderRadius:"20px",
        padding:"15px"
    }}>
        <div style={{
            background:colors[value] === "red" ? "red" : "gray",
            width:"60px",
            height:"60px",
            borderRadius:"50%",
            margin:"10px auto",
        }}></div>
        <div style={{
            background:colors[value] === "yellow" ? "yellow" : "gray",
            width:"60px",
            height:"60px",
            borderRadius:"50%",
            margin:"10px auto",
        }}></div>
        <div style={{
            background:colors[value] === "green" ? "green" : "gray",
            width:"60px",
            height:"60px",
            borderRadius:"50%",
            margin:"10px auto",
        }}></div>
        <div>
            <button onClick={() => setStop(!stop)}
                    style={{
                        background:colors[value],
                        width:"80px",
                        height:"30px",
                        margin:"10px ",
                        borderRadius:"20px",
                    }}
                >{stop ? "Stop" : "Start"}</button>
        </div>
    </div>
    );
}

export default Trafic;

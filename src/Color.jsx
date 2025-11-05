import { ChangeColor } from "./Store";
import { useDispatch, useSelector } from "react-redux";
import React, { useEffect, useState } from "react";

const Color = () => {
  const dispatch = useDispatch();
  const color = useSelector((state) => state.color.value);

  const [value, setValue] = useState(0);
  const colors = ["red", "green", "blue"];

  useEffect(() => {
    dispatch(ChangeColor(colors[value]))
  },[value,dispatch])

  const handleClick = () => {
    setValue((pre) => (pre + 1) % colors.length)
  }

  return (
    <div style={{
        background:color
    }}>
      <button onClick={handleClick}>Click</button>
    </div>
  );
};


export default Color;

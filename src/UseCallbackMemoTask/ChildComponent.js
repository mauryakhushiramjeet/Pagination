import { memo } from "react";
import React from "react";

const ChildComponent =React.memo(({ buttonName ,handleCount}) => {
  console.log(`Child component re-render again`);
  return <div className="mt-10">
    <button className="px-10 py-1 bg-black text-white shadow-2xl cursor-pointer"onClick={handleCount}> child {buttonName}</button>
  </div>;
})

export default ChildComponent;

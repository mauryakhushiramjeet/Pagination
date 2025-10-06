import React, { useState, useMemo } from "react";

const UseMemoTask = () => {
  const [count, setCount] = useState(0);
  const [num, setNum] = useState(0);
  function expensiveTask(num) {
    console.log("button is clicked");
    for (let i = 0; i <= 100000; i++) {}
    return num * 2;
  }
  const double = useMemo(() => expensiveTask(num), [num]);
  return (
    <div className="flex flex-col gap-3 h-screen justify-center items-center">
      <button
        className="px-10 py-1 bg-black text-white shadow-2xl cursor-pointer"
        onClick={() => setCount(count + 1)}
      >
        Click me
      </button>
      <p className="text-xl">Count is {count}</p>
      <input type="number" className="border outline-none" value={num} onChange={(e)=>setNum(e.target.value)}/>
      <p>Double is : {double}</p>
    </div>
  );
};

export default UseMemoTask;

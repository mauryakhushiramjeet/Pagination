import React, { useCallback, useState } from "react";
import ChildComponent from "./ChildComponent";

const ParentComponent = () => {
  const [count, setCount] = useState(0);
  const handleCount = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);
  return (
    <div className="flex flex-col gap-3 h-screen justify-center items-center">
      <button
        className="px-10 py-1 bg-black text-white shadow-2xl cursor-pointer"
        onClick={handleCount}
      >
        Click me
      </button>
      <p className="text-xl">Count is {count}</p>
      <ChildComponent buttonName="click me" handleCount={handleCount} />
    </div>
  );
};

export default ParentComponent;

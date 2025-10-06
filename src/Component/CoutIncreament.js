import React, { useEffect, useState, useRef } from "react";

const CoutIncreament = () => {
  const [count, setCount] = useState(0);
  const timeOutRef = useRef(null);
  useEffect(() => {
    timeOutRef.current = setTimeout(() => {
      setCount(count + 1);
    }, 2000);
  }, []);

  const handleButton = () => {
    console.log("button clicked for stop count increament");
    clearTimeout(timeOutRef.current);
  };

  return (
    <div>
      <p>count is {count}</p>
      <button
        onClick={handleButton}
        className="px-3 text-sm bg-gradient-to-tr from-[#2B674B] text-white to-[#B6E1CB]"
      >
        Stop
      </button>
    </div>
  );
};

export default CoutIncreament;

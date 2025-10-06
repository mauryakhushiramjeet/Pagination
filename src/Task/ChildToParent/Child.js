import React, { useState } from "react";

const Child = ({setChildText}) => {
  const [inputText, setInputText] = useState("");
  const hadleData=()=>{
    setChildText(inputText)
  }
  return (
    <div>
      <input
        type="text"
        className="px-3 py-1 border text-sm outline-none"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
      />
      <button className="px-3 py-1 bg-green-400 text-sm" onClick={hadleData}>Send</button>
    </div>
  );
};

export default Child;

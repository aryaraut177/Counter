import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increase = () => setCount(count + 1);
  const reset = () => setCount(0);
  const decrease = () => setCount(count - 1);

  return (
    <>
      <div class="flex flex-col items-center justify-center border-2 h-[100vh]">
        <div class="text-center block">
          <p class="text-white" style={{ fontSize: "50px" }}>{count}</p>
        </div>
        <div class="flex flex-row justify-evenly w-[50vw]">
          <button onClick={increase} class="text-white my-5 bg-[#4141fa] cursor-pointer transition-all text-white px-6 py-2 rounded-lg
            border-[#1f1f7a]
            border-b-[4px] hover:brightness-110 hover:-translate-y-[1px] hover:border-b-[6px]
            active:border-b-[2px] active:brightness-90 active:translate-y-[2px] h-[44px]">
              increase
          </button>
          <button onClick={decrease} class="text-white my-5 bg-[#4141fa] cursor-pointer transition-all text-white px-6 py-2 rounded-lg
            border-[#1f1f7a]
            border-b-[4px] hover:brightness-110 hover:-translate-y-[1px] hover:border-b-[6px]
            active:border-b-[2px] active:brightness-90 active:translate-y-[2px] h-[44px]">decrease</button>
          <button onClick={reset} class="text-white my-5 bg-[#4141fa] cursor-pointer transition-all text-white px-6 py-2 rounded-lg
            border-[#1f1f7a]
            border-b-[4px] hover:brightness-110 hover:-translate-y-[1px] hover:border-b-[6px]
            active:border-b-[2px] active:brightness-90 active:translate-y-[2px] h-[44px]">reset</button>
        </div>
      </div>
    </>
  );
}

export default Counter
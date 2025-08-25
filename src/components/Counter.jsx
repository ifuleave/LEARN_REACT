import { useState } from "react";

export default function Counter({ onTotal }){
  const [counter, setCounter] = useState(0);

  console.log('Counter')
  const handlerBtn = () => {
    setCounter(counter + 1);
    if(onTotal){
      onTotal();
    }
  }

  return (
    <>
      <button onClick={handlerBtn}>
        Counter : {counter}
      </button>
    </>
  );
}

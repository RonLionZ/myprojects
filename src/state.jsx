import { useState } from "react";

function Counter() {
  // useState(initialValue)
  const [count, setCount] = useState(0);
  const [name, setName] = useState("John"); // string state

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>

      <h2>Hello: {name}</h2>
      <button onClick={() => setName("Joy")}>Change Name</button>
    </div>
  );
}

export default Counter;

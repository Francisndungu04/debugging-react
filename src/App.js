import { useState } from "react";

function App() {
  const [count, setCount] = useState(); // ❌ Bug: no initial value

  const increment = () => {
    setCount(count + 1); // ❌ Bug: will NaN if count is undefined
  };

  return (
    <div>
      <h1>Debug Counter</h1>
      <p>Count: {count}</p>
      <button onClick={increment}>Increment</button>
    </div>
  );
}

export default App;

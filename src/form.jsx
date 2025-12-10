import { useState } from "react";

function ControlledInput() {
  // Step 1: Create state to hold input value
  const [text, setText] = useState("");

  return (
    <div>
      <h2>Controlled Input Example</h2>

      {/* Step 2: Bind input value to state */}
      <input
        type="text"
        value={text} // input value comes from React state
        onChange={(e) => setText(e.target.value)} // Step 3: Update state on typing
      />

      <p>You typed: {text}</p>
    </div>
  );
}

export default ControlledInput;

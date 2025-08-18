// import React from 'react'

// function component4() {
//   return (
//     <div>component4</div>
//   )
// }

// export default component4

// Component4.js
import React from "react";

function Component4({ value, setValue }) {
  return (
    <div>
      <input
        type="text"
        value={value}
        onChange={e => setValue(e.target.value)}
        placeholder="Type something in Component4"
      />
      <p>Value from Component1: {value}</p>
    </div>
  );
}

export default Component4;

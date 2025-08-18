// import React from 'react'

// function component3() {
//   return (
//     <div>component3</div>
//   )
// }

// export default component3

// Component3.js
import React from "react";
import Component4 from "./component4";

function Component3({ value, setValue }) {
  return <Component4 value={value} setValue={setValue}
  
  />;
}

export default Component3;

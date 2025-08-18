

// function Component1({ value, setValue }) {
 
//   return (
//     <Component2 value={value} setValue={setValue} />
//   );
// }

// function Component2({ value, setValue }) {
 
//   return (
//     <Component3 value={value} setValue={setValue} />
//   );
// }

// function Component3({ value, setValue }) {
  
//   return (
//     <Component4 value={value} setValue={setValue} />
//   );
// }

// Component2.js
import React from "react";
import Component3 from "./component3";

function Component2({ value, setValue }) {
  return <Component3 value={value} setValue={setValue} />;
}

export default Component2;


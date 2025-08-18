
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

// // Component1.js
// import React from "react";
// import Component2 from "./Component2";

// function Component1({ value, setValue }) {
//   return <Component2 value={value} setValue={setValue} />;
// }

// export default Component1;

// Component1.js
import React from "react";
import Component2 from "./component2";

function Component1({ value, setValue }) {
  return <Component2 value={value} setValue={setValue} />;
}

export default Component1;

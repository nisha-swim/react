import React from 'react'
// Props Example
// function Card(props) {
//   return (
//     <div>
//       <h2>{props.title}</h2>
//       <p>{props.description}</p>
//     </div>
//   )
// }

// export default Card;

// Destructuring Props Example
// function Card({ title, description }) {
//   return (
//     <div>
//       <h2>{title}</h2>
//       <p>{description}</p>
//     </div>
//   )
// }
// export default Card;

// Props with Different Data Types Example
function Card({ title, count, isActive }) {
  return (
    <div>
      <h2>{title}</h2>
      <p>Total: {count}</p>
      <p>Status: {isActive ? "Active" : "Inactive"}</p>
    </div>
  )
}

export default Card

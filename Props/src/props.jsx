// ! Default Function
// export default function Props1(){
//     const greeting = "Welcome to React"
//     return(
//         <div>
//             <h1>{greeting}</h1>
//         </div>
//     )
// }

// ! Using the Props Function
function Welcome({ text }) {
    return <h1 style={{ color: "red" }}>{text.greeting}</h1>;
  }
  
  export default function Props1() {
    return (
      <div>
        <Welcome text={{ greeting: "Welcome to React" }} />
      </div>
    );
  }

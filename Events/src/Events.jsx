//* Simple Event Function
// export default function Button(){
//     return(
//         <button>
//             I don't Know anything
//         </button>
//     )
// }

//* Simple function using onClick()
// export default function Button(){
//     function handleClick(){
//         alert("Your Clicked Me")
//     }
//     return(
//         <button onClick={handleClick}>Click Me </button>
//     )
// }

//* Crating a function inside a tag.
// export default function Button() {
//   return (
//     <button
//       onClick={function handleClick() {
//         alert("You Clicked Me");
//       }}
//     >
//       Click me
//     </button>
//   );
// }

//* Reading props in event handles
// function AlertButton({message, children}){
//     return(
//         <button onClick={()=> alert(message)}>{children}</button>
//     );
// }

// export default function Toolbar(){
//     return(
//         <>
//         <AlertButton message="Playing">Play Movies</AlertButton><br/>
//         <AlertButton message="Uploading">Upload Image</AlertButton><br/>
//         <AlertButton message="Fucking Up">Fuck You</AlertButton><br/>
//         </>
//     )
// }

// *Passing event handlers as props
// function Button({ onClick, children }) {
//   return <button onClick={onClick}>{children}</button>;
// }

// function PlayButton({ movieName }) {
//   function handlePlayClick() {
//     alert(`Playing ${movieName}!`);
//   }

//   return <Button onClick={handlePlayClick}>Play "{movieName}"</Button>;
// }

// function UploadButton() {
//   return <Button onClick={() => alert("Uploading!")}>Upload Image</Button>;
// }

// export default function Toolbar() {
//   return (
//     <div>
//       <PlayButton movieName="Kiki's Delivery Service" />
//       <UploadButton />
//     </div>
//   );
// }

// * Event Propagation
// export default function Toolbar() {
//     return (
//       <div className="Toolbar" onClick={() => {
//         alert('You clicked on the toolbar!');
//       }}>
//         <button onClick={() => alert('Playing!')}>
//           Play Movie
//         </button>
//         <button onClick={() => alert('Uploading!')}>
//           Upload Image
//         </button>
//       </div>
//     );
//   }

//*Stop Propagation
// function Button({ onClick, children }) {
//     return (
//       <button onClick={e => {
//         e.stopPropagation();
//         onClick();
//       }}>
//         {children}
//       </button>
//     );
//   }
//   export default function Toolbar() {
//     return (
//       <div className="Toolbar" onClick={() => {
//         alert('You clicked on the toolbar!');
//       }}>
//         <Button onClick={() => alert('Playing!')}>
//           Play Movie
//         </Button>
//         <Button onClick={() => alert('Uploading!')}>
//           Upload Image
//         </Button>
//       </div>
//     );
//   }

export default function Signup() {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        alert("Submitting!");
      }}
    >
      <input />
      <button>Send</button>
    </form>
  );
}

import './App.css'
import {Fragment} from 'react';

let author = "PragadeesT"
let isLogin = true

function App() {
  return (
    // <div className='container'>
    <Fragment>
      <h1 style={{ backgroundColor: "red", color: 'white' }}>Hello World</h1>
      <label htmlFor='user'>UserName:</label>
      <input id='user' type='text'></input>
      <p>{author}</p>
      {
        isLogin && <p>Welcome to over website</p>
      }
      </Fragment>
    // </div>
  )
}

export default App

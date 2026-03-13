import { useState } from 'react';
import { sculptureList } from './data.js';

export default function Gallery1() {
  const [index, setIndex] = useState(0);

  function handleClick() {
    setIndex((prevIndex) =>
      prevIndex + 1 < sculptureList.length ? prevIndex + 1 : 0 // or stop at end
    );
  }

  const sculpture = sculptureList[index];

  return (
    <>
      <button onClick={handleClick}>
        Next
      </button>
      <h2>
        <i>{sculpture.name} </i>
        by {sculpture.artist}
      </h2>
      <h3>
        ({index + 1} of {sculptureList.length})
      </h3>
      <img
        src={sculpture.url}
        alt={sculpture.alt}
      />
      <p>
        {sculpture.description}
      </p>
    </>
  );
}
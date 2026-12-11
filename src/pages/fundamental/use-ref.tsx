/*
- Refs provide a way to access DOM nodes or React elements.
- There are a few good use cases for refs:
    - Managing focus, text selection, or media playback.
- Unlike with state, updating a ref does not re-render your component.
- Keep information value not be changed every component re-render
*/

import React from "react"


function UseRef() {
  const [count, setCount] = React.useState(0);
  const firstNameRef = React.useRef(null);
  const isSkipFirstRender = React.useRef(true);

  // let x = 10;
  let xRef = React.useRef(1)

  React.useEffect(() => {
   // call api observable behavior user. Just run for next render. First render not run
    if(isSkipFirstRender.current) {
      isSkipFirstRender.current = false;
      return;
    }

    console.log('api connect observable');
  })

  function updateCount() {
    xRef.current += 1
    setCount(prevState => prevState + 1);

    if(firstNameRef) {
      const value = firstNameRef.current.value;
      firstNameRef.current.focus();
      firstNameRef.current.setSelectionRange(0, value.length);
    }
  }

  console.log('xRef: ', xRef)

  return (
    <div>
      Count: {count} <br />
      X: {xRef.current} <br />
      First Name: <input type='text' className="border" ref={firstNameRef} /> <br />
      <button onClick={updateCount} className="border cursor-pointer">Update Count</button>
    </div>
  )
}

export default UseRef
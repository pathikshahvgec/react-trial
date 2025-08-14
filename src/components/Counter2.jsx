import React, { useState } from 'react'

function Counter2() {

    const [counter, setCounter] = useState(0);

  return (
    <div>
      <div className="container rounded shadow p-3 m-3 d-flex justify-content-center">
        <div className="row">
            <div className="col">
                <button type='button' className='btn btn-primary' onClick={() => setCounter(counter + 1)}>Increment</button>
            </div>
            <div className="col">
                <span>{counter}</span>
            </div>
            <div className="col">
                <button type='button' className='btn btn-secondary' onClick={() => setCounter(counter - 1)}>Decrement</button>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Counter2

import React, { useState } from 'react';

function Counter() {

    const [counter, setCounter] = useState(0);

  return (
    <div>
        <div className="row gap-5 mt-5">
            <div className="col d-flex justify-content-center border p-3 rounded-3">
                <button className='btn btn-primary' onClick={() => setCounter(counter + 1)}>Increment</button>
            </div>

            <div className='col d-flex justify-content-center border p-3 rounded-3'>
                <h1>{counter}</h1>
            </div>

            <div className='col d-flex justify-content-center border p-3 rounded-3'>
                <button className='btn btn-secondary' onClick={() => setCounter(counter - 1)}>Decrement</button>
            </div>
        </div>
    </div>
  )
}

export default Counter

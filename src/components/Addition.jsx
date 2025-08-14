import {React, useState} from 'react'

function Addition() {

     const [num1, setNum1] = useState(0);
     const [num2, setNum2] = useState(0);
     const [op, setOp] = useState("");
     const [result, setResult] = useState(null);
     
     const Calculate = () => {
        switch(op)
        {
            case '+':
                setResult(num1 + num2);
                break;
            case '-':
                setResult(num1 - num2);
                break;
        }
     }

  return (
    <div>
        <div className="container rounded shadow p-3 mt-3 w-50">
            <form id='operationsForm'>

                <div className='mb-3'>
                    <label htmlFor='num1'>Enter number 1:</label>
                    <input type='number' 
                    id='num1'
                    value={num1}
                    onChange={(e) => setNum1(e.target.value)}
                    className='form-control'></input>
                </div>

                <div className='mb-3'>
                    <label htmlFor='num2'>Enter number 2:</label>
                    <input type='number'
                    id='num2'
                    value={num2}
                    onChange={(e) => setNum2(e.target.value)}
                    className='form-control'></input>
                </div>

                <div className='mb-3'>
                    <label htmlFor='op'>Enter any one option from these : /, *, +, -</label>
                    <input type='text'
                    id='op'
                    value={op}
                    onChange={(e) => setOp(e.target.value)}></input>
                </div>

                <div className='mb-3'>
                    <button type='button' className='btn btn-primary' onClick={() => Calculate()}>Calculate</button>
                </div>

                {result !== null && <p> result : {result}</p>}
            </form>
        </div>
    </div>
  )
}

export default Addition

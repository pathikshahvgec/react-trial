import React from 'react'

function Login() {
  return (
    <div>
      <h1>Login</h1>
      <div className="row">
        <div className="col-md-6">
            <div className="w-75">
                <div className="mb-3">
                    <input className='form-control' placeholder='username'></input>
                </div>
                <div className="mb-3">
                    <input className='form-control' placeholder='password'></input>
                </div>
                <div className='d-flex justify-content-between'>
                    <button className='btn btn-primary'>Login</button>
                    <button className='btn text-primary'>Forget Password</button>
                </div>
            </div>
        </div>
        <div className='col-md-4'>
            
        </div>
      </div>
    </div>
  )
}

export default Login

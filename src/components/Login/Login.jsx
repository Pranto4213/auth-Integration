import React, { use } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../context/AuthContext';

const Login = () => { 

const {signInUser} =use(AuthContext)

// console.log(userInfo)


   const handleLogin = e =>{
    e.preventDefault()
    const email = e.target.email.value
    const password = e.target.password.value
    console.log(email, password)

signInUser(email, password)
  .then(result =>{
            console.log(result.user);

    })
        .catch(error =>{
            console.error(error);
        })

   }

    return (
        <div>
            <div className="card bg-base-100 mx-auto mt-10 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <form onSubmit={handleLogin} className="fieldset">
          <label className="label">Email</label>
          <input name='email' type="email" className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input name='password' type="password" className="input" placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Login</button>
        </form>
         <p>New to this site? Please <Link className='text-blue-600' to="/register">Register</Link></p>
      </div>
    </div>
   
        </div>
    );
};

export default Login;
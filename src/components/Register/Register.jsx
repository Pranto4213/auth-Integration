// import { createUserWithEmailAndPassword } from 'firebase/auth';
import React, { use } from 'react';
// import { auth } from '../firebase/firebase.init';
import { Link } from 'react-router';
import { AuthContext } from '../context/AuthContext';

const Register = () => {

  const {createUser} = use(AuthContext)
// console.log(userInfo)

    const handleRegister = e =>{
        e.preventDefault();
        
        const name = e.target.name.value;
        const email = e.target.email.value;
        const password = e.target.password.value;
        console.log(email, password, name);
    //     createUserWithEmailAndPassword(auth, email, password)
    //     .then(result =>{
    //         console.log(result);

    // })
    //     .catch(error =>{
    //         console.error(error);
    //     })

    createUser(email, password)
         .then(result =>{
            console.log(result);

    })
        .catch(error =>{
            console.error(error);
        })
    }

    return (
  
    <div className="mt-10 card bg-base-100 mx-auto w-full max-w-sm shrink-0 shadow-2xl">
      
      <div className="card-body">
        <h1 className='font-bold text-4xl text-center'>Register now</h1>
        <form onSubmit={handleRegister} className="fieldset">
          <label className="label">Name</label>
          <input name='name' type="text" className="input" placeholder="Email" />
          <label className="label">Email</label>
          <input name='email' type="email" className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input name='password' type="password" className="input" placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Register</button>
        </form>
        <p>If you already have an account ? please <Link className='text-blue-600' to="/login">Login</Link></p>
      </div>
    </div>
 
    );
};

export default Register;
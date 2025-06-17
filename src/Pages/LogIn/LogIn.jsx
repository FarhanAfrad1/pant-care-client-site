import React from 'react';
import { FcGoogle } from 'react-icons/fc';
import { Link } from 'react-router';

const LogIn = () => {
    const handleLogin = (e) => {
        e.preventDefault();
        // const formObject = new FormData(form);
        // const formData = Object.fromEntries(formObject.entries());
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
        console.log(email, password)

    }
    const handleSignInWithGoogle = () => {

    }
    return (
        <div className='w-screen h-screen box-content overflow-hidden relative'>
            <div className='w-full h-full'>
                <img src="./auth.png" alt="" className='h-full w-full' />
            </div>
            <h2 className='absolute top-[15%] left-[13%] text-5xl font-bold text-[#333333]'>Gardening<br></br>Community Login</h2>
            <div className="flex flex-col items-center absolute top-[32%] w-1/3 left-[13%]">
                <form onSubmit={handleLogin} className="w-full flex flex-col justify-center items-center gap-5">

                    <input type="email" className="outline-0 p-2.5 pl-4 rounded-full text-lg font-medium shadow w-full bg-white border-2 border-[#4CAF50] caret-green-800 text-green-800" placeholder="Email" name='email' />

                    <input type="password" className="outline-0 p-2.5 pl-4 rounded-full text-lg font-medium shadow w-full bg-white border-2 border-[#4CAF50] caret-green-800 text-green-800" placeholder="Password" name='password' />
                    <button className="btn bg-[#FFC107] text-[#333333] mt-4 text-xl w-1/2 mx-auto rounded-full">Login</button>
                </form>
                <span className='my-2 text-center font-medium text-xl text-[#333333]'>or</span>
                <hr />
                <div className=''>
                    <button onClick={handleSignInWithGoogle} className='btn border-2 border-[#4CAF50] px-3 py-1 flex items-center gap-1 rounded-xl text-[#333333] text-lg'>
                        <FcGoogle size={24} />
                        <span>Sign in with Google</span>
                    </button>
                </div>

                <p className='mt-3 text-[#333333]'>Don't have account? please <Link to='/signup'><span className='text-green-600 underline font-semibold'>Signup</span></Link></p>
            </div>

        </div>
    );
};

export default LogIn;
import React, { use, useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../../Auth/AuthContext/AuthContext';
import Swal from 'sweetalert2';

const LogIn = () => {
    const [toggle, setToggle] = useState(true);
    const { login, googleSingin } = use(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state || '/';
    const handleLogin = (e) => {
        e.preventDefault();
        // const formObject = new FormData(form);
        // const formData = Object.fromEntries(formObject.entries());
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
        login(email, password)
            .then(result => {
                console.log(result);
                Swal.fire({
                    title: "Your login is successful",
                    icon: "success",
                    draggable: true
                });
                navigate(from, { replace: true });
            })
            .catch(error => {
                Swal.fire({
                    title: "Oops!",
                    icon: "error",
                    draggable: true,
                    text: error.message
                });
            })


    }
    const handleSignInWithGoogle = () => {
        googleSingin()
            .then(result => {
                console.log(result)
                Swal.fire({
                    title: "Your Google Singin is successful",
                    icon: "success",
                    draggable: true
                });
                navigate(from, { replace: true });
            })
            .catch(error => {
                Swal.fire({
                    title: "Oops!",
                    icon: "error",
                    text: error.message
                })
            })
    }
    return (
        <div className='w-screen h-screen box-content overflow-hidden relative'>
            <div className='w-full h-full'>
                <img src="/auth.png" alt="" className='h-full w-full' />
            </div>
            <h2 className='absolute top-[15%] left-[13%] text-5xl font-bold text-[#333333]'>Gardening<br></br>Community Login</h2>
            <div className="flex flex-col items-center absolute top-[32%] w-2/3 md:w-1/3 left-[13%]">
                <form onSubmit={handleLogin} className="w-full flex flex-col justify-center items-center gap-5">

                    <input type="email" className="outline-0 p-2.5 pl-4 rounded-full text-lg font-medium shadow w-full bg-white border-2 border-[#4CAF50] caret-green-800 text-green-800" placeholder="Email" name='email' />

                    <div className='w-full relative'>
                        <input type={`${toggle ? "password" : "text"}`} className="outline-0 p-2 pl-4 rounded-full text-lg font-semibold shadow w-full bg-white border-2 border-[#4CAF50] caret-green-800 text-green-800" placeholder="Password" name='password' />
                        <span className='absolute top-[27%] right-[20px] cursor-pointer' onClick={() => setToggle(!toggle)}>
                            {
                                !toggle ? <FaEye size={25} fill='#166319'></FaEye> : <FaEyeSlash size={25} fill='#166319'></FaEyeSlash>
                            }
                        </span>
                    </div>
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
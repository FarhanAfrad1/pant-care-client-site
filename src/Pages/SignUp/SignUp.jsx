import React, { use, useState } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../../Auth/AuthContext/AuthContext';
import Swal from 'sweetalert2';
import { FaEye, FaEyeSlash } from "react-icons/fa";

const SignUp = () => {
    const [toggle, setToggle] = useState(true);
    const { signup, googleSingin } = use(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state || '/';
    const handleSignUp = (e) => {
        e.preventDefault();
        const form = e.target;
        const name = form.name.value;
        const photourl = form.photourl.value;
        const email = form.email.value;
        const password = form.password.value;
        if (password.length < 8) {
            Swal.fire({
                title: "Your Password must be at least 8 character",
                icon: "warning",
                draggable: true
            });
            return;
        }
        if (!/[A-Z]/.test(password)) {
            Swal.fire({
                title: "Your Password must have at least 1 uppercase character",
                icon: "warning",
                draggable: true
            });
            return;
        }
        if (!/[a-z]/.test(password)) {
            Swal.fire({
                title: "Your Password must have at least 1 lowercase character",
                icon: "warning",
                draggable: true
            });
            return;
        }
        if (!/[!@#$%^&*(),.?":{}|<>[\]\\/'`~_\-=+]/.test(password)) {
            Swal.fire({
                title: "Your Password must have at least 1 special character",
                icon: "warning",
                draggable: true
            });
            return;
        }
        console.log(name, photourl, email, password)
        signup(email, password)
            .then(result => {
                console.log(result.user)
                Swal.fire({
                    title: "Your signup is successful",
                    icon: "success",
                    draggable: true
                });
                navigate(from, { replace: true })
            })
            .catch(error => {
                console.log(error)
                Swal.fire({
                    title: "Oops!",
                    icon: "error",
                    text: error.message
                })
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
                navigate(from, { replace: true })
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
                <img src="./auth.png" alt="" className='h-full w-full' />
            </div>
            <h2 className='absolute top-[8%] left-[13%] text-4xl font-bold text-[#333333]'>Gardening<br></br>Community Signup</h2>
            <div className="flex flex-col items-center absolute top-[22%] w-2/3 md:w-1/3 left-[13%]">
                <form onSubmit={handleSignUp} className="w-full flex flex-col justify-center items-center gap-5">

                    <input type="text" className="outline-0 p-2 pl-4 rounded-full text-lg font-semibold shadow w-full bg-white border-2 border-[#4CAF50] caret-green-800 text-green-800" placeholder="Name" name='name' />

                    <input type="text" className="outline-0 p-2 pl-4 rounded-full text-lg font-semibold shadow w-full bg-white border-2 border-[#4CAF50] caret-green-800 text-green-800" placeholder="Photo URL" name='photourl' />

                    <input type="email" className="outline-0 p-2 pl-4 rounded-full text-lg font-semibold shadow w-full bg-white border-2 border-[#4CAF50] caret-green-800 text-green-800" placeholder="Email" name='email' />

                    <div className='w-full relative'>
                        <input type={`${toggle ? "password" : "text"}`} className="outline-0 p-2 pl-4 rounded-full text-lg font-semibold shadow w-full bg-white border-2 border-[#4CAF50] caret-green-800 text-green-800" placeholder="Password" name='password' />
                        <span className='absolute top-[27%] right-[20px] cursor-pointer' onClick={() => setToggle(!toggle)}>
                            {
                                !toggle ? <FaEye size={25} fill='#166319'></FaEye> : <FaEyeSlash size={25} fill='#166319'></FaEyeSlash>
                            }
                        </span>
                    </div>
                    <button className="btn bg-[#FFC107] text-[#333333] mt-4 text-xl w-1/2 mx-auto rounded-full">Signup</button>
                </form>
                <span className=' text-center font-medium text-xl text-[#333333]'>or</span>
                <hr />
                <div className=''>
                    <button onClick={handleSignInWithGoogle} className='btn border-3 border-[#4CAF50] px-3 py-1 flex items-center gap-1 rounded-xl text-[#333333] text-lg'>
                        <FcGoogle size={24} />
                        <span>Sign up with Google</span>
                    </button>
                </div>

                <p className='mt-3 text-[#333333] font-medium'>Already have an account? please <Link to='/login'><span className='text-green-600 underline font-bold'>Login</span></Link></p>
            </div>

        </div>
    );
};

export default SignUp;
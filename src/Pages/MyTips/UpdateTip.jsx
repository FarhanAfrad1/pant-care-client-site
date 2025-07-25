import React, { useContext } from 'react';
import { AuthContext } from '../../Auth/AuthContext/AuthContext';
import { NavLink, useLoaderData } from 'react-router';
import Swal from 'sweetalert2';

const UpdateTip = () => {
    const { user } = useContext(AuthContext);
    const tip = useLoaderData();
    const { _id, availability
        , category, description, difficultyLevel, title, url } = tip;
    const handleFormSubmission = (e) => {
        e.preventDefault();
        const form = e.target;

        const formData = new FormData(form);
        const updatedTip = Object.fromEntries(formData.entries());
        fetch(`https://plant-care-server-sable.vercel.app/tips/${_id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedTip)
        })
            .then(res => res.json())
            .then(result => {
                if (result.modifiedCount > 0) {
                    Swal.fire({
                        title: "Your have successfully updated your garden tip",
                        icon: "success",
                        draggable: true
                    })
                }
            })
    }

    return (
        <div className='min-h-screen'>
            <div className='py-10 ml-20 lg:ml-49'>
                <NavLink className='text-lg bg-[#FFC107] hover:opacity-85 w-36 px-5 py-2 rounded-lg active:scale-95 transition-all font-medium text-[#333333]' to='/'>back to home</NavLink>
            </div>
            <div className='text-center mb-8'>
                <h2 className='text-xl md:text-2xl lg:text-4xl font-medium text-[#333333]'>Update Your Shared Tip</h2>
            </div>
            <div>
                <div className="flex flex-col items-center w-3/4 mx-auto">
                    <form onSubmit={handleFormSubmission} className="w-full flex flex-col justify-center items-center gap-5 pb-3">
                        <div className='flex flex-col lg:flex-row gap-5 w-full'>
                            <fieldset className=" w-full">
                                <legend className="fieldset-legend text-sm text-[#333333] font-bold">Title</legend>
                                <input type="text" className="outline-0 p-2 pl-4 rounded-full text-lg font-semibold shadow w-full bg-white border-2 border-[#cef6d2] caret-green-800 text-green-800" placeholder="Title" name='title' defaultValue={title} />
                            </fieldset>
                            <fieldset className="fieldset w-full">
                                <legend className="fieldset-legend">Plant Type</legend>
                                <input type="text" className="outline-0 p-2 pl-4 rounded-full text-lg font-semibold shadow w-full bg-white border-2 border-[#cef6d2] caret-green-800 text-green-800" placeholder="Plant Type" name='plant-type' defaultValue={tip["plant-type"]} />
                            </fieldset>
                        </div>

                        <div className='flex flex-col lg:flex-row gap-5 w-full'>
                            <fieldset className="fieldset w-full">
                                <legend className="fieldset-legend">Difficulty Level</legend>
                                <select defaultValue={difficultyLevel} className="outline-0 p-2 pr-4 rounded-full text-lg font-semibold shadow w-full bg-white border-2 border-[#cef6d2] caret-green-800 text-green-800" name='difficultyLevel'>
                                    <option value='easy'>Easy</option>
                                    <option value='medium'>Medium</option>
                                    <option value='hard'>Hard</option>
                                </select>
                            </fieldset>
                            <fieldset className="fieldset w-full">
                                <legend className="fieldset-legend">Description</legend>
                                <input type="text" className="outline-0 p-2 pl-4 rounded-full text-lg font-semibold shadow w-full bg-white border-2 border-[#cef6d2] caret-green-800 text-green-800" placeholder="Description" name='description' defaultValue={description} />
                            </fieldset>
                        </div>

                        <div className='flex flex-col lg:flex-row gap-5 w-full'>
                            <fieldset className="fieldset w-full">
                                <legend className="fieldset-legend">Images URL</legend>
                                <input type="text" className="outline-0 p-2 pl-4 rounded-full text-lg font-semibold shadow w-full bg-white border-2 border-[#cef6d2] caret-green-800 text-green-800" placeholder="Images URL" name='url' defaultValue={url} />
                            </fieldset>
                            <fieldset className="fieldset w-full">
                                <legend className="fieldset-legend">Category</legend>
                                <select defaultValue={category} className="outline-0 p-2 pr-4 rounded-full text-lg font-semibold shadow w-full bg-white border-2 border-[#cef6d2] caret-green-800 text-green-800" name='category'>
                                    <option disabled={true}>Choose a category</option>
                                    <option value='composting'>Composting</option>
                                    <option value='plant-care'>Plant Care</option>
                                    <option value='gardeneing'>Vertical Gardening</option>
                                </select>
                            </fieldset>
                        </div>

                        <div className='flex flex-col lg:flex-row gap-5 w-full'>
                            <fieldset className="fieldset w-full">
                                <legend className="fieldset-legend">Availability</legend>
                                <select defaultValue={availability} className="outline-0 p-2 pr-4 rounded-full text-lg font-semibold shadow w-full bg-white border-2 border-[#cef6d2] caret-green-800 text-green-800" name='availability'>
                                    <option disabled={true}>Choose the availability</option>
                                    <option value='public'>Public</option>
                                    <option value='private'>Private</option>
                                </select>
                            </fieldset>

                        </div>
                        <div className='flex flex-col lg:flex-row gap-5 w-full'>
                            <fieldset className="fieldset w-full">
                                <legend className="fieldset-legend">User Name</legend>
                                <input type="text" className="outline-0 p-2 pl-4 rounded-full text-lg font-semibold shadow w-full bg-white border-2 border-[#cef6d2] caret-green-800 text-green-800" placeholder="User Name" name='name' defaultValue={user?.displayName} disabled />
                            </fieldset>
                            <fieldset className="fieldset w-full">
                                <legend className="fieldset-legend">User Email</legend>
                                <input type="email" className="outline-0 p-2 pl-4 rounded-full text-lg font-semibold shadow w-full bg-white border-2 border-[#cef6d2] caret-green-800 text-green-800" placeholder="User Email" name='email' defaultValue={user?.email} disabled />
                            </fieldset>
                        </div>
                        <button className="btn bg-[#FFC107] text-[#333333] mt-4 text-md lg:text-xl w-1/2 mx-auto rounded-full">Update your tip</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default UpdateTip;
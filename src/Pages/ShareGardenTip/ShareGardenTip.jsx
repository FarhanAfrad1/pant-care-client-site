import React, { useContext } from 'react';
import { AuthContext } from '../../Auth/AuthContext/AuthContext';
import Swal from 'sweetalert2';

const ShareGardenTip = () => {
    const { user } = useContext(AuthContext)
    console.log(user)
    const handleFormSubmission = (e) => {
        e.preventDefault();
        const form = e.target;
        const newForm = new FormData(form);
        const formData = Object.fromEntries(newForm.entries());
        formData.email = user?.email;
        formData.totalLiked = 0;
        console.log(formData);
        fetch("https://plant-care-server-sable.vercel.app/tips", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        })
            .then(res => res.json())
            .then(result => {
                if (result.acknowledged) {
                    Swal.fire({
                        title: "Your have successfully shared a garden tip",
                        icon: "success",
                        draggable: true
                    })
                }
            })
    }



    return (
        <div className='h-content'>
            <div className='mt-10 my-7 text-center'>
                <h2 className='text-2xl md:text-4xl font-medium text-text-default'>Share Your Tip to Others</h2>
            </div>
            <div>
                <div className="flex flex-col items-center w-3/4 mx-auto">
                    <form onSubmit={handleFormSubmission} className="w-full flex flex-col justify-center items-center gap-5 pb-3">
                        <div className='flex flex-col lg:flex-row gap-5 w-full'>
                            <fieldset className=" w-full">
                                <legend className="fieldset-legend text-sm text-text-default font-bold">Title</legend>
                                <input type="text" className="outline-0 p-2 pl-4 rounded-full text-lg font-semibold shadow w-full bg-component-bg border-2 border-green-700 text-text-default" placeholder="Title" name='title' />
                            </fieldset>
                            <fieldset className="fieldset w-full">
                                <legend className="fieldset-legend">Plant Type</legend>
                                <input type="text" className="outline-0 p-2 pl-4 rounded-full text-lg font-semibold shadow w-full bg-component-bg border-2 border-green-700 text-text-default" placeholder="Plant Type" name='plant-type' />
                            </fieldset>
                        </div>

                        <div className='flex flex-col lg:flex-row gap-5 w-full'>
                            <fieldset className="fieldset w-full">
                                <legend className="fieldset-legend">Difficulty Level</legend>
                                <select defaultValue="Pick a Difficulty Level" className="outline-0 p-2 pl-4 rounded-full text-lg font-semibold shadow w-full bg-component-bg border-2 border-green-700 text-text-default" name='difficultyLevel'>
                                    <option disabled={true}>Pick a Difficulty Level</option>
                                    <option value='easy'>Easy</option>
                                    <option value='medium'>Medium</option>
                                    <option value='hard'>Hard</option>
                                </select>
                            </fieldset>
                            <fieldset className="fieldset w-full">
                                <legend className="fieldset-legend">Description</legend>
                                <input type="text" className="outline-0 p-2 pl-4 rounded-full text-lg font-semibold shadow w-full bg-component-bg border-2 border-green-700 text-text-default" placeholder="Description" name='description' />
                            </fieldset>
                        </div>

                        <div className='flex flex-col lg:flex-row gap-5 w-full'>
                            <fieldset className="fieldset w-full">
                                <legend className="fieldset-legend">Images URL</legend>
                                <input type="text" className="outline-0 p-2 pl-4 rounded-full text-lg font-semibold shadow w-full bg-component-bg border-2 border-green-700 text-text-default" placeholder="Images URL" name='url' />
                            </fieldset>
                            <fieldset className="fieldset w-full">
                                <legend className="fieldset-legend">Category</legend>
                                <select defaultValue="Choose a category" className="outline-0 p-2 pl-4 rounded-full text-lg font-semibold shadow w-full bg-component-bg border-2 border-green-700 text-text-default" name='category'>
                                    <option disabled={true}>Choose a category</option>
                                    <option value='composting'>Composting</option>
                                    <option value='plant-care'>Plant Care</option>
                                    <option value='gardeneing'>Vertical Gardening</option>
                                </select>
                            </fieldset>
                        </div>

                        <div className='flex gap-5 w-full'>
                            <fieldset className="fieldset w-full">
                                <legend className="fieldset-legend">Availability</legend>
                                <select defaultValue="Choose the availability" className="outline-0 p-2 pl-4 rounded-full text-lg font-semibold shadow w-full bg-component-bg border-2 border-green-700 text-text-default" name='availability'>
                                    <option disabled={true}>Choose the availability</option>
                                    <option value='public'>Public</option>
                                    <option value='private'>Private</option>
                                </select>
                            </fieldset>

                        </div>
                        <div className='flex flex-col lg:flex-row gap-5 w-full'>
                            <fieldset className="fieldset w-full">
                                <legend className="fieldset-legend">User Name</legend>
                                <input type="text" className="outline-0 p-2 pl-4 rounded-full text-lg font-semibold shadow w-full bg-component-bg border-2 border-green-700 text-text-default" placeholder="User Name" name='name' defaultValue={user?.displayName} disabled />
                            </fieldset>
                            <fieldset className="fieldset w-full">
                                <legend className="fieldset-legend">User Email</legend>
                                <input type="email" className="outline-0 p-2 pl-4 rounded-full text-lg font-semibold shadow w-full bg-component-bg border-2 border-green-700 text-text-default" placeholder="User Email" name='email' defaultValue={user?.email} disabled />
                            </fieldset>
                        </div>
                        <button className="btn bg-[#FFC107] text-[#333333] mt-4 text-md md:text-xl w-1/2 mx-auto rounded-full">Share your tip</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ShareGardenTip;
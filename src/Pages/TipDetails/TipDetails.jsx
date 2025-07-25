import React, { useState } from 'react';
import { NavLink, useLoaderData } from 'react-router';
import Swal from 'sweetalert2';

const TipDetails = () => {
    const tipDetailedData = useLoaderData();
    console.log(tipDetailedData);
    const { availability, category, description, difficultyLevel, url, title, _id } = tipDetailedData;
    const handleLike = (id) => {
        const liked = 'liked';
        fetch(`https://plant-care-server-sable.vercel.app/tips/updatelike/${id}`, {
            method: "PATCH",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ liked })
        })
            .then(res => res.json())
            .then(result => {
                console.log(result.modifiedCount);
                if (result.modifiedCount) {
                    Swal.fire({
                        title: "Your Liked this garden tip",
                        icon: "success",
                        draggable: true
                    })

                }
            })
    }
    return (
        <div className='max-w-7xl mx-auto'>
            <div className='pt-10'>
                <NavLink className='text-lg bg-[#FFC107] hover:opacity-85 w-36 px-5 py-2 rounded-lg active:scale-95 transition-all font-medium text-[#333333]' to='/'>back to home</NavLink>
            </div>
            <div className='mt-14 pb-14'>
                <div className="flex flex-col xl:flex-row bg-page-bg shadow-sm border-2 border-green-700">
                    <figure className='flex-1/4'>
                        <img
                            src={url}
                            alt="Album" />
                    </figure>
                    <div className="card-body flex-3/4">
                        <h2 className="text-3xl font-bold text-text-default mb-3">{title}</h2>
                        <div className='flex flex-col lg:flex-row gap-3'>
                            <div className='flex flex-col lg:flex-row gap-3'>
                                <p className='bg-page-bg border-1 px-3 py-1 rounded-full '>category:{' '}<span className='text-[#4CAF50] font-bold'>{category}</span></p>
                                <p className='bg-page-bg border-1 px-3 py-1 rounded-full '>availability:{' '}<span className='text-[#4CAF50] font-bold'>{availability}</span></p>
                            </div>
                            <div className='flex flex-col lg:flex-row gap-3'>
                                <p className='bg-page-bg border-1 px-3 py-1 rounded-full '>difficultyLevel:{' '}<span className='text-[#4CAF50] font-bold'>
                                    {difficultyLevel}
                                </span></p>
                                <p className='bg-page-bg border-1 px-3 py-1 rounded-full '>plant-type:{' '}<span className='text-[#4CAF50] font-bold'>{tipDetailedData['plant-type']}</span></p>
                            </div>
                        </div>
                        <hr className='mt-3 border-[#219c25] border-1' />
                        <p className='text-text-default text-lg'>{description}</p>
                        <div className="card-actions justify-end items-end">
                            <button onClick={() => handleLike(_id)} className='btn bg-[#FFC107] font-bold text-lg hover:opacity-85 text-[#333333]'>Like</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TipDetails;
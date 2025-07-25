import React from 'react';

const GardenrsCard = ({ profile }) => {
    const { name, status, image, totalSharedTips, location,
        primaryInterest, gender, experiences, age

    } = profile;
    return (
        <div className='bg-component-bg  border-[#b1ffb7]  rounded-4xl shadow-xl/30 hover:scale-105 transition-all duration-500 h-fit'>
            <div className=' border-[#2e4b6616] border-4 rounded-[25px]'>
                <div className='flex items-center px-4 pt-4 gap-2 mb-3'>
                    <img src={image} alt="" className='w-24 h-24 rounded-full' />
                    <div className='w-full pb-3 border-b-3 border-[#bfb2a3]'>
                        <p className='font-semibold text-sm'>Featured Gardener</p>
                        <h2 className='font-bold text-2xl'>{name}</h2>
                        <p>Status: <span className='text-[#44b300] font-semibold'>{status}</span></p>

                    </div>
                </div>
                <div>
                    <div className='ml-4 pl-3 border-l-3 border-[#bfb2a3] '>
                        <div className='flex'>
                            <span className='text-[#44b300] font-medium text-sm'>Primary Interests:</span>
                            <span className='font-medium text-sm ml-2'>{primaryInterest}</span>
                        </div>
                        <p>Gender: <span className='font-semibold'>{gender}</span></p>
                        <p>Age: <span className='font-semibold'>{age}</span></p>
                        <p>Experience: <span className='font-semibold'>{experiences}</span></p>
                        <p>Locatoin: <span className='font-semibold'>{location}</span></p>
                    </div>
                    <div className='relative pt-2'>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className='rounded-b-[24px]'><path fill="#a6744f" fillOpacity="1" d="M0,128L48,117.3C96,107,192,85,288,90.7C384,96,480,128,576,149.3C672,171,768,181,864,165.3C960,149,1056,107,1152,112C1248,117,1344,171,1392,197.3L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path></svg>
                        <img src="./small_tree.png" alt="" className='w-24 h-24 absolute -top-6 right-13 md:right-24 md:-top-3 lg:-top-6 lg:right-13' />
                        <div className='absolute text-center top-12 right-14 md:top-16 md:right-26 lg:top-12 lg:right-14'>
                            <p className='text-white border-b-1 border-white'>Shared Tips</p>
                            <span className='text-white'>{totalSharedTips}{" Tips"}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div>

            </div>
        </div>
    );
};

export default GardenrsCard;
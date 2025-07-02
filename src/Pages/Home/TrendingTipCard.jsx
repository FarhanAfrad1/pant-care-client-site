import React from 'react';

const TrendingTipCard = ({ tip }) => {
    const { availability, category, description, difficultyLevel, url, title, _id, totalLiked } = tip;
    return (
        <div>
            <div className=''>
                <div className="flex flex-col bg-white shadow-sm rounded-2xl">
                    <figure className=''>
                        <img
                            src={url}
                            alt="Album"
                            className='h-96 w-full rounded-t-2xl' />
                    </figure>
                    <div className="card-body">
                        <h2 className="text-3xl font-bold text-[#333333] mb-3">{title}</h2>
                        <div className='flex gap-3'>
                            <p className='bg-[#E8F5E9] px-3 py-1 rounded-full '>category:{' '}<span className='text-[#4CAF50] font-bold'>{category}</span></p>
                            <p className='bg-[#E8F5E9] px-3 py-1 rounded-full '>availability:{' '}<span className='text-[#4CAF50] font-bold'>{availability}</span></p>
                            <p className='bg-[#E8F5E9] px-3 py-1 rounded-full '>difficultyLevel:{' '}<span className='text-[#4CAF50] font-bold'>
                                {difficultyLevel}
                            </span></p>
                            <p className='bg-[#E8F5E9] px-3 py-1 rounded-full '>plant-type:{' '}<span className='text-[#4CAF50] font-bold'>{tip['plant-type']}</span></p>
                        </div>
                        <hr className='mt-3 border-[#219c25] border-1' />
                        <p className='text-[#333333] text-lg'>{description}</p>
                        <div className="card-actions justify-end items-end">
                            <span className="bg-[#FFC107] font-bold text-lg hover:opacity-85 px-5 py-1 rounded">Total Like: {totalLiked}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TrendingTipCard;
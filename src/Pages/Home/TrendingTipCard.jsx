import React from 'react';

const TrendingTipCard = ({ tip }) => {
    const { availability, category, description, difficultyLevel, url, title, _id, totalLiked } = tip;
    return (
        <div>
            <div className='w-full'>
                <div className="flex flex-col bg-page-bg shadow-sm rounded-2xl border-[#219c25] border-2">
                    <figure className=''>
                        <img
                            src={url}
                            alt="Album"
                            className='h-96 w-full rounded-t-2xl' />
                    </figure>
                    <div className="card-body">
                        <h2 className="text-3xl font-bold text-text-default mb-3">{title}</h2>
                        <div className='flex flex-col md:flex-row gap-3'>
                            <div>
                                <p className='bg-component-bg px-3 py-1 rounded-full '>category:{' '}<span className='text-text-highlight font-bold'>{category}</span></p>
                                <p className='bg-component-bg px-3 py-1 rounded-full '>availability:{' '}<span className='text-text-highlight font-bold'>{availability}</span></p>
                            </div>
                            <div>
                                <p className='bg-component-bg px-3 py-1 rounded-full '>difficultyLevel:{' '}<span className='text-text-highlight font-bold'>
                                    {difficultyLevel}
                                </span></p>
                                <p className='bg-component-bg px-3 py-1 rounded-full '>plant-type:{' '}<span className='text-text-highlight font-bold'>{tip['plant-type']}</span></p>
                            </div>

                        </div>
                        <hr className='mt-3 border-[#219c25] border-1' />
                        <p className='text-text-default text-lg'>{description}</p>
                        <div className="card-actions justify-end items-end">
                            <span className="bg-[#FFC107] text-[#333333] font-bold text-lg hover:opacity-85 px-5 py-1 rounded">Total Like: {totalLiked}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TrendingTipCard;
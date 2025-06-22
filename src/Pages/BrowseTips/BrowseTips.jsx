import React from 'react';
import { useLoaderData } from 'react-router';
import DataInRow from './TipDataInRow';

const BrowseTips = () => {
    const tipsData = useLoaderData();
    console.log(tipsData)
    return (
        <div className='max-w-7xl mx-auto mt-12 min-h-screen'>
            <div className="overflow-x-auto">
                <table className="table bg-white">
                    {/* head */}
                    <thead>
                        <tr className='text-lg'>
                            <th>visualization</th>
                            <th>title</th>
                            <th>category</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            tipsData.map(tip => <DataInRow tip={tip}></DataInRow>)
                        }
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default BrowseTips;
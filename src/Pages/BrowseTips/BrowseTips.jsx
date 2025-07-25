import React, { useState } from 'react';
import { useLoaderData } from 'react-router';
import DataInRow from './TipDataInRow';

const BrowseTips = () => {
    const tipsData = useLoaderData();
    console.log(tipsData)
    const [filteredData, setFilteredData] = useState(tipsData);
    const handleFilter = (e) => {
        e.preventDefault();
        const level = e.target.difficulty.value;
        const filtering = tipsData.filter(tip => tip.difficultyLevel === level);
        setFilteredData(filtering);
    }

    return (
        <div className='max-w-7xl mx-auto mt-12 min-h-screen'>
            <form onSubmit={handleFilter} className='mb-5'>
                <select defaultValue="Difficulty Level" className="select select-success focus:outline-0 font-semibold text-lg" name='difficulty'>
                    <option className='' disabled={true}>Difficulty Level</option>
                    <option className='font-medium' value="easy">Easy</option>
                    <option className='font-medium' value="medium">Medium</option>
                    <option className='font-medium' value="hard">Hard</option>
                </select>
                <input type="submit" value="Filter" className='btn border-[#00d491] ml-2 text-lg' />
            </form>
            <div className="overflow-x-auto">
                <table className="table bg-component-bg">
                    {/* head */}
                    <thead>
                        <tr className='text-lg'>
                            <th className='hidden lg:flex'>visualization</th>
                            <th className='text-sm lg:text-lg'>title</th>
                            <th className='text-sm lg:text-lg'>category</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            filteredData.map(tip => <DataInRow tip={tip}></DataInRow>)
                        }
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default BrowseTips;
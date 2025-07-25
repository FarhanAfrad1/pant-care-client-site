import React from 'react';
import { NavLink } from 'react-router';

const DataInRow = ({ tip }) => {
    const { title, category, url, _id } = tip;
    return (
        <tr>
            <td className='hidden lg:flex'>
                <div className="flex items-center gap-3">
                    <div className="avatar">
                        <div className="md:h-28 md:w-36 rounded-xl">
                            <img
                                src={url}
                                alt="Avatar Tailwind CSS Component"
                                className='h-full w-full' />
                        </div>
                    </div>
                </div>
            </td>
            <td>
                <span className='text-md lg:text-xl font-semibold text-default'>{title}</span>
            </td>
            <td>
                <span className='text-md lg:text-xl font-semibold text-default'>{category}</span>
            </td>
            <th>
                <NavLink to={`/tipDetails/${_id}`}>
                    <button className="btn btn-ghost text-sm md:text-xl btn-xs bg-[#FFC107] hover:opacity-85 text-[#333333]">details</button>
                </NavLink>
            </th>
        </tr>
    );
};

export default DataInRow;
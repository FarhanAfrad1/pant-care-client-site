import React from 'react';
import { NavLink } from 'react-router';

const DataInRow = ({ tip }) => {
    const { title, category, url, _id } = tip;
    return (
        <tr>
            <td>
                <div className="flex items-center gap-3">
                    <div className="avatar">
                        <div className="h-28 w-36 rounded-xl">
                            <img
                                src={url}
                                alt="Avatar Tailwind CSS Component"
                                className='h-full w-full' />
                        </div>
                    </div>
                </div>
            </td>
            <td>
                <span className='text-xl font-semibold text-default'>{title}</span>
            </td>
            <td>
                <span className='text-xl font-semibold text-default'>{category}</span>
            </td>
            <th>
                <NavLink to={`/tipDetails/${_id}`}>
                    <button className="btn btn-ghost text-lg btn-xs bg-[#FFC107] hover:opacity-85 text-[#333333]">see more</button>
                </NavLink>
            </th>
        </tr>
    );
};

export default DataInRow;
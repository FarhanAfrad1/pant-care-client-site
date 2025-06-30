import React from 'react';
import { NavLink } from 'react-router';

const MyTipsData = ({ tip }) => {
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
                <span className='text-xl font-semibold text-[#333333]'>{title}</span>
            </td>
            <td>
                <span className='text-xl font-semibold text-[#333333]'>{category}</span>
            </td>
            <th>
                <NavLink to={`/update/${_id}`}>
                    <button className="btn btn-ghost text-lg btn-xs bg-[#9bde9e] hover:opacity-85">update</button>
                </NavLink>
            </th>
            <th>
                <NavLink to={`/tipDetails/${_id}`}>
                    <button className="btn btn-ghost text-lg btn-xs bg-[#deda9b] hover:opacity-85">delete</button>
                </NavLink>
            </th>
        </tr>
    );
};

export default MyTipsData;
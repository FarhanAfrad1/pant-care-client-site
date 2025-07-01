import React from 'react';
import { NavLink } from 'react-router';
import Swal from 'sweetalert2';

const MyTipsData = ({ tip }) => {
    const { title, category, url, _id } = tip;
    const handleDelete = (id) => {
        fetch(`http://localhost:5601/tips/${id}`, {
            method: "DELETE"
        })
            .then(res => res.json())
            .then(data => {
                Swal.fire({
                    title: "Are you sure?",
                    text: "You won't be able to revert this!",
                    icon: "warning",
                    showCancelButton: true,
                    confirmButtonColor: "#3085d6",
                    cancelButtonColor: "#d33",
                    confirmButtonText: "Yes, delete it!"
                }).then((result) => {
                    if (result.isConfirmed) {
                        if (data.deletedCount > 1) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your file has been deleted.",
                                icon: "success"
                            });
                        }
                    }
                })

            })

    }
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
                <button onClick={() => handleDelete(_id)} className="btn btn-ghost text-lg btn-xs bg-[#deda9b] hover:opacity-85">delete</button>
            </th>
        </tr>
    );
};

export default MyTipsData;
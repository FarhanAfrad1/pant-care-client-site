import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../Auth/AuthContext/AuthContext';
import MyTipsData from './MyTipsData'

const MyTips = () => {
    const { user } = useContext(AuthContext);
    console.log(user.email)
    const [myPostedTips, setMyPostedTips] = useState([]);
    useEffect(() => {
        fetch(`https://plant-care-server-sable.vercel.app/tips?email=${user.email}`).then(res => res.json()).then(data => setMyPostedTips(data))
    }, [user])
    console.log(myPostedTips)

    return (
        <div className='max-w-7xl mx-auto mt-12 min-h-screen'>
            <div className="overflow-x-auto">
                <table className="table bg-page-bg">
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
                            myPostedTips.map(tip => <MyTipsData tip={tip}></MyTipsData>)
                        }
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyTips;
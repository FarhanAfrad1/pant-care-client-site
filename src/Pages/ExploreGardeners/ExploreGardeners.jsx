import React, { useEffect, useState } from 'react';
import ProfileCard from '../Home/ProfileCard';
import GardenrsCard from './GardenrsCard';
import { Fade } from 'react-awesome-reveal';

const ExploreGardeners = () => {
    const [allGardeners, setAllGardeners] = useState([]);
    useEffect(() => {
        fetch(`https://plant-care-server-sable.vercel.app/profiles?gardeners=${"all"}`)
            .then(res => res.json())
            .then(result => setAllGardeners(result));
    }, [])
    console.log(allGardeners)
    return (
        <div className='max-w-7xl mx-auto'>
            <div className='mb-15'>
                <h2 className='mb-2 text-3xl font-medium text-text-default mt-10'>All Gardeners</h2>
                <hr />
                <p className='text-lg text-text-default mt-5 font-lora'>Dive into the heart of our community and discover the passionate individuals who are truly making our garden grow! Our "Featured Gardeners" are active and inspiring members who generously share their knowledge, innovative techniques, and love for all things green. From urban balcony experts to composting champions, each profile offers a glimpse into their unique gardening journey and valuable contributions. Get inspired, learn from their experiences, and connect with fellow enthusiasts who are cultivating a greener world, one tip at a time</p>
            </div>
            <div className='grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5'>
                <Fade cascade damping={0.15} triggerOnce>
                    {
                        allGardeners.map(profile => <GardenrsCard key={profile._id} profile={profile}></GardenrsCard>)
                    }
                </Fade>
            </div>

        </div>
    );
};

export default ExploreGardeners;
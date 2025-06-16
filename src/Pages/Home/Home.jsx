import React, { useEffect, useState } from 'react';
import Slider from './Slider';
import ProfileCard from './ProfileCard';

const Home = () => {
    const [activeProfile, setActiveProfile] = useState([]);
    useEffect(() => {
        fetch('http://localhost:5601/profiles')
            .then(res => res.json())
            .then(data => setActiveProfile(data))
    })
    return (
        <div>
            <header className='mt-12'>
                <Slider></Slider>
            </header>
            <main className='max-w-7xl mx-auto mt-14 pb-28'>
                <div>
                    <div className='mb-15'>
                        <h2 className='mb-2 text-3xl font-medium text-[#333333]'>Featured Gardeners</h2>
                        <hr />
                        <p className='text-lg text-[#333333] mt-5 font-lora'>Dive into the heart of our community and discover the passionate individuals who are truly making our garden grow! Our "Featured Gardeners" are active and inspiring members who generously share their knowledge, innovative techniques, and love for all things green. From urban balcony experts to composting champions, each profile offers a glimpse into their unique gardening journey and valuable contributions. Get inspired, learn from their experiences, and connect with fellow enthusiasts who are cultivating a greener world, one tip at a time</p>
                    </div>
                    <div className='grid grid-cols-3 gap-5'>
                        {
                            activeProfile.map(profile => <ProfileCard key={profile._id} profile={profile}></ProfileCard>)
                        }
                    </div>
                </div>

            </main>
        </div>
    );
};

export default Home;
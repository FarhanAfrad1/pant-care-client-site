import React, { useEffect, useState } from 'react';
import Slider from './Slider';
import ProfileCard from './ProfileCard';
import GardenrsCard from '../ExploreGardeners/GardenrsCard';
import { useLoaderData } from 'react-router';
import TrendingTipCard from './TrendingTipCard';
import WhyGardening from '../../component/WhyGardening/WhyGardening';
import { Fade, Slide } from 'react-awesome-reveal';
import GardeningResources from '../../component/GardeningResources/GardeningResources';

const Home = () => {
    const [activeProfile, setActiveProfile] = useState([]);
    const trendingTips = useLoaderData();
    useEffect(() => {
        fetch('https://plant-care-server-sable.vercel.app/profiles')
            .then(res => res.json())
            .then(data => setActiveProfile(data));
        // fetch('https://plant-care-server-sable.vercel.app/trendingtips')
        //     .then(res => res.json())
        //     .then(data => setTrending(data))
    }, [])
    return (
        <div>
            <header className='mt-12'>
                <Slider></Slider>
            </header>
            <main className='max-w-7xl mx-auto mt-14 pb-28'>
                <div>
                    <div className='mb-15'>
                        <h2 className='mb-2 text-3xl font-medium text-text-default'>Featured Gardeners</h2>
                        <hr />
                        <p className='text-lg text-text-default mt-5 font-lora'>Dive into the heart of our community and discover the passionate individuals who are truly making our garden grow! Our "Featured Gardeners" are active and inspiring members who generously share their knowledge, innovative techniques, and love for all things green. From urban balcony experts to composting champions, each profile offers a glimpse into their unique gardening journey and valuable contributions. Get inspired, learn from their experiences, and connect with fellow enthusiasts who are cultivating a greener world, one tip at a time</p>
                    </div>
                    <div className='grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5'>
                        <Fade cascade damping={0.15} triggerOnce>
                            {activeProfile.map((profile) => (
                                <ProfileCard key={profile._id} profile={profile} />
                            ))}
                        </Fade>
                    </div>
                </div>
                <div className='mt-20'>
                    <div className='mb-15'>
                        <h2 className='mb-2 text-3xl font-medium text-text-default'>Top Trending Tips: What's Growing Now?</h2>
                        <hr />
                        <p className='text-lg text-text-default mt-5 font-lora'>Curious about the hottest topics and most sought-after advice in our gardening community? This is where you'll find them! Our "Top Trending Tips" section showcases the most popular and highly-liked gardening insights shared by your fellow enthusiasts. Discover clever hacks, essential plant care secrets, and innovative techniques that are currently captivating gardeners like you. Stay ahead of the curve and get inspired by the knowledge that's truly blossoming in our hub!</p>
                    </div>
                    <div className='grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5'>
                        <Slide direction="up" cascade damping={0.15} triggerOnce>
                            {trendingTips.map((tip) => (
                                <TrendingTipCard key={tip._id} tip={tip} />
                            ))}
                        </Slide>

                    </div>
                </div>
                <div>
                    <WhyGardening></WhyGardening>
                </div>
                <div className='mt-20'>
                    <GardeningResources></GardeningResources>
                </div>

            </main>
        </div>
    );
};

export default Home;
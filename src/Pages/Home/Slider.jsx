import React, { useEffect, useState } from 'react';
import { FaAngleLeft, FaAngleRight } from 'react-icons/fa';
import { Typewriter } from 'react-simple-typewriter'

const Slider = () => {
    const [current, setCurrent] = useState(0);
    const [eventData, setEnventData] = useState([]);


    useEffect(() => {
        fetch('http://localhost:5601/event')
            .then(res => res.json())
            .then(data => {
                setEnventData(data);
            });
    }, []);
    const next = () => {
        if (current === eventData.length - 1) {
            setCurrent(0)
        }
        else (setCurrent(current + 1))
    }
    const previous = () => {
        if (current === 0) {
            setCurrent(eventData.length - 1)
        }
        else (setCurrent(current - 1))
    }
    console.log(eventData)
    return (
        <div>
            <div className='max-w-[1180px] h-[300px] md:h-[500px] flex overflow-hidden relative mx-auto rounded-2xl'>
                <div
                    className='flex transition-transform ease-out duration-1000'
                    style={{ transform: `translateX(-${current * 100}%)` }}
                >
                    {eventData.map((item, index) => (
                        <div key={index} className='w-full flex-shrink-0 relative'>
                            <img src={item.image_url} alt='' className='w-full h-full object-cover' />


                            <div className='absolute w-full h-full top-0 left-0 bg-[#212F3C99] z-10 pointer-events-none'></div>


                            <div className='absolute w-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center text-center p-4 z-50 '>
                                <h2 className='text-white text-4xl font-extrabold mb-2'>{item.headline.slice(0, item.headline.length - 10)}
                                    <span className='text-green-200'>
                                        <Typewriter
                                            cursor
                                            cursorBlinking
                                            delaySpeed={1000}
                                            deleteSpeed={80}
                                            loop={0}
                                            typeSpeed={125}
                                            words={[
                                                `${item.headline.slice(item.headline.length - 10, item.headline.length)}`
                                            ]}
                                        />
                                    </span>
                                </h2>
                                <p className='text-lg text-white mb-4 w-[80%]'>{item.body_text}</p>
                                <button className='bg-[#FFC107] text-[#333333] px-3 py-1 rounded-xl text-lg font-medium z-50 cursor-pointer active:scale-95 transition-all'>{item.button_text}</button>
                            </div>
                        </div>
                    ))}
                </div>
                <div className='absolute inset-0 flex items-center justify-between p-5'>
                    <button className='bg-green-600 opacity-20 hover:opacity-80 cursor-pointer rounded-full p-3' onClick={() => previous()}><FaAngleLeft size={40} color='white' /></button>
                    <button className='bg-green-600 opacity-20 hover:opacity-80 cursor-pointer rounded-full p-3' onClick={() => next()}><FaAngleRight size={40} color='white' /></button>
                </div>
                <div className="absolute bottom-6 w-full flex justify-center gap-2">
                    {eventData.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrent(index)}
                            className={`h-3 w-3 rounded-full ${current === index ? 'bg-white' : 'bg-gray-400'
                                }`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Slider;
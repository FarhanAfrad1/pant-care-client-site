import React from "react";
import { Fade } from "react-awesome-reveal";

const resources = [
    {
        title: "Top 10 Gardening Books",
        description: "Discover expert gardening techniques, seasonal planting guides, and organic farming tips.",
        icon: "📚",
    },
    {
        title: "Essential Tools for Beginners",
        description: "A curated list of must-have gardening tools for new and experienced growers alike.",
        icon: "🧰",
    },
    {
        title: "Recommended Mobile Apps",
        description: "Track plant growth, get watering reminders, and identify species with ease.",
        icon: "📱",
    },
];

const GardeningResources = () => {
    return (
        <section className="bg-component-bg py-14 px-6 md:px-16 rounded-xl shadow-md my-10">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-10">



                <div className="md:w-1/2 text-center md:text-left">
                    <h2 className="text-3xl md:text-4xl font-bold text-green-700 mb-4">
                        Gardening Resources
                    </h2>
                    <p className="text-text-default text-lg">
                        Explore our curated collection of tools, books, and digital guides to help you grow smarter and greener.
                    </p>
                </div>



                <div className="md:w-1/2 flex flex-col gap-6">
                    {resources.map((item, index) => (
                        <Fade direction="right" delay={index * 100} triggerOnce key={index}>
                            <div className="rounded-xl p-6 shadow hover:shadow-lg transition text-center md:text-left bg-component-bg border-[#219c25] border-2">
                                <div className="text-4xl mb-3">{item.icon}</div>
                                <h3 className="text-xl font-semibold text-green-700 mb-2">{item.title}</h3>
                                <p className="text-gray-600">{item.description}</p>
                            </div>
                        </Fade>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default GardeningResources;

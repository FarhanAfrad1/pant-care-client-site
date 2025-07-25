import React from "react";
import { Typewriter } from "react-simple-typewriter";

const WhyGardening = () => {
    return (
        <section className="bg-component-bg py-12 px-4 md:px-8 lg:px-16 rounded-xl shadow-md my-10">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-green-700 mb-6">
                    <span>Why </span>
                    <span className="text-green-600">
                        <Typewriter
                            words={["Gardening Matters"]}
                            loop={0}
                            cursor
                            cursorStyle="_"
                            typeSpeed={80}
                            deleteSpeed={50}
                            delaySpeed={2000}
                        />
                    </span>
                </h2>
                <p className="text-text-default text-lg leading-relaxed mb-6">
                    Gardening isn’t just about planting flowers — it’s about nurturing life, connecting with nature, and finding peace in our busy lives. Whether you have a backyard or a balcony, every little green space matters.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="bg-component-bg rounded-lg p-6 shadow hover:shadow-lg transition border-[#2e4b6616] border-2">
                    <h3 className="text-xl font-semibold text-green-600 mb-2">
                        🌱 Health & Wellness
                    </h3>
                    <p className="text-text-default">
                        Gardening reduces stress, improves mood, and encourages physical activity.
                    </p>
                </div>
                <div className="bg-component-bg rounded-lg p-6 shadow hover:shadow-lg transition border-[#2e4b6616] border-2">
                    <h3 className="text-xl font-semibold text-green-600 mb-2">
                        🌍 Eco-Friendly Living
                    </h3>
                    <p className="text-text-default">
                        Growing your own plants helps reduce carbon footprints and supports biodiversity.
                    </p>
                </div>
                <div className="bg-component-bg rounded-lg p-6 shadow hover:shadow-lg transition border-[#2e4b6616] border-2">
                    <h3 className="text-xl font-semibold text-green-600 mb-2">
                        🤝 Community Bonding
                    </h3>
                    <p className="text-text-default">
                        Sharing knowledge and plants builds stronger, greener communities.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default WhyGardening;

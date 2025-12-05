


export default function WhoWeHelp() {

    return (           
            <section className="w-full bg-[#00D9DA] py-20">
                <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center">
                    {/* LEFT CONTENT */}
                    <div>
                        {/* BIG HEADING */}
                        <h1 className="text-white font-extrabold text-5xl md:text-6xl leading-tight">
                            About
                        </h1>

                        {/* SUB HEADING */}
                        <h2 className="mt-4 text-4xl md:text-5xl font-extrabold text-[#1F2A44] leading-snug">
                            <span className="bg-[#19E3D7] px-3 py-1 text-[#1F2A44] rounded-md">
                                Who
                            </span>{" "}
                            <span className="text-[#1F2A44]">We Help?</span>
                        </h2>

                        {/* PARAGRAPHS */}
                        <div className="mt-8 space-y-6 text-lg md:text-xl text-[#1F2A44] leading-relaxed">
                            <p>
                                At MUVE Healthcare Group, we support individuals with a 
                                range of complex needs, including autism, learning disabilities, 
                                mental health conditions, and behaviours that challenge.
                            </p>

                            <p>
                                Our services are built around understanding each person’s 
                                unique strengths, preferences, and goals, ensuring care 
                                that is both high-quality and deeply human.
                            </p>

                        </div>
                    </div>

                    {/* RIGHT SIDE — IMAGE INSIDE CIRCLE */}
                    <div className="flex justify-center md:justify-end relative">
                        <div className=" overflow-hidden flex items-center justify-center">
                            <img
                                src="/Section_ImageRight1.png"
                                alt="Smiling woman"
                                className="object-cover w-full h-full scale-110 md:scale-100" />
                        </div>
                    </div>
                </div>

                {/* ========================== */}
                {/*   SERVICE STRIP SECTIONS   */}
                {/* ========================== */}

                <div className="max-w-7xl mx-auto px-6 mt-32 flex flex-col gap-16">

                    {/* 1 — PMLD */}
                    <div className="
                    w-full 
                    bg-[#A094F7]
                    rounded-[40px]
                    px-10 py-12 
                    text-[#002B32]
                    ">
                    <h3 className="font-extrabold text-2xl md:text-3xl">
                        Profound and Multiple Learning Disabilities (PMLD)
                    </h3>
                    <p className="mt-4 text-lg leading-relaxed">
                        We provide specialist care for individuals with profound and multiple learning disabilities,
                        offering consistent support that promotes comfort, engagement, and dignity in everyday life.
                    </p>
                    </div>

                    {/* 2 — Autism (ASC) */}
                    <div className="
                    w-full 
                    bg-gradient-to-r from-[#1D47FF] to-[#5134FF]
                    rounded-[40px]
                    px-10 py-12
                    text-white
                    ">
                    <h3 className="font-extrabold text-2xl md:text-3xl">
                        Autism (ASC)
                    </h3>
                    <p className="mt-4 text-lg leading-relaxed">
                        Every autistic person is unique. We deliver tailored support that respects individuality, reduces
                        anxiety, and encourages confidence, connection, and self-expression.
                    </p>
                    </div>

                    {/* 3 — Mental Health */}
                    <div className="
                    w-full 
                    bg-[#A094F7]
                    rounded-[40px]
                    px-10 py-12 
                    text-[#002B32]
                    ">
                    <h3 className="font-extrabold text-2xl md:text-3xl">
                        Mental Health
                    </h3>
                    <p className="mt-4 text-lg leading-relaxed">
                        Our mental health services focus on recovery, resilience, and wellbeing, helping individuals
                        manage challenges, build independence, and thrive in their own way.
                    </p>
                    </div>

                    {/* 4 — Behaviours of Concern */}
                    <div className="
                    w-full 
                    bg-gradient-to-r from-[#1D47FF] to-[#5134FF]
                    rounded-[40px]
                    px-10 py-12
                    text-white
                    ">
                    <h3 className="font-extrabold text-2xl md:text-3xl">
                        Behaviours of Concern
                    </h3>
                    <p className="mt-4 text-lg leading-relaxed">
                        We take a compassionate, evidence-based approach, understanding that all behaviour is communication.
                        Our teams work to identify causes, reduce distress, and create positive outcomes.
                    </p>
                    </div>


                    {/* 5 — Sensory Needs */}
                    <div className="
                    w-full 
                    bg-[#A094F7]
                    rounded-[40px]
                    px-10 py-12 
                    text-[#002B32]
                    ">
                    <h3 className="font-extrabold text-2xl md:text-3xl">
                        Sensory Needs
                    </h3>
                    <p className="mt-4 text-lg leading-relaxed">
                        We support individuals with sensory sensitivities by creating calm, adaptive environments that
                        promote comfort, focus, and engagement.
                    </p>
                    </div>
                </div>
            </section>
            
    );
}
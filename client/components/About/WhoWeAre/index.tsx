


export default function WhoWeAre() {

    return (           
        <section className="w-full bg-[#918CF2] py-20">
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
                        <span className="text-[#1F2A44]">We Are?</span>
                    </h2>

                    {/* PARAGRAPHS */}
                    <div className="mt-8 space-y-6 text-lg md:text-xl text-[#1F2A44] leading-relaxed">
                        <p>
                            MUVE Healthcare Group exists to make quality care human,
                            accessible, and empowering.
                        </p>

                        <p>
                            We bring together specialist services, from supported living and
                            residential care to community, mental health, and children’s
                            services, all united by one purpose: to move care forward.
                        </p>

                        <p>
                            Our teams are guided by compassion, professionalism, and respect.
                            Every day, we work alongside individuals, families, and local
                            authorities to deliver meaningful, person-centred care that helps
                            people live with confidence, dignity, and independence.
                        </p>
                    </div>
                </div>

                {/* RIGHT SIDE — IMAGE INSIDE CIRCLE */}
                <div className="flex justify-center md:justify-end relative">
                    <div className=" overflow-hidden flex items-center justify-center">
                        <img
                            src="/Section_ImageRight.png"
                            alt="Smiling woman"
                            className="object-cover w-full h-full scale-110 md:scale-100" />
                    </div>
                </div>

            </div>
        </section>
            
    );
}
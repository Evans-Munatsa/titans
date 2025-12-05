import Image from "next/image";


export default function Social() {

    return (
        <section className="w-full bg-gradient-to-b from-[#4C6FFF] to-[#3BB4C5] text-white py-24">
            <div className="max-w-7xl mx-auto px-6">

                {/* TOP SECTION */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

                {/* LEFT TEXT */}
                <div>
                    <h2 className="text-5xl font-bold mb-6">Social Value</h2>
                    <p className="text-lg leading-relaxed max-w-xl">
                    This Social Impact Commitment reflects not only our progress but our promise to 
                    keep care personal, inclusive, and empowering for everyone we support. Every 
                    achievement shared here is the result of dedicated teams who go above and beyond 
                    each day, and the individuals, families, and communities who inspire us to do more.
                    <br /><br />
                    As we look ahead, our commitment remains the same: to build a future where every 
                    act of care enriches lives and leaves a lasting impact.
                    </p>
                </div>

                {/* RIGHT LOGO */}
                <div className="flex md:justify-end justify-center">
                    <div className="flex flex-col items-center md:items-end">
                    <Image 
                        src="/logos/Muve-For-Good.png"
                        alt="MUVE For Good"
                        width={400}
                        height={300}
                        className="mb-3"
                    />
                    </div>
                </div>

                </div>

                {/* VALUE CARDS */}
                <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                {[
                    {
                    num: "1",
                    title: "Care Through Employment",
                    desc: "Create inclusive, fair, and long-term employment pathways across our healthcare divisions.",
                    },
                    {
                    num: "2",
                    title: "Care For Community",
                    desc: "Strengthen local partnerships that create belonging and social connection.",
                    },
                    {
                    num: "3",
                    title: "Care For The Environment",
                    desc: "Reduce our environmental footprint and promote greener care operations.",
                    },
                    {
                    num: "4",
                    title: "Care For Well-being",
                    desc: "Prioritise mental, physical, and emotional wellbeing for every member of our care community.",
                    },
                    {
                    num: "5",
                    title: "Care Through Education",
                    desc: "Build capacity and career progression across the care sector.",
                    },
                ].map((card, index) => (
                    <div
                    key={index}
                    className="bg-[#20E3D8] rounded-full w-full aspect-[3/4] flex flex-col items-center justify-center text-center px-6 text-[#002B32] shadow-lg"
                    >
                    <h3 className="text-6xl font-black">{card.num}</h3>
                    <h4 className="text-xl font-bold mt-4">{card.title}</h4>
                    <p className="text-sm mt-3">{card.desc}</p>
                    </div>
                ))}
                </div>

                {/* BUTTON */}
                <div className="flex justify-center mt-12">
                <button className="px-8 py-3 bg-white text-[#002B32] rounded-full font-semibold shadow hover:opacity-90 transition">
                    Learn More
                </button>
                </div>

                {/* BOTTOM CQC CARD */}
                <div className="mt-20 w-full bg-white rounded-[60px] shadow-lg overflow-hidden flex flex-col md:flex-row items-center">

                {/* LEFT LOGO */}
                <div className="bg-[#FFFFF] w-full md:w-[40%] p-10 flex flex-col items-start justify-center gap-4">
                    <Image
                    src="/logos/cqc.svg"
                    alt="CQC Logo"
                    width={130}
                    height={130}
                    />
                    <a
                    href="#"
                    className="text-[#002B32] underline font-semibold text-lg"
                    >
                    See Report
                    </a>
                </div>

                {/* RIGHT TEXT & IMAGE */}
                <div className="bg-[#1E3A8A] text-white w-full md:w-[60%] p-10 rounded-l-[60px] flex flex-col md:flex-row items-center gap-8">

                    {/* TEXT */}
                    <div className="flex-1">
                    <p className="text-lg leading-relaxed">
                        Our vision for <strong>MUVE</strong> is to create a global community of healthcare
                        professionals dedicated to making a positive impact on people’s lives. 
                        Together, we are transforming the future of healthcare.
                    </p>

                    <p className="mt-6 font-semibold">David Swali</p>
                    <p className="text-sm opacity-80">Director</p>
                    </div>

                    {/* IMAGE */}
                    <Image
                    src="/photo.png"
                    alt="David Swali"
                    width={160}
                    height={160}
                    className="rounded-full object-cover shadow-lg"
                    />

                </div>

                </div>

            </div>
        </section>

    );
}
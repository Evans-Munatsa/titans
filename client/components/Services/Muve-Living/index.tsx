import Image from "next/image";


export default function MuveLiving() {
    return (
        <section className="w-full bg-gradient-to-br from-[#FEE27A] to-[#FFD46B] relative overflow-hidden py-20">
            {/* Decorative Pattern Overlay */}
            {/* <img
                src="/pattern.svg"
                alt=""
                className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
            /> */}

            <div className="relative max-w-7xl mx-auto px-6 lg:px-4 flex flex-col lg:flex-row items-center gap-16 z-10">
                {/* LEFT IMAGE & CIRCLE */}
                <div className="flex justify-center md:justify-start">
                    <div className=" overflow-hidden flex items-center justify-center">
                        <img
                            src="/buble/muveliving.png"
                            alt="Smiling woman"
                            className="object-cover w-full h-full scale-100 md:scale-100" />
                    </div>
                </div>

                {/* RIGHT TEXT & FORM */}
                <div className="flex flex-col gap-6 items-end text-right">

                    {/* Logo */}
                    <div className="flex justify-end">
                        <img
                            src="logos/services/muve-living.svg"
                            alt="MUVE Living Logo"
                            className="w-[200px] md:w-[260px] justify-end " />
                    </div>

                    {/* Description */}
                    <p className="text-xl md:text-2xl leading-relaxed text-[#002B32] max-w-2xl">
                        <span className="font-bold">MUVE Living</span> helps people live independently and
                        confidently and adapts care to each person’s goals, promoting dignity,
                        independence, and connection.
                    </p>

                    {/* FORM BOX */}
                    <div className="bg-[#F27659] p-8 rounded-3xl shadow-lg w-full">
                        <h3 className="text-2xl md:text-3xl font-extrabold mb-6">
                            Let’s Start a Conversation!
                        </h3>

                        <form className="flex flex-col gap-4">
                            {/* FULL NAME */}
                            <input
                                type="text"
                                placeholder="FULL NAME*"
                                className="w-full px-5 py-3 rounded-full bg-white text-[#002B32] placeholder-[#9BA9AC] text-lg outline-none" />

                            {/* PHONE */}
                            <input
                                type="text"
                                placeholder="PHONE NUMBER*"
                                className="w-full px-5 py-3 rounded-full bg-white text-[#002B32] placeholder-[#9BA9AC] text-lg outline-none" />

                            {/* EMAIL */}
                            <input
                                type="email"
                                placeholder="EMAIL ADDRESS*"
                                className="w-full px-5 py-3 rounded-full bg-white text-[#002B32] placeholder-[#9BA9AC] text-lg outline-none" />

                            {/* SUBMIT BUTTON */}
                            <button
                                type="submit"
                                className="w-full mt-2 px-6 py-3 rounded-full bg-[#1E2F5C] text-white text-lg font-semibold shadow hover:opacity-90 transition"
                            >
                                Submit
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}
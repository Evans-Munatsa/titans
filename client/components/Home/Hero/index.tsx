export default function Hero() {
  return (
    <section className="relative w-full bg-[#A98CF5] overflow-hidden">
    {/* <section className="flex bg-[#A98CF5] flex-col overflow-hidden md:flex-row items-center justify-between px-4 md:px-6 py-4 space-y-6 md:space-y-0"> */}

      {/* Pattern Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/Pattern.svg"
          alt="pattern background"
          className="opacity-[0.50]"
        />
      </div>


      <div className="relative z-10 mx-auto px-6 pt-12 md:px-14 grid md:grid-cols-2 items-start">
        {/* LEFT IMAGE */}
        <div className="md:2-1/2 flex justify-center relative">
          <img
            src="/waist-up.png"
            alt="Smiling woman"
            className="w-[120%] md:w-[140%] md:mt-12 scale-110 transition duration-500"
          />
        </div>



        {/* RIGHT TEXT AREA */}
        <div className="flex flex-col gap-8 pt-14 mt-10 md:mt-0">

          {/* HEADING */}
          <h3 className="text-white font-extrabold text-4xl md:text-5xl leading-tight">
            <span className="bg-[#20E3D8] text-[#002B32] px-3 py-1 rounded-md">
              Redefining
            </span>{" "}the healthcare
             journey for everyone, everywhere.
          </h3>

          {/* CALLOUT BOX */}
          <div className="bg-[#20E3D8] text-[#002B32] p-8 rounded-[32px] shadow-lg w-full max-w-2xl">

            <p className="text-lg md:text-xl leading-relaxed">
              “We exist to make care feel human again. Empowering people to live
              with dignity, independence, and connection, and making quality care
              available to every community we serve.”
            </p>

            {/* BUTTONS */}
            <div className="flex gap-4 flex-wrap mt-8">

              <a
                href="#"
                className="px-8 py-3 rounded-full bg-[#4169E1] text-white font-semibold text-lg shadow transition hover:opacity-90"
              >
                Learn More
              </a>

              <a
                href="#"
                className="px-8 py-3 rounded-full border-2 border-[#002B32] text-[#002B32] font-semibold text-lg transition hover:bg-[#002B32] hover:text-white"
              >
                Make a Referral
              </a>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

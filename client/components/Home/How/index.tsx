import Image from "next/image";

export default function HowWeHelp() {
    return (
                  <section className="bg-gradient-to-b from-[#4250e3] to-[#5a6eea] py-20 px-6 relative overflow-hidden">

      {/* Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">
          How can we <span className="bg-[#00E1FF] text-[#1E2A4A] px-2 py-1 rounded-md">help</span> you?
        </h2>
      </div>

      {/* Curved SVG line */}
      <img
  src="/Section_Graphic.svg"
  alt="Decorative Line"
  className="absolute left-1/2 top-0 -translate-x-1/2 h-full w-auto opacity-30"
/>

      <div className="relative max-w-6xl mx-auto space-y-32">

        {/* === 1. Supported Living === */}
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10">
          {/* Image */}
          <div className="flex justify-center md:justify-start">
            <Image
              src="/muve-logo.png"
              width={350}
              height={350}
              alt="Supported Living Placeholder"
              className="rounded-full object-cover w-64 h-64 md:w-72 md:h-72"
            />
          </div>

          {/* Text */}
          <div>
            <h3 className="text-white font-bold text-xl mb-2">Supported Living</h3>
            <p className="text-white/90 leading-relaxed">
              Empowering individuals to live independently with flexible, 
              person-centred support in their own homes or shared settings.
            </p>
          </div>
        </div>

        {/* === 2. Residential Care === */}
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10">

          {/* Text */}
          <div className="order-2 md:order-1">
            <h3 className="text-white font-bold text-xl mb-2">Residential Care</h3>
            <p className="text-white/90 leading-relaxed">
              Providing safe, nurturing environments with 24-hour support focused on
              comfort, dignity, and personalised care.
            </p>
          </div>

          {/* Image */}
          <div className="order-1 md:order-2 flex justify-center md:justify-end">
            <Image
              src="/muve-logo.png"
              width={350}
              height={350}
              alt="Residential Care Placeholder"
              className="rounded-full object-cover w-64 h-64 md:w-72 md:h-72"
            />
          </div>
        </div>

        {/* === 3. Community Care === */}
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10">
          {/* Image */}
          <div className="flex justify-center md:justify-start">
            <Image
              src="/muve-logo.png"
              width={350}
              height={350}
              alt="Community Care Placeholder"
              className="rounded-full object-cover w-64 h-64 md:w-72 md:h-72"
            />
          </div>

          {/* Text */}
          <div>
            <h3 className="text-white font-bold text-xl mb-2">Community Care</h3>
            <p className="text-white/90 leading-relaxed">
              Delivering compassionate, in-home and outreach support that helps 
              people stay connected, independent, and active within their communities.
            </p>
          </div>
        </div>

        {/* === 4. Mental Health Services === */}
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10">

          {/* Text */}
          <div className="order-2 md:order-1">
            <h3 className="text-white font-bold text-xl mb-2">Mental Health Services</h3>
            <p className="text-white/90 leading-relaxed">
              Offering therapeutic and recovery-focused care that promotes emotional
              wellbeing, resilience, and long-term independence.
            </p>
          </div>

          {/* Image */}
          <div className="order-1 md:order-2 flex justify-center md:justify-end">
            <Image
              src="/muve-logo.png"
              width={350}
              height={350}
              alt="Mental Health Services Placeholder"
              className="rounded-full object-cover w-64 h-64 md:w-72 md:h-72"
            />
          </div>
        </div>

        {/* === 5. Children’s Services === */}
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10">
          {/* Image */}
          <div className="flex justify-center md:justify-start">
            <Image
              src="/muve-logo.png"
              width={350}
              height={350}
              alt="Children's Services Placeholder"
              className="rounded-full object-cover w-64 h-64 md:w-72 md:h-72"
            />
          </div>

          {/* Text */}
          <div>
            <h3 className="text-white font-bold text-xl mb-2">Children’s Services</h3>
            <p className="text-white/90 leading-relaxed">
              Supporting children and young people through structured, nurturing care 
              that builds confidence, stability, and brighter futures.
            </p>
          </div>
        </div>

      </div>
    </section>
    )
}
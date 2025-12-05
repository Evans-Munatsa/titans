export default function Path() {
  return (
    <section className="relative bg-[#1F3154] overflow-hidden pt-80">
    
    {/* <!-- Background Pattern (top-right) --> */}
    <img 
        src="/pattern.svg" 
        alt="" 
        className="absolute top-0 right-0 w-[480px] opacity-25 pointer-events-none select-none"
    />

    <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
        
        {/* <!-- Wave Line SVG (behind everything) --> */}
        <img 
        src="/path-line.svg" 
        alt="" 
        className="absolute left-0 top-[120px] w-full max-w-[1200px] opacity-80 pointer-events-none select-none"
        />

        {/* <!-- TEXT + CALLOUT --> */}
        <div className="relative z-20 max-w-xl">

        {/* <!-- MAIN TITLE --> */}
        <h2 className="text-white text-4xl md:text-6xl font-bold mb-10">
            The <span className="bg-[#26E6DB] text-[#1F3154] px-4 py-1 rounded-lg">Path</span> to Care
        </h2>

        {/* <!-- CALLOUT BOX --> */}
        <div className="
            bg-[#26E6DB]
            text-[#1F3154]
            p-8 
            rounded-[32px]
            shadow-xl 
            w-[340px]
            md:w-[380px]
            relative 
            z-30
        ">
            <h3 className="text-2xl font-bold mb-2">Listen</h3>
            <p className="text-base leading-relaxed">
            We start by understanding you and what matters most.
            </p>
        </div>
        </div>

        {/* <!-- LABELS UNDER THE LINE --> */}
        <div className="relative z-20 mt-20 text-white font-semibold text-sm md:text-base">
        <div className="absolute left-[120px] top-[40px]">Plan</div>
        <div className="absolute left-[340px] top-[10px]">Adjust</div>
        <div className="absolute left-[530px] top-[45px]">Evaluate</div>
        <div className="absolute left-[140px] top-[140px]">Match</div>
        <div className="absolute left-[360px] top-[120px]">Support</div>
        </div>

        {/* <!-- IMAGE OF TWO GUYS (ABSOLUTE ON RIGHT) --> */}
        <img
        src="/two-guys.png"
        alt=""
        className="
            absolute 
            right-0 
            bottom-0
            w-[620px]
            md:w-[720px]
            lg:w-[820px]
            object-contain
            z-30
        "
        />

    </div>
    </section>
  );
}
export default function WorkWithUs() {
  return (
    <section className="bg-[#918CF2] pt-24 pb-32 relative">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">

        {/* TOP SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

          {/* LEFT TEXT */}
          <div>
            <h1 className="text-white text-6xl font-extrabold mb-6 drop-shadow">
              Work With Us
            </h1>
            <p className="text-white text-xl font-semibold mb-10 drop-shadow">
              If you love working with people, you’ll love
              working with Muve.
            </p>

            {/* CATEGORY BUTTONS */}
            <div className="flex flex-wrap gap-4">
              {[
                "Support",
                "Administration",
                "Clinical",
                "Maintenance",
                "Operations",
                "Finance",
              ].map((label) => (
                <button
                  key={label}
                  className="
                    bg-[#23314F]
                    text-white
                    px-6 py-2
                    rounded-full
                    font-medium
                    hover:opacity-80
                  "
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center md:justify-end">
            <div className="overflow-hidden flex items-center justify-center">
              <img
                src="/Section_Image.png"
                alt="Smiling Nurse"
                className="object-cover w-full h-full scale-110 md:scale-100"
              />
            </div>
          </div>
        </div>


        {/* JOB CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-20">

          {/* CARD TEMPLATE */}
          {Array(3).fill(0).map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-lg shadow-lg overflow-hidden"
            >
              {/* IMAGE */}
              <img
                src="/blog/blog.png"
                className="w-full h-64 object-cover"
                alt="job"
              />

              {/* CONTENT */}
              <div className="bg-[#94F1F2] p-6 text-[#1F3154]">
                <h3 className="font-bold text-xl mb-2">
                  {i === 0 && "Registered Nurse Supported Living & Community Care"}
                  {i === 1 && "Support Worker Supported Living & Community Care"}
                  {i === 2 && "Maintenance Manager General + Electric"}
                </h3>

                <p className="font-bold text-sm">Birmingham</p>
                <p className="font-bold text-sm mb-3">£20 p/h</p>

                <p className="text-sm mb-6 leading-relaxed">
                  We’re looking for a compassionate and skilled Registered
                  Nurse to join our team supporting adults with learning
                  disabilities, autism, and complex health needs. You’ll provide
                  high-quality, person-centred care that promotes independence
                  and dignity.
                </p>

                <button
                  className="
                    bg-[#1F3154] 
                    text-white 
                    px-6 py-2 
                    rounded-full 
                    font-medium
                    hover:opacity-90
                  "
                >
                  View Job
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* VIEW ALL BUTTON */}
        <div className="flex justify-center mt-16">
          <button
            className="
              bg-[#1F3154] 
              text-white 
              px-12 py-3 
              rounded-full 
              text-lg 
              font-semibold
              hover:opacity-90
            "
          >
            View All
          </button>
        </div>
      </div>
    </section>
  );
}

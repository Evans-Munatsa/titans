export default function Contact() {
  return (
    <section className="bg-[#C8BDED] pt-20 pb-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

          {/* LEFT SIDE */}
          <div>
            <h2 className="text-white text-6xl font-extrabold mb-4 drop-shadow">
              Contact
            </h2>
            <p className="text-white text-xl font-semibold mb-10 drop-shadow">
              Let’s start a conversation!
            </p>

            <div className="space-y-6 text-[#1F3154] text-lg">
              <div>
                <h4 className="font-bold">Email</h4>
                <p>hello@muvehealthcare.co.uk</p>
              </div>

              <div>
                <h4 className="font-bold">Contact No.</h4>
                <p>0808 1754091</p>
              </div>

              <div>
                <h4 className="font-bold">Address</h4>
                <p>
                  Suite 1 | Aqueous II | Rocky Lane | Birmingham | B6 5RQ
                </p>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-6 mt-10">
              <a href="#"><img src="/icons/LinkedIn.svg" className="w-7" /></a>
              <a href="#"><img src="/icons/instagram.svg" className="w-7" /></a>
              <a href="#"><img src="/icons/facebook.svg" className="w-7" /></a>
            </div>
          </div>

          {/* RIGHT SIDE FORM */}
          <div
            className="
              bg-[#1F3154] 
              rounded-[30px] 
              p-10 
              shadow-xl
              w-full
            "
          >
            <form className="space-y-4">
              <input
                type="text"
                placeholder="FIRST NAME*"
                className="w-full bg-white rounded-[25px] py-3 px-5 text-sm outline-none"
              />

              <input
                type="text"
                placeholder="LAST NAME*"
                className="w-full bg-white rounded-[25px] py-3 px-5 text-sm outline-none"
              />

              <input
                type="text"
                placeholder="PHONE NUMBER*"
                className="w-full bg-white rounded-[25px] py-3 px-5 text-sm outline-none"
              />

              <input
                type="email"
                placeholder="EMAIL ADDRESS*"
                className="w-full bg-white rounded-[25px] py-3 px-5 text-sm outline-none"
              />

              <textarea
                placeholder="MESSAGE*"
                rows={4}
                className="w-full bg-white rounded-[25px] py-3 px-5 text-sm outline-none resize-none"
              />

              <button
                type="submit"
                className="
                  w-full
                  text-white 
                  font-semibold 
                  text-lg 
                  bg-[#12D7E8] 
                  py-3 
                  rounded-[25px]
                  hover:opacity-90
                "
              >
                Submit
              </button>
            </form>
          </div>
        </div>

        {/* DIVIDER LINE */}
        <div className="w-full h-[6px] bg-[#12D7E8] mt-24 mb-16 rounded-full"></div>

        {/* LOCATIONS */}
        <h2 className="text-white text-5xl font-extrabold mb-16 drop-shadow">
          Locations
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-10 text-[#1F3154]">
          {/* HEAD OFFICE */}
          <div>
            <h4 className="font-bold text-lg mb-3">Head Office</h4>
            <p className="leading-relaxed">
              Marva Group<br />
              Suite 1<br />
              Aqueous II<br />
              Rocky Lane<br />
              Birmingham<br />
              B6 5RQ
            </p>
          </div>

          {/* LONDON */}
          <div>
            <h4 className="font-bold text-lg mb-3">London</h4>
            <p className="leading-relaxed">
              St. Magnus House<br />
              3 Lower Thames St Bridge,<br />
              London<br />
              EC3R 6HE
            </p>
          </div>

          {/* MANCHESTER */}
          <div>
            <h4 className="font-bold text-lg mb-3">Manchester</h4>
            <p className="leading-relaxed">
              Conavon Court<br />
              Blackfriars Street<br />
              Manchester<br />
              M3 5BQ
            </p>
          </div>

          {/* GLASGOW */}
          <div>
            <h4 className="font-bold text-lg mb-3">Glasgow</h4>
            <p className="leading-relaxed">
              204 - 206 Bath Street<br />
              Office 7<br />
              Glasgow<br />
              G2 4HW
            </p>
          </div>

          {/* NEWCASTLE */}
          <div>
            <h4 className="font-bold text-lg mb-3">Newcastle</h4>
            <p className="leading-relaxed">
              The Quadrus Centre<br />
              Woodstock Way<br />
              Boldon Business Park<br />
              NE35 9PF
            </p>
          </div>

          {/* IRELAND */}
          <div>
            <h4 className="font-bold text-lg mb-3">Ireland</h4>
            <p className="leading-relaxed">
              Third Floor<br />
              8/9 Westmoreland Street<br />
              Dublin<br />
              D02 Y889
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

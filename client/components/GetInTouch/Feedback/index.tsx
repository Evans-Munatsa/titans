export default function FeedbackForm() {
  return (
    <section className="w-full bg-[#62E5E7] py-20 px-6 lg:px-20">
      
      {/* Heading */}
      <div className="max-w-4xl">
        <h1 className="text-[48px] font-bold text-white leading-none">Chat To Us</h1>
        <p className="text-[24px] font-semibold text-[#003366] mt-2">We Love Feedback</p>
      </div>

      {/* Tabs */}
      <div className="mt-10 flex items-center gap-4 flex-wrap">
        <button className="px-8 py-3 rounded-full border-2 border-[#003366] text-[#003366] font-semibold bg-white">
          Compliments
        </button>

        <button className="px-8 py-3 rounded-full bg-[#003366] text-white font-semibold">
          Complaints
        </button>

        <button className="px-8 py-3 rounded-full bg-[#003366] text-white font-semibold">
          Suggestion
        </button>
      </div>

      {/* I am a… */}
      <div className="mt-12">
        <p className="text-[16px] font-semibold text-[#003366]">I am a…</p>

        <div className="flex items-center gap-6 mt-4 flex-wrap">
          {["Client", "Family", "Friend", "Team Member", "Community Member", "Other"].map((label) => (
            <label key={label} className="flex items-center gap-2 cursor-pointer">
              <span className="text-[#003366]">{label}</span>
              <span className="h-5 w-5 bg-white rounded-full border border-[#003366]"></span>
            </label>
          ))}
        </div>
      </div>

      {/* Form */}
      <form className="mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          <div>
            <label className="font-semibold text-[#003366]">First Name</label>
            <input
              type="text"
              className="w-full mt-2 px-4 py-3 rounded-full bg-white outline-none"
            />
          </div>

          <div>
            <label className="font-semibold text-[#003366]">Last Name</label>
            <input
              type="text"
              className="w-full mt-2 px-4 py-3 rounded-full bg-white outline-none"
            />
          </div>

          <div>
            <label className="font-semibold text-[#003366]">Email</label>
            <input
              type="email"
              className="w-full mt-2 px-4 py-3 rounded-full bg-white outline-none"
            />
          </div>

          <div>
            <label className="font-semibold text-[#003366]">Phone</label>
            <input
              type="text"
              className="w-full mt-2 px-4 py-3 rounded-full bg-white outline-none"
            />
          </div>
        </div>

        {/* Message */}
        <div className="mt-6">
          <label className="font-semibold text-[#003366]">Message</label>
          <textarea
            className="w-full mt-2 h-48 rounded-3xl bg-white p-6 resize-none outline-none"
          ></textarea>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="mt-8 px-10 py-3 rounded-full bg-[#003366] text-white font-semibold hover:bg-[#022c5a] transition"
        >
          Submit
        </button>
      </form>
    </section>
  );
}

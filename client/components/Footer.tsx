import Image from "next/image";
import Link from "next/link";

export default function Footer() {
    return (
        
    <footer className="bg-navyblue text-white py-16 px-6">
      <div className="max-w-7xl mx-auto flex flex-col items-center">

        {/* Top Section */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-12 items-start text-center md:text-left">

          {/* Left Column - Offices */}
          <div className="flex justify-center md:justify-start gap-16">
            {/* UK Office */}
            <div>
              <h3 className="font-semibold mb-3">UK Office</h3>
              <p className="text-sm leading-6">
                Suite 1<br />
                Aqueous II<br />
                Rocky Lane<br />
                Birmingham<br />
                B6 5RQ
              </p>
            </div>

            {/* Ireland Office */}
            <div>
              <h3 className="font-semibold mb-3">Ireland Office</h3>
              <p className="text-sm leading-6">
                Third Floor<br />
                8/9 Westmoreland<br />
                Street<br />
                Dublin<br />
                D02 Y889
              </p>
            </div>
          </div>

          {/* Logo Section */}
          <div className="flex flex-col items-center">
            <Image
              src="/muve-logo.png"
              width={180}
              height={80}
              alt="Muve Healthcare"
            />

            <p className="mt-6 text-sm text-center">
              © 2025 Muve Healthcare Group.<br />
              All Rights Reserved. Site by Marva Group.
            </p>
          </div>

          {/* Right Column - Links + Social Icons */}
          <div className="flex flex-col items-center md:items-end gap-6">

            {/* Links */}
            <div className="text-sm space-y-2">
              <p className="font-lexend hover:text-gray-300 cursor-pointer">Modern Slavery</p>
              <p className="hover:text-gray-300 cursor-pointer">Privacy Policy</p>
              <p className="hover:text-gray-300 cursor-pointer">CQC Report</p>
              <p className="hover:text-gray-300 cursor-pointer">Terms + Conditions</p>
              <p className="hover:text-gray-300 cursor-pointer">Revoke consents</p>
            </div>

            {/* Social Icons */}
            <div className="flex gap-4 mt-2">
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-[#1E2A4A] font-bold"
              >
                in
              </a>

              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-[#1E2A4A]"
              >
                <span className="text-xl">@</span>
              </a>

              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-[#1E2A4A] font-bold"
              >
                f
              </a>
            </div>

          </div>
        </div>
      </div>
    </footer>

        
    );
}
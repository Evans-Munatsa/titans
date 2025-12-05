import { navItems } from "@/lib/constants";
import Link from "next/link";
import Image from "next/image";
// import { HiMagnifyingGlass } from "react-icons/hi";
import { HiOutlineMagnifyingGlass } from "react-icons/hi2";
import { Button } from "./ui/button";

// import HiMagnifyingGlass from "react-icons/hi";

export default function Navbar() {
    return (
        // <nav className="fixed top-0 left-0 right-0 z-50 bg-navyblue backdrop-blur-md border-b border-border trasition-colors duration-300">
        //     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        //         <div className="flex justify-between items-center h-16">
        //             <div>
        //                 <img  src="/muve-logo.png" alt="Muve" />
        //             </div>

        //             {/* Desktop Navigation */}
        //             <div className="hidden md:block">
        //                 <div className="flex items-baseline space-x-8">
        //                     {navItems.map((item) => (
        //                         <Link
        //                             className="text-primaryText hover:text-primary px-3 py-2 text-sm font-medium transition-colors duration-300"
        //                             key={item.name}
        //                             href={item.href}
        //                             >
        //                             {item.name}
        //                         </Link>
        //                     ))}
        //                 </div>
        //             </div>

        //             {/* Search */}
        //             <div className="hidden md:flex items-center space-x-4">
        //                 <Button>Search</Button>
        //             </div>
        //         </div>
        //     </div>
        // </nav>

        <nav className="w-full bg-navyblue text-white">
            <div className="max-w-7xl mx-auto px-6 py-4">
                <div className="flex items-center justify-between">

                {/* Logo */}
                <div className="flex items-center gap-2">
                    <Image
                    src="/muve-logo.png"
                    alt="Muve Logo"
                    width={140}
                    height={60}
                    />
                </div>

                {/* Nav Links */}
                <ul className="hidden md:flex items-center gap-10 font-semibold text-white text-sm">
                    <li><Link href="/About" className="hover:text-primary">About</Link></li>
                    <li><Link href="/Services" className="hover:text-primary">Services</Link></li>
                    <li><Link href="/Resources" className="hover:text-primary">Resources</Link></li>
                    <li><Link href="/Stories" className="hover:text-primary">Stories+Impact</Link></li>
                    <li><Link href="/Contact" className="hover:text-primary">Get in Touch</Link></li>
                </ul>

                {/* Search Button */}
                <Button className="bg-white text-navyblue flex items-center gap-2 px-4 py-2 rounded-full">
                    <span className="text-lg">...</span>
                    <HiOutlineMagnifyingGlass size={20} />
                </Button>
                </div>
            </div>
        </nav>
    )
}
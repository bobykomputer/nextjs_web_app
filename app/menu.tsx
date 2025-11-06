import Link from "next/link";
//import Image from "next/image";


export default function Menu() {
  
  return (
    <div className="flex flex-row ">

      <header className="flex flex-1 h-15">
        
        <div className="flex justify-center md:justify-end items-center w-full">
          <p className="font-bold text-sm md:text-2xl">logo</p>
        </div>

      </header>


      <nav className="flex-3 flex justify-end items-center">
        <ul className="flex space-x-3 md:space-x-10">
          <li><Link href="/" className="hover:text-red-800 text-[#000000] font-sans font-bold text-sm md:text-2xl">menu 1</Link></li>
          <li><Link href="/" className="hover:text-red-800 text-[#000000] font-sans font-bold text-sm md:text-2xl">menu 2</Link></li>
          <li><Link href="/" className="hover:text-red-800 text-[#000000] font-sans font-bold text-sm md:text-2xl">menu 3</Link></li>
        </ul>
      </nav>

      <div className="flex flex-1"></div>
      
    </div>
  );
}

{/*bg-linear-to-b from-[#f5bd79] to-[#fff3e4] */}

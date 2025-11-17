import Link from "next/link";

export default function Menu() {
  return (
    <div className="fixed top-0 left-0 w-full z-50 bg-transparent">
      <div className="flex flex-row items-center px-6 py-4">

        <header className="flex flex-2">
          <div className="flex justify-center md:justify-center items-center w-full">
            <p className="font-bold text-sm md:text-4xl text-white drop-shadow">
              👊 Bud & Terence
            </p>
          </div>
        </header>

        <nav className="flex-3 flex justify-end items-center">
          <ul className="flex space-x-3 md:space-x-10">
            <li>
              <Link
                href="/"
                className="hover:text-red-800 text-white font-bold text-sm md:text-2xl drop-shadow"
              >
                Le duo
              </Link>
            </li>
            <li>
              <Link
                href="/terence"
                className="hover:text-red-800 text-white font-bold text-sm md:text-2xl drop-shadow"
              >
                Terence Hill
              </Link>
            </li>
            <li>
              <Link
                href="/bud"
                className="hover:text-red-800 text-white font-bold text-sm md:text-2xl drop-shadow"
              >
                Bud Spencer
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="hover:text-red-800 text-white font-bold text-sm md:text-2xl drop-shadow"
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex flex-1"></div>
      </div>
    </div>
  );
}



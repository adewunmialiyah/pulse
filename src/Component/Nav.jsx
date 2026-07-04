import { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#F8FAFC] border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        
        <div className="font-bold text-lg text-gray-900">Pulse</div>

        <button
          className="md:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✕" : "☰"}
        </button>

        <ul className="hidden md:flex gap-6 list-none">
          <li>
            <a href="#home" className="text-gray-600 hover:text-gray-900 text-sm">
              Home
            </a>
          </li>
          <li>
            <a href="#meds" className="text-gray-600 hover:text-gray-900 text-sm">
              Meds
            </a>
          </li>
          <li>
            <a href="#timeline" className="text-gray-600 hover:text-gray-900 text-sm">
              Client
            </a>
          </li>
          <li>
            <a href="#ai" className="text-gray-600 hover:text-gray-900 text-sm">
              Ask AI
            </a>
          </li>
        </ul>

        
        <div className="hidden md:flex gap-3">
          <button className="border border-gray-400 text-gray-700 px-4 py-2 rounded-md text-sm hover:bg-gray-100 transition-colors">
            Log in
          </button>
          <button className="bg-sky-600 text-white px-4 py-2 rounded-md text-sm hover:bg-sky-700 transition-colors">
            Sign up
          </button>
        </div>
      </div>

      {isOpen && (
        <ul className="md:hidden flex flex-col gap-4 mt-4 list-none">
          <li>
            <a href="#home" className="text-gray-600 text-sm">
              Home
            </a>
          </li>
          <li>
            <a href="#meds" className="text-gray-600 text-sm">
              Meds
            </a>
          </li>
          <li>
            <a href="#timeline" className="text-gray-600 text-sm">
              Client
            </a>
          </li>
          <li>
            <a href="#ai" className="text-gray-600 text-sm">
              Ask AI
            </a>
          </li>
          <li>
            <button className="border border-gray-400 text-gray-700 px-4 py-2 rounded-md text-sm w-full">
              Log in
            </button>
          </li>
          <li>
            <button className="bg-[#2563EB] text-white px-4 py-2 rounded-md text-sm w-full">
              Sign up
            </button>
          </li>
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
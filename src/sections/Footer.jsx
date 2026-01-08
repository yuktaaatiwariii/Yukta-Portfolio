export default function Footer() {
  return (
    <footer className="bg-black text-gray-400">
      <div className="w-full mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between">
        {/* Left */}
        <p className="text-sm">
          © {new Date().getFullYear()} Yukta Tiwari. All rights reserved.
        </p>

        {/* Right */}
        <div className="flex space-x-4 mt-4 md:mt-0">
          <a href="#home" className="hover:text-white transition">
            Home
          </a>
          <a href="#about" className="hover:text-white transition">
            About
          </a>
          <a href="#contact" className="hover:text-white transition">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}

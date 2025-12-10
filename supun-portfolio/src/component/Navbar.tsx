function Navbar() {
  return (
    <nav className="absolute top-0 left-0 w-full p-5 mt-3 flex justify-center items-center z-10">
      <div className="bg-white/10 backdrop-blur-xl rounded-full px-8 py-3 space-x-10 border border-white/20 shadow-[0_8px_32px_0_rgba(255,255,255,0.1)] transition-all duration-300 hover:bg-white/15 hover:shadow-[0_8px_32px_0_rgba(255,255,255,0.2)]">
        <a 
          href="#about" 
          className="text-white transition-all duration-300 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] hover:scale-110 inline-block"
        >
          Home
        </a>
        <a 
          href="#projects" 
          className="text-white transition-all duration-300 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] hover:scale-110 inline-block"
        >
          Projects
        </a>
        <a 
          href="#projects" 
          className="text-white transition-all duration-300 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] hover:scale-110 inline-block"
        >
          About Me
        </a>
        <a
          href="#contact"
          className="text-white px-4 py-2 bg-blue-500/30 backdrop-blur-md rounded-full border border-white/30 shadow-[0_4px_16px_0_rgba(59,130,246,0.3)] transition-all duration-300 hover:bg-blue-500/40 hover:shadow-[0_4px_24px_0_rgba(59,130,246,0.6)] hover:drop-shadow-[0_0_12px_rgba(59,130,246,0.8)] hover:scale-105 inline-block"
        >
          Contact Me
        </a>
      </div>
    </nav>
  );
}

export default Navbar;

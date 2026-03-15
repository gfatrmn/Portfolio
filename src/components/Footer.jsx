const Footer = () => {
  return (
    <footer className="mt-32 border-t border-white/10 bg-white/5 backdrop-blur-xl">
      
      <div className="max-w-6xl mx-auto px-6 py-8 flex md:flex-row flex-col gap-6 md:gap-0 justify-between items-center text-white">

        {/* Logo */}
        <h1 className="text-2xl font-bold">
          My<span className="text-violet-500">Portfolio</span>
        </h1>

        {/* Menu */}
        <div className="flex gap-8 text-sm text-zinc-300">
          <a href="#" className="hover:text-violet-400 transition">Home</a>
          <a href="#tentang" className="hover:text-violet-400 transition">Tentang</a>
          <a href="#proyek" className="hover:text-violet-400 transition">Proyek</a>
        </div>

        {/* Social */}
        <div className="flex items-center gap-4 text-zinc-300">
          <a
            href="https://github.com/gfatrmn"
            className="hover:text-violet-400 hover:scale-110 transition"
          >
            <i className="ri-github-fill text-2xl"></i>
          </a>

          <a
            href="https://www.instagram.com/gfatrmn/"
            className="hover:text-violet-400 hover:scale-110 transition"
          >
            <i className="ri-instagram-fill text-2xl"></i>
          </a>

          <a
            href="https://wa.me/6287864536744"
            className="hover:text-violet-400 hover:scale-110 transition"
          >
            <i className="ri-whatsapp-fill text-2xl"></i>
          </a>

          {/* <a
            href="#"
            className="hover:text-violet-400 hover:scale-110 transition"
          >
            <i className="ri-linkedin-fill text-2xl"></i>
          </a> */}
        </div>

      </div>

      {/* Bottom */}
      <div className="text-center text-sm text-zinc-500 pb-6">
        © {new Date().getFullYear()} MyPortfolio. All Rights Reserved.
      </div>

    </footer>
  )
}

export default Footer
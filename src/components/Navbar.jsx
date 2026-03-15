import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeLink, setActiveLink] = useState("Home")

  const menuItems = ["Home", "Tentang", "Proyek", "Kontak"]

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // ✅ Tambahan agar menu aktif mengikuti scroll
  useEffect(() => {
    const sections = document.querySelectorAll("section")

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id
            const match = menuItems.find(
              (item) => item.toLowerCase() === id
            )
            if (match) setActiveLink(match)
          }
        })
      },
      {
        threshold: 0.3,
      }
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/40 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-[70px] flex items-center justify-between text-white">

        {/* Logo */}
        <h1 className="text-2xl font-bold tracking-wide">
          My<span className="text-violet-500">Portfolio</span>
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-10">
          {menuItems.map((item) => (
            <li key={item} className="relative group">
              <a
                href={`#${item.toLowerCase()}`}
                onClick={() => setActiveLink(item)}
                className={`font-medium transition ${
                  activeLink === item
                    ? "text-violet-400"
                    : "text-white hover:text-violet-300"
                }`}
              >
                {item}
              </a>

              <span
                className={`absolute left-0 -bottom-2 h-[2px] bg-violet-500 transition-all duration-300 ${
                  activeLink === item
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              />
            </li>
          ))}
        </ul>

        {/* Mobile Button */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? "max-h-60" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col items-center gap-6 py-6 bg-black/10 backdrop-blur-xl text-white">
          {menuItems.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                onClick={() => {
                  setActiveLink(item)
                  setMenuOpen(false)
                }}
                className={`text-lg ${
                  activeLink === item ? "text-violet-400" : ""
                }`}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
import { useEffect } from "react"
import DataImage from "./data"
import { listTools, listProyek, listEducation } from "./data"

function App() {
  useEffect(() => {
    window.scrollTo(0, 0)

    const reveal = () => {
      const reveals = document.querySelectorAll(
        ".reveal, .reveal-left, .reveal-right"
      )

      reveals.forEach((el) => {
        const windowHeight = window.innerHeight
        const elementTop = el.getBoundingClientRect().top
        const visible = 120

        if (elementTop < windowHeight - visible) {
          el.classList.add("active")
        }
      })
    }

    window.addEventListener("scroll", reveal)
    reveal()
  }, [])

  return (
    <>
      {/* HERO */}
      <section
        id="home"
        className="hero reveal grid md:grid-cols-2 text-white pt-32 items-center md:gap-8 gap-10 grid-cols-1 px-5"
      >
        <div className="reveal-left text-center md:text-left">
          <h1 className="text-4xl md:text-5xl/tight font-bold mb-6">
            Hi, Saya{" "}
            <span className="text-violet-500">
              Ghufrofi Fathurrahman
            </span>
          </h1>

          <p className="text-base/loose mb-8 opacity-50">
            Seorang Web Developer dan Mobile Developer yang berfokus pada
            pembuatan aplikasi modern, responsif, dan mudah digunakan.
            Memiliki minat yang besar dalam merancang dan mengembangkan solusi
            digital yang mampu memberikan pengalaman terbaik bagi pengguna.
          </p>

          <div className="flex justify-center md:justify-start items-center sm:gap-4 gap-2">
            <a
              href="#proyek"
              className="px-6 py-3 rounded-2xl
              bg-white/[0.05] backdrop-blur-md
              text-white font-semibold
              border border-white/10 border-violet-500
              hover:bg-white/[0.08]
              hover:shadow-[0_0_15px_rgba(139,92,246,0.6)]
              transition-all duration-300"
            >
              Likat Proyek
            </a>
          </div>
        </div>

        <div className="md:ml-auto reveal-right float flex justify-center w-full mt-6 md:mt-0">
          <div className="
            p-3
            rounded-3xl
            bg-white/5
            backdrop-blur-xl
            border border-white/10
            shadow-lg
            hover:shadow-violet-500/20
            transition-all duration-300
          ">
            <img
              src={DataImage.HeroImage}
              alt="Hero Image"
              className="
                w-full
                max-w-[280px] md:max-w-[350px]
                rounded-2xl
                hover:scale-105
                transition duration-300
                mx-auto
                object-cover
              "
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* TENTANG */}
      <section
        id="tentang"
        className="tentang mt-25 text-white grid md:grid-cols-2 gap-16 items-start px-5"
      >
        <div className="reveal-left">
          <h1 className="text-4xl font-bold mb-6">Tentang Saya</h1>

          <p className="text-zinc-400 leading-relaxed mb-8 text-justify md:text-left">
            Saya adalah mahasiswa D3 Manajemen Informatika di Politeknik Negeri
            Malang yang memiliki ketertarikan besar di bidang pengembangan
            aplikasi dan teknologi digital. Saya fokus mempelajari Web
            Development menggunakan teknologi seperti JavaScript, PHP, dan
            Laravel untuk membangun aplikasi web yang modern, responsif, dan
            mudah digunakan.
            <br />
            <br />
            Selain pengembangan web, saya juga mempelajari Mobile Development
            menggunakan Kotlin untuk membuat aplikasi Android yang efisien dan
            user-friendly. Saya juga memiliki minat pada Data Analysis, dimana
            saya belajar mengolah dan menganalisis data untuk mendapatkan
            insight yang bermanfaat.
          </p>
        </div>

        <div className="relative pl-10 reveal-right">
          <div className="absolute left-3 top-0 h-full w-[3px] bg-gradient-to-b from-blue-500 via-purple-500 to-transparent"></div>

          <div className="space-y-10">
            {listEducation.map((edu) => (
              <div
                key={edu.id}
                className="group relative rounded-xl p-[1px]
                bg-blue-900/10
                transition-all duration-300"
              >
                <div
                  className="relative rounded-xl p-6
                  bg-white/[0.03] backdrop-blur-2xl
                  border border-white/[0.08]
                  transition-all duration-300
                  group-hover:-translate-y-1
                  group-hover:shadow-[0_0_25px_rgba(59,130,246,0.35)]"
                >
                  <span
                    className="absolute -left-[37px] top-6 w-5 h-5 rounded-full
                    bg-zinc-800 border-4 border-zinc-900
                    transition-all duration-300
                    group-hover:bg-blue-500
                    group-hover:scale-125
                    group-hover:shadow-[0_0_12px_rgba(59,130,246,0.9)]"
                  ></span>

                  <div className="flex flex-col md:flex-row justify-between md:items-start gap-1 md:gap-0">
                    <h3 className="text-xl font-semibold text-white">
                      {edu.nama}
                    </h3>
                    {edu.tahun && (
                      <span className="text-sm text-zinc-400 group-hover:text-blue-400 transition">
                        {edu.tahun}
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-zinc-400 mt-1">
                    📍 {edu.lokasi}
                  </p>

                  <p className="text-zinc-300 mt-3 leading-relaxed">
                    {edu.ket}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <div className="tools py-10 mt-5 text-white reveal px-5">
        <h1 className="text-4xl font-bold mb-4 text-center md:text-left">
          Tech <span className="text-violet-500">Stack</span>
        </h1>

        <p className="xl:w-2/5 lg:w-2/4 md:w-2/3 sm:w-2/3 w-full text-base/loose opacity-60 text-center md:text-left mx-auto md:mx-0">
          Beberapa teknologi dan tools yang saya gunakan untuk membangun
          website dan aplikasi mobile modern.
        </p>

        <div className="tools-box mt-10 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
          {listTools.map((tool) => (
            <div
              key={tool.id}
              className="flex items-center gap-3 p-4 bg-zinc-800 border border-zinc-700 rounded-xl hover:border-violet-500 hover:-translate-y-1 transition-all duration-300 group"
            >
              <img
                src={tool.gambar}
                alt="tools"
                className="w-12 bg-zinc-900 p-2 rounded-md group-hover:scale-110 transition"
                loading="lazy"
              />
              <div>
                <h4 className="font-bold">{tool.nama}</h4>
                <p className="text-sm opacity-60">{tool.ket}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PROYEK */}
      <section id="proyek" className="proyek py-10 text-white reveal px-5">
        <h1 className="text-center text-4xl font-bold mb-2">
          Pro<span className="text-violet-500">yek</span>
        </h1>

        <p className="text-base/loose text-center opacity-60">
          Berikut beberapa proyek yang telah saya buat
        </p>

        <div className="proyek-box mt-16 grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8">
          {listProyek.map((proyek) => (
            <div
              key={proyek.id}
              className="group relative rounded-2xl p-[1px]
              bg-gradient-to-b from-white/10 to-transparent
              hover:from-violet-500/40 transition-all duration-200"
            >
              <div
                className="relative h-full rounded-2xl p-5
                bg-white/[0.04] backdrop-blur-xl
                border border-white/[0.08]
                transition-all duration-200
                group-hover:-translate-y-2
                group-hover:shadow-[0_0_35px_rgba(139,92,246,0.35)]"
              >
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={proyek.gambar}
                    alt={proyek.nama}
                    loading="lazy"
                    className="rounded-xl w-full h-48 object-cover
                    group-hover:scale-110 transition duration-200"
                  />
                </div>

                <div className="mt-5">
                  <h1 className="text-xl font-semibold mb-3 group-hover:text-violet-400 transition">
                    {proyek.nama}
                  </h1>
                  <p className="text-sm leading-relaxed opacity-70 mb-4">
                    {proyek.desk}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {proyek.tools.map((tool, index) => (
                      <span
                        key={index}
                        className="text-xs px-3 py-1 rounded-full
                        bg-white/5 border border-white/10
                        backdrop-blur-md
                        hover:border-violet-500
                        transition"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* KONTAK */}
      <section id="kontak" className="kontak py-10 text-white reveal">
        <h1 className="text-4xl mb-2 font-bold text-center">Kontak</h1>
        <p className="text-base/loose text-center mb-10 opacity-50">
          Mari terhubung dengan saya
        </p>

        <form
          className="bg-zinc-800 p-8 sm:p-10 w-full max-w-2xl mx-auto rounded-xl border border-zinc-700/50"
          autoComplete="off"
        >
          <div className="text-white flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="font-semibold text-zinc-300">Nama Lengkap</label>
              <input
                type="text"
                name="nama"
                placeholder="Masukkan Nama"
                className="bg-zinc-900/50 border border-zinc-600 p-3 rounded-lg focus:outline-none focus:border-violet-500 transition-colors"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-semibold text-zinc-300">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Masukkan Email"
                className="bg-zinc-900/50 border border-zinc-600 p-3 rounded-lg focus:outline-none focus:border-violet-500 transition-colors"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="pesan" className="font-semibold text-zinc-300">
                Pesan
              </label>
              <textarea
                name="pesan"
                id="pesan"
                rows="5"
                placeholder="Pesan..."
                className="bg-zinc-900/50 border border-zinc-600 p-3 rounded-lg focus:outline-none focus:border-violet-500 transition-colors resize-none"
                required
              ></textarea>
            </div>

            <div className="text-center mt-2">
              <button
                type="submit"
                className="bg-violet-600 text-white font-semibold py-3 px-6 rounded-lg w-full cursor-pointer hover:bg-violet-500 hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] transition-all duration-300"
              >
                Kirim Pesan
              </button>
            </div>
          </div>
        </form>
      </section>
    </>
  )
}

export default App
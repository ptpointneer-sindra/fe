import { Github, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react"
// Asumsi Anda menggunakan shadcn/ui
import { Separator } from "../ui/separator"
// Asumsi Anda menggunakan react-router-dom
import { Link } from "react-router"

const FooterSection = () => {
    return (
        <footer className="flex justify-center items-center w-full bg-[#013763]">
            {/* MODIFIKASI: 
              - Menambahkan padding horizontal (px-4) untuk mobile.
              - Mengubah padding vertikal (py) menjadi responsif (py-8 di mobile, py-16 di desktop).
              - Menambah gap-8 untuk spasi vertikal di mobile.
            */}
            <div className="flex flex-col max-w-6xl w-full py-8 lg:py-16 px-4 sm:px-6 lg:px-8 gap-8">

                {/* MODIFIKASI:
                  - flex-col (default/mobile) agar item tertumpuk.
                  - lg:flex-row untuk layout horizontal di desktop.
                  - gap-12 di mobile untuk spasi antar blok, lg:gap-8 di desktop.
                */}
                <div className="flex flex-col lg:flex-row w-full gap-12 lg:gap-8">

                    {/* MODIFIKASI:
                      - items-center (mobile) agar logo di tengah.
                      - lg:items-start (desktop) agar logo rata kiri.
                    */}
                    <div className="flex flex-col items-center lg:items-start">
                        {/* MODIFIKASI: Ukuran logo & font responsif */}
                        <img className="w-32 lg:w-48" src="/logoshadow.png" alt="Sindra Logo Shadow" />
                        <h1 className="text-white font-[Arimo] font-bold tracking-widest text-2xl lg:text-3xl">SINDRA</h1>
                    </div>

                    {/* Blok ini (flex-1) sudah cukup fleksibel */}
                    <div className="flex-1 space-y-4 text-white text-sm font-[Instrument_Sans]">
                        {/* MODIFIKASI: Mengurangi gap ikon (gap-4) & menambah flex-shrink-0 */}
                        <div className="flex items-start gap-4">
                            <Phone className="w-5 h-5 flex-shrink-0 mt-1" />
                            <span>+62 31 1234567</span>
                        </div>

                        <div className="flex items-start gap-4">
                            <Mail className="w-5 h-5 flex-shrink-0 mt-1" />
                            <span>ptpointneer@gmail.com</span>
                        </div>

                        <div className="flex items-start gap-4">
                            <MapPin className="w-5 h-5 flex-shrink-0 mt-1" />
                            <span>
                                Jl. Ketintang Wiyata, Ketintang, Gayungan,
                                <br />
                                Surabaya, East Java 60231, Indonesia
                            </span>
                        </div>
                    </div>

                    {/* MODIFIKASI:
                      - grid-cols-1 (mobile) agar link tertumpuk.
                      - sm:grid-cols-2 (tablet ke atas) menjadi 2 kolom.
                      - gap-8 untuk spasi.
                    */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12 text-white text-base font-[Instrument_Sans]">
                        {/* Support */}
                        <div>
                            <h3 className="font-semibold mb-4">Support</h3>
                            <ul className="space-y-3">
                                <li className="hover:text-gray-200 cursor-pointer"><Link to={"/faq"}>FAQ</Link></li>
                                <li className="hover:text-gray-200 cursor-pointer"><Link to={"/privacy-policy"}>Privacy Policy</Link></li>
                                <li className="hover:text-gray-200 cursor-pointer"><Link to={"/our-story"}>About Us</Link></li>
                                <li className="hover:text-gray-200 cursor-pointer"><Link to={"#"}>Rate Us</Link></li>
                            </ul>
                        </div>

                        {/* Follow */}
                        <div>
                            <h3 className="font-semibold mb-4">Follow</h3>
                            {/* MODIFIKASI: flex-row agar ikon sosial horizontal */}
                            <div className="flex flex-row gap-3">
                                <a
                                    href="#"
                                    className="w-10 h-10 bg-[#00A4E4] rounded-xl flex items-center justify-center hover:bg-opacity-80"
                                >
                                    <MessageCircle className="w-5 h-5 text-white" />
                                </a>
                                <a
                                    href="#"
                                    className="w-10 h-10 bg-[#00A4E4] rounded-xl flex items-center justify-center hover:bg-opacity-80"
                                >
                                    <Instagram className="w-5 h-5 text-white" />
                                </a>
                                <a
                                    href="#"
                                    className="w-10 h-10 bg-[#00A4E4] rounded-xl flex items-center justify-center hover:bg-opacity-80"
                                >
                                    <Github className="w-5 h-5 text-white" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* MODIFIKASI: Menambahkan warna agar Separator terlihat di bg gelap */}
                <Separator className="bg-white/20" />
                <p className="font-[Inter] text-white text-center mt-4 text-sm">© 2025 PT POINTNEER. All rights reserved.</p>
            </div>
        </footer>
    )
}

export default FooterSection
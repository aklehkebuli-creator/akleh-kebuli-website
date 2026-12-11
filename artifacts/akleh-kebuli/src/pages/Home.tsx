import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, Instagram, MapPin, Clock, Phone, Mail } from "lucide-react";
import { SiGojek, SiGrab, SiShopee } from "react-icons/si";

import logoImg from "../assets/images/logo.jpg";
import menuImg from "../assets/images/menu-2026.png";
import heroBg from "../assets/images/akleh-branded.jpg";
import menuAyam from "../assets/images/ayam-plate.jpg";
import menuKambing from "../assets/images/kambing-loyang-2.jpg";
import aboutImg from "../assets/images/ayam-box.jpg";
import gallery1 from "../assets/images/akleh-branded.jpg";
import gallery2 from "../assets/images/ayam-loyang.jpg";
import gallery3 from "../assets/images/kambing-loyang-1.jpg";
import gallery4 from "../assets/images/kambing-loyang-2.jpg";
import ig1 from "../assets/images/ayam-plate.jpg";
import ig2 from "../assets/images/ayam-box.jpg";
import aklehVideo from "../assets/images/akleh-video.mp4";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bg-background text-foreground min-h-screen font-sans selection:bg-primary selection:text-primary-foreground">
      {/* Sticky Navbar */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? "bg-white/95 backdrop-blur-md border-b border-border shadow-sm py-3" : "bg-black/20 backdrop-blur-sm py-5"
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="cursor-pointer flex items-center gap-3" onClick={() => scrollTo("hero")}>
            <img src={logoImg} alt="Akleh Kebuli Logo" className="h-12 w-12 object-contain rounded-full" />
            <span className={`text-xl font-serif font-bold tracking-wider ${isScrolled ? "text-primary" : "text-white"}`}>
              Akleh Kebuli
            </span>
          </div>
          
          <div className="hidden md:flex space-x-8 items-center">
            {["menu", "about", "gallery", "contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item)}
                className={`text-sm uppercase tracking-widest transition-colors hover:text-primary ${isScrolled ? "text-foreground/70" : "text-white/90"}`}
              >
                {item}
              </button>
            ))}
          </div>

          <button
            className={`md:hidden ${isScrolled ? "text-primary" : "text-white"}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-border p-6 flex flex-col space-y-6 text-center shadow-md">
            {["menu", "about", "gallery", "contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item)}
                className="text-lg uppercase tracking-widest text-foreground/70 hover:text-primary"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={heroBg} alt="Atmospheric Kebuli" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 drop-shadow-lg"
          >
            Akleh Kebuli
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-lg md:text-2xl font-light tracking-wide text-white/90 mb-10 drop-shadow"
          >
            Nasi Kebuli Otentik, Cita Rasa Timur Tengah
          </motion.p>
          <motion.button 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            onClick={() => scrollTo("menu")}
            className="border-2 border-white text-white px-8 py-4 uppercase tracking-widest hover:bg-primary hover:border-primary transition-all duration-300"
          >
            Lihat Menu
          </motion.button>
        </div>
      </section>

      {/* Decorative Divider */}
      <div className="w-full flex justify-center py-16 text-primary/40">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 15 10 24 10 17 15 20 23 12 18 4 23 7 15 0 10 9 10 12 2"></polygon>
        </svg>
      </div>

      {/* Menu Section */}
      <section id="menu" className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">Menu & Harga</h2>
            <p className="text-foreground/60 max-w-2xl mx-auto font-light">Disiapkan dengan rempah pilihan, dimasak perlahan untuk kesempurnaan rasa.</p>
          </motion.div>

          {/* Hero food photo */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="grid md:grid-cols-2 gap-8 mb-16"
          >
            <div className="overflow-hidden rounded-xl aspect-[4/3] border border-border">
              <img src={menuAyam} alt="Kebuli Ayam" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="overflow-hidden rounded-xl aspect-[4/3] border border-border">
              <img src={menuKambing} alt="Kebuli Kambing" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
          </motion.div>

          {/* PAKET */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="space-y-12"
          >
            {[
              {
                category: "Paket",
                color: "text-primary",
                items: [
                  { name: "Paket Nasi Kebuli Ayam Oven", price: "33.000" },
                  { name: "Paket Nasi Kebuli Kambing", price: "78.000" },
                  { name: "Paket Nasi Kebuli Ayam Goreng Jawa", price: "28.000" },
                  { name: "Sambosa Keju / Coklat Keju (3 pcs)", price: "18.000" },
                  { name: "Akleh Junior (Akleh Hemat)", price: "20.000" },
                  { name: "Ayam Kebuli Oven (Potong)", price: "22.000" },
                  { name: "Nasi Kebuli (Polos)", price: "16.000" },
                  { name: "Extra Sambal 15ml", price: "3.000" },
                  { name: "Extra Sambal 50ml", price: "15.000" },
                ]
              },
              {
                category: "Loyang Ayam Oven",
                color: "text-primary",
                items: [
                  { name: "Loyang Ayam (3 Porsi)", price: "110.000" },
                  { name: "Loyang Ayam (4 Porsi)", price: "150.000" },
                  { name: "Loyang Ayam (5 Porsi)", price: "180.000" },
                  { name: "Loyang Ayam (6 Porsi)", price: "220.000" },
                  { name: "Loyang Ayam (7 Porsi)", price: "255.000" },
                  { name: "Loyang Ayam (8 Porsi)", price: "290.000" },
                ]
              },
              {
                category: "Loyang Kambing",
                color: "text-primary",
                items: [
                  { name: "Loyang Kambing (3 Porsi)", price: "235.000" },
                  { name: "Loyang Kambing (4 Porsi)", price: "310.000" },
                  { name: "Loyang Kambing (5 Porsi)", price: "385.000" },
                  { name: "Loyang Kambing (6 Porsi)", price: "460.000" },
                  { name: "Loyang Kambing (7 Porsi)", price: "535.000" },
                  { name: "Loyang Kambing (8 Porsi)", price: "610.000" },
                ]
              },
              {
                category: "Loyang Mix",
                color: "text-primary",
                items: [
                  { name: "Loyang (3 Porsi) 2A & 1K", price: "165.000" },
                  { name: "Loyang (3 Porsi) 1A & 2K", price: "199.000" },
                  { name: "Loyang (4 Porsi) 2A & 2K", price: "240.000" },
                  { name: "Loyang (5 Porsi) 3A & 2K", price: "280.000" },
                  { name: "Loyang (5 Porsi) 2A & 3K", price: "315.000" },
                  { name: "Loyang (6 Porsi) 4A & 2K", price: "325.000" },
                  { name: "Loyang (6 Porsi) 3A & 3K", price: "355.000" },
                  { name: "Loyang (8 Porsi) 4A & 4K", price: "470.000" },
                ]
              },
            ].map((section, si) => (
              <motion.div key={si} variants={fadeInUp} className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
                <div className="bg-primary px-6 py-4">
                  <h3 className="text-xl font-serif font-bold text-white tracking-wide uppercase">{section.category}</h3>
                </div>
                <div className="divide-y divide-border">
                  {section.items.map((item, ii) => (
                    <div key={ii} className="flex justify-between items-center px-6 py-3.5 hover:bg-secondary/30 transition-colors">
                      <span className="text-foreground/80 font-light text-sm md:text-base">{item.name}</span>
                      <span className="font-semibold text-primary ml-4 shrink-0">Rp {item.price}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Menu image download */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="mt-12 text-center"
          >
            <a
              href={menuImg}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-primary text-primary px-8 py-3 uppercase tracking-widest text-sm hover:bg-primary hover:text-white transition-all duration-300"
            >
              Lihat Menu Lengkap
            </a>
          </motion.div>
        </div>
      </section>

      <div className="w-full flex justify-center py-8 text-primary/30">
        <div className="w-24 h-[1px] bg-border"></div>
      </div>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className="order-2 md:order-1"
            >
              <h2 className="text-4xl md:text-5xl font-serif text-primary mb-8">Sebuah Tradisi</h2>
              <div className="space-y-6 text-foreground/80 font-light leading-relaxed">
                <p>
                  Perjalanan Nasi Kebuli adalah cerita tentang rute perdagangan rempah kuno yang menghubungkan Jazirah Arab dengan Nusantara. Dibawa oleh para pedagang dan ulama, hidangan ini berevolusi, memadukan teknik memasak Timur Tengah dengan kekayaan bumi Indonesia.
                </p>
                <p>
                  Di Akleh Kebuli, kami menjaga kesakralan tradisi ini. Setiap piring adalah hasil dari proses panjang yang tidak bisa diburu-buru. Dari pemilihan beras basmati premium hingga racikan rempah rahasia yang diwariskan turun-temurun.
                </p>
                <p className="italic text-primary/90">
                  Bukan sekadar makanan, ini adalah pengalaman.
                </p>
              </div>
            </motion.div>
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                hidden: { opacity: 0, scale: 0.95 },
                visible: { opacity: 1, scale: 1, transition: { duration: 0.8 } }
              }}
              className="order-1 md:order-2 relative"
            >
              <div className="absolute -inset-4 border border-primary/30 z-0 hidden md:block"></div>
              <img src={aboutImg} alt="Spices and traditions" className="w-full h-auto object-cover relative z-10 shadow-2xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-20 px-6 bg-foreground/5">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-10"
          >
            <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">Lihat Prosesnya</h2>
            <p className="text-foreground/60 font-light">Dari dapur kami langsung ke meja Anda.</p>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="rounded-2xl overflow-hidden shadow-xl border-4 border-primary/20 aspect-video"
          >
            <video
              src={aklehVideo}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">Galeri</h2>
            <p className="text-foreground/60 font-light">Setiap sajian, sebuah karya.</p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-3 gap-4"
          >
            {[
              { img: gallery1, label: "Akleh Kebuli", span: "md:col-span-2 row-span-2" },
              { img: gallery2, label: "Loyang Ayam Oven", span: "" },
              { img: gallery3, label: "Loyang Kambing", span: "" },
              { img: gallery4, label: "Kambing Spesial", span: "" },
              { img: ig1, label: "Kebuli Ayam Oven", span: "" },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className={`overflow-hidden relative group rounded-xl aspect-square ${item.span}`}
              >
                <img
                  src={item.img}
                  alt={item.label}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-white font-serif text-sm tracking-wide">{item.label}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Order Online Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">Pesan Sekarang</h2>
            <p className="text-foreground/60 font-light">Tersedia di platform pengiriman favorit Anda.</p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6"
          >
            {/* GoFood */}
            <motion.a
              variants={fadeInUp}
              href="https://gofood.link/a/BHqPFcA"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-gofood"
              className="flex flex-col items-center gap-4 bg-white border border-border rounded-2xl p-8 shadow-sm hover:shadow-md hover:border-[#EF233C] transition-all duration-300 group"
            >
              <div className="w-20 h-20 rounded-full flex items-center justify-center bg-[#EF233C] shadow-md">
                <SiGojek size={40} color="white" />
              </div>
              <div className="text-center">
                <p className="font-semibold text-foreground text-lg">GoFood</p>
                <p className="text-sm text-muted-foreground mt-1">Pesan via GoFood</p>
              </div>
              <span className="mt-auto text-xs uppercase tracking-widest text-[#EF233C] font-medium border border-[#EF233C] px-4 py-1.5 rounded-full group-hover:bg-[#EF233C] group-hover:text-white transition-colors">
                Pesan
              </span>
            </motion.a>

            {/* GrabFood */}
            <motion.a
              variants={fadeInUp}
              href="https://r.grab.com/g/6-20260523_091217_c6d2a1b3a30c4b3c9e2dbe79d80ee6a6_MEXMPS-6-C2AEGEVWVKJDJN"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-grabfood"
              className="flex flex-col items-center gap-4 bg-white border border-border rounded-2xl p-8 shadow-sm hover:shadow-md hover:border-[#00B14F] transition-all duration-300 group"
            >
              <div className="w-20 h-20 rounded-full flex items-center justify-center bg-[#00B14F] shadow-md">
                <SiGrab size={40} color="white" />
              </div>
              <div className="text-center">
                <p className="font-semibold text-foreground text-lg">GrabFood</p>
                <p className="text-sm text-muted-foreground mt-1">Pesan via GrabFood</p>
              </div>
              <span className="mt-auto text-xs uppercase tracking-widest text-[#00B14F] font-medium border border-[#00B14F] px-4 py-1.5 rounded-full group-hover:bg-[#00B14F] group-hover:text-white transition-colors">
                Pesan
              </span>
            </motion.a>

            {/* ShopeeFood */}
            <motion.a
              variants={fadeInUp}
              href="https://shopee.co.id/universal-link/now-food/shop/1144982?deep_and_deferred=1&shareChannel=copy_info"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-shopeefood"
              className="flex flex-col items-center gap-4 bg-white border border-border rounded-2xl p-8 shadow-sm hover:shadow-md hover:border-[#EE4D2D] transition-all duration-300 group"
            >
              <div className="w-20 h-20 rounded-full flex items-center justify-center bg-[#EE4D2D] shadow-md">
                <SiShopee size={40} color="white" />
              </div>
              <div className="text-center">
                <p className="font-semibold text-foreground text-lg">ShopeeFood</p>
                <p className="text-sm text-muted-foreground mt-1">Pesan via ShopeeFood</p>
              </div>
              <span className="mt-auto text-xs uppercase tracking-widest text-[#EE4D2D] font-medium border border-[#EE4D2D] px-4 py-1.5 rounded-full group-hover:bg-[#EE4D2D] group-hover:text-white transition-colors">
                Pesan
              </span>
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 bg-primary">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">Kata Pelanggan</h2>
            <p className="text-white/70 font-light">Pengalaman nyata dari pelanggan setia kami.</p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                name: "Rina Marlina",
                rating: 5,
                text: "Nasi Kebuli Ayamnya enak banget! Rempahnya terasa autentik, nasinya pulen dan wangi. Cocok banget buat makan siang keluarga. Pasti balik lagi!",
                location: "Jakarta Pusat"
              },
              {
                name: "Budi Santoso",
                rating: 5,
                text: "Kebuli Kambingnya juara! Dagingnya empuk dan tidak prengus sama sekali. Nasinya harum sekali, bikin nagih. Pelayanannya juga ramah dan cepat.",
                location: "Cempaka Putih"
              },
              {
                name: "Siti Rahayu",
                rating: 5,
                text: "Sudah langganan di sini hampir setahun. Kualitasnya konsisten dan rasanya selalu enak. Rekomendasi banget buat yang suka masakan Timur Tengah!",
                location: "Rawasari"
              }
            ].map((review, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="bg-white rounded-2xl p-8 shadow-lg flex flex-col gap-4"
              >
                <div className="flex gap-1">
                  {Array.from({ length: review.rating }).map((_, s) => (
                    <svg key={s} width="18" height="18" viewBox="0 0 24 24" fill="#E31E24" className="shrink-0">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>
                <p className="text-foreground/80 font-light leading-relaxed italic">"{review.text}"</p>
                <div className="mt-auto pt-4 border-t border-border">
                  <p className="font-semibold text-foreground">{review.name}</p>
                  <p className="text-sm text-muted-foreground">{review.location}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Instagram Section */}
      <section className="py-20 px-6 bg-muted/20 border-y border-border">
        <div className="container mx-auto max-w-6xl text-center">
          <div className="mb-12 flex flex-col items-center">
            <Instagram className="text-primary w-10 h-10 mb-4" />
            <h2 className="text-3xl font-serif text-primary mb-2">@aklehkebuli</h2>
            <p className="text-foreground/60 mb-6">12.5k Followers</p>
            <a href="https://instagram.com/aklehkebuli" target="_blank" rel="noopener noreferrer" className="border border-primary text-primary px-6 py-2 uppercase text-sm tracking-wider hover:bg-primary hover:text-background transition-colors">
              Follow Us
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[ig1, ig2, gallery1, gallery2].map((img, i) => (
              <div key={i} className="aspect-square overflow-hidden relative group">
                <img src={img} alt="Instagram post" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Instagram className="text-primary w-8 h-8" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Map Section */}
      <section id="contact" className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-16">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
            >
              <h2 className="text-4xl font-serif text-primary mb-8">Kunjungi Kami</h2>
              
              <div className="space-y-8 text-foreground/80 font-light">
                <div className="flex items-start space-x-4">
                  <MapPin className="text-primary mt-1 shrink-0" />
                  <div>
                    <h4 className="text-primary font-medium mb-1">Alamat</h4>
                    <p>Jl. Rawasari Timur No. 6 RT 17 RW 002<br/>Cempaka Putih Timur, Jakarta Pusat<br/>Indonesia</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Clock className="text-primary mt-1 shrink-0" />
                  <div>
                    <h4 className="text-primary font-medium mb-1">Jam Operasional</h4>
                    <p>Senin – Minggu<br/>09:00 – 20:00</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Phone className="text-primary mt-1 shrink-0" />
                  <div>
                    <h4 className="text-primary font-medium mb-1">WhatsApp</h4>
                    <p>0851 5757 1908</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Mail className="text-primary mt-1 shrink-0" />
                  <div>
                    <h4 className="text-primary font-medium mb-1">Email</h4>
                    <p>aklehkebuli@gmail.com</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className="h-full min-h-[400px] border border-primary p-2 relative"
            >
              <iframe 
                src="https://maps.google.com/maps?q=Jl+Rawasari+Timur+No+6+Cempaka+Putih+Timur+Jakarta+Pusat+Indonesia&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Akleh Kebuli Map"
              ></iframe>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-12 px-6 text-center">
        <div className="container mx-auto">
          <div className="text-3xl font-serif text-primary mb-6">Akleh Kebuli</div>
          <div className="flex justify-center space-x-6 mb-8">
            <a href="#" className="text-foreground/50 hover:text-primary transition-colors"><Instagram /></a>
            <a href="#" className="text-foreground/50 hover:text-primary transition-colors">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
          </div>
          <p className="text-foreground/50 font-light text-sm">
            &copy; {new Date().getFullYear()} Akleh Kebuli. Jl. Rawasari Timur No. 6, Cempaka Putih Timur, Jakarta Pusat.
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/6285157571908" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white py-3 px-6 rounded-full shadow-xl hover:bg-[#128C7E] transition-colors flex items-center space-x-2 font-medium"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
        <span>Pesan via WhatsApp</span>
      </a>
    </div>
  );
}

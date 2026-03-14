/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { MessageCircle, MapPin, Clock, Phone, Instagram, Facebook, ArrowRight, Mail } from "lucide-react";

export default function App() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.5 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.4, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const revealVariants = {
    hidden: { y: "100%" },
    visible: {
      y: 0,
      transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] selection:bg-spa-gold selection:text-white overflow-x-hidden">
      <div className="grain pointer-events-none fixed inset-0 z-[9999] opacity-[0.03]" />
      
      {/* Navigation */}
      <nav className="fixed top-0 z-[100] flex w-full items-center justify-between px-8 py-10 md:px-16">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold tracking-tighter mix-blend-difference text-white"
        >
          RELEASE<span className="text-spa-gold">.</span>
        </motion.div>
        
        <div className="hidden items-center space-x-20 text-[9px] font-bold tracking-[0.5em] uppercase md:flex mix-blend-difference text-white">
          {["Sanctuary", "Rituals", "Gallery", "Concierge"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-spa-gold transition-all duration-500 relative group">
              {item}
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-spa-gold transition-all duration-500 group-hover:w-full" />
            </a>
          ))}
        </div>

        <motion.a 
          href="https://wa.me/26658767669"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="group relative overflow-hidden rounded-full border border-white/10 bg-white/5 px-10 py-4 text-[9px] font-bold tracking-[0.3em] uppercase backdrop-blur-2xl transition-all hover:border-spa-gold cursor-pointer"
        >
          <span className="relative z-10 mix-blend-difference text-white group-hover:text-spa-black">Book Ritual</span>
          <div className="absolute inset-0 z-0 translate-y-full bg-spa-gold transition-transform duration-700 ease-[0.16, 1, 0.3, 1] group-hover:translate-y-0" />
        </motion.a>
      </nav>

      {/* Hero Section - Editorial Split */}
      <section className="relative flex h-screen w-full items-center overflow-hidden bg-spa-black">
        <div className="absolute inset-0 grid lg:grid-cols-12">
          <div className="hidden lg:block lg:col-span-1 border-r border-white/5" />
          <div className="lg:col-span-11 relative overflow-hidden">
            <motion.div 
              initial={{ scale: 1.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.5 }}
              transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <img
                src="/images/633912342_122187109262429272_903293622151458019_n.jpg"
                alt="Luxury massage setup"
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-r from-spa-black via-transparent to-transparent" />
          </div>
        </div>
        
        <div className="relative z-10 container mx-auto px-8 md:px-16">
          <div className="max-w-6xl">
            <div className="text-reveal mb-8">
              <motion.span 
                variants={revealVariants}
                initial="hidden"
                animate="visible"
                className="block text-[11px] font-bold tracking-[1em] uppercase text-spa-gold"
              >
                Lesotho Highlands Sanctuary
              </motion.span>
            </div>
            
            <h1 className="relative">
              <div className="text-reveal">
                <motion.span 
                  variants={revealVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: 0.3 }}
                  className="block text-[18vw] font-bold leading-[0.85] tracking-tighter text-white lg:text-[14vw]"
                >
                  TOUCH OF
                </motion.span>
              </div>
              <div className="text-reveal -mt-4 lg:-mt-8">
                <motion.span 
                  variants={revealVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: 0.5 }}
                  className="block text-[22vw] font-bold italic font-serif leading-[0.85] tracking-tighter text-spa-gold lg:text-[16vw]"
                >
                  RELEASE
                </motion.span>
              </div>
            </h1>
            
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.5, delay: 1.5 }}
              className="mt-16 flex flex-col md:flex-row items-start md:items-center gap-16"
            >
              <p className="max-w-md text-lg font-light leading-relaxed text-white/50 md:text-xl">
                A high-resolution wellness journey carved into the Lesotho mountains. Luxury massage, reimagined in the wild.
              </p>
              
              <div className="flex items-center gap-8">
                <div className="h-[1px] w-24 bg-spa-gold" />
                <span className="text-[9px] font-bold tracking-[0.5em] uppercase text-spa-gold">Scroll to Explore</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Vertical Rail */}
        <div className="absolute right-16 bottom-16 hidden xl:block">
          <div className="flex flex-col items-end gap-12 text-[9px] font-bold tracking-[0.6em] uppercase text-white/20 vertical-text">
            <span>29.3151° S, 27.4869° E</span>
            <div className="h-32 w-[1px] bg-white/10" />
            <span>Est. 2024</span>
          </div>
        </div>
      </section>

      {/* The Signature Section */}
      <section id="sanctuary" className="py-40 md:py-64 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-noise opacity-[0.02] pointer-events-none" />
        
        <div className="container mx-auto px-8 md:px-16">
          <div className="grid gap-32 lg:grid-cols-2 lg:items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={containerVariants}
              className="space-y-16"
            >
              <motion.div variants={itemVariants}>
                <div className="flex items-center gap-6 mb-8">
                  <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-spa-gold">01 — The Ethos</span>
                  <div className="h-[1px] flex-1 bg-spa-black/5" />
                </div>
                <h2 className="text-7xl font-bold leading-[0.9] tracking-tighter md:text-9xl">
                  Carved by <br />
                  <span className="text-stroke italic font-serif text-spa-black">Nature</span>
                </h2>
              </motion.div>
              
              <motion.p variants={itemVariants} className="text-2xl font-light leading-relaxed text-spa-black/70 max-w-xl">
                We don't just provide a service; we curate an atmosphere. Our therapists work in harmony with the river's cadence, using the raw elements of the Lesotho mountains to anchor your release.
              </motion.p>

              <motion.div variants={itemVariants} className="grid grid-cols-2 gap-16 pt-8">
                <div className="space-y-6">
                  <div className="text-4xl font-bold tracking-tighter">100%</div>
                  <div className="text-[9px] font-bold tracking-[0.4em] uppercase text-spa-gold">Wild Sanctuary</div>
                  <p className="text-sm text-spa-black/40 leading-relaxed italic">Treatments performed in the heart of the river sanctuary.</p>
                </div>
                <div className="space-y-6">
                  <div className="text-4xl font-bold tracking-tighter">Bespoke</div>
                  <div className="text-[9px] font-bold tracking-[0.4em] uppercase text-spa-gold">Curated Journey</div>
                  <p className="text-sm text-spa-black/40 leading-relaxed italic">Every journey is tailored to your body's unique rhythm.</p>
                </div>
              </motion.div>
            </motion.div>

            <div className="relative">
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 aspect-[3/4] overflow-hidden rounded-3xl shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)]"
              >
                <img
                  src="/images/646386965_122188796420429272_1697193145523189365_n.jpg"
                  alt="River massage"
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.5 }}
                className="absolute -bottom-20 -left-20 z-20 hidden w-80 lg:block"
              >
                <div className="aspect-square overflow-hidden rounded-3xl border-[20px] border-white shadow-2xl">
                  <img
                    src="/images/616109107_122184502832429272_8707057941632167289_n.jpg"
                    alt="Detail"
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </motion.div>

              <div className="absolute -top-10 -right-10 text-[12vw] font-bold text-spa-black/5 select-none pointer-events-none">
                01
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rituals - The Collection */}
      <section id="rituals" className="bg-spa-black py-40 text-white md:py-72">
        <div className="container mx-auto px-8 md:px-16">
          <div className="mb-40 flex flex-col items-start justify-between gap-16 lg:flex-row lg:items-end">
            <div className="max-w-4xl space-y-10">
              <div className="flex items-center gap-6">
                <div className="h-[1px] w-16 bg-spa-gold" />
                <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-spa-gold">02 — The Rituals</span>
              </div>
              <h2 className="text-8xl font-bold leading-[0.85] tracking-tighter md:text-[10vw]">
                The <br />
                <span className="italic font-serif text-spa-gold">Collection</span>
              </h2>
            </div>
            <p className="max-w-md text-xl font-light leading-relaxed text-white/30 italic">
              A selection of treatments designed to bridge the gap between luxury and the wild.
            </p>
          </div>

          <div className="grid gap-20 lg:grid-cols-3">
            {[
              {
                id: "01",
                title: "River Flow",
                img: "/images/616109107_122184502832429272_8707057941632167289_n.jpg",
                desc: "Deep tissue work synchronized with the river's pulse.",
                duration: "90 MIN"
              },
              {
                id: "02",
                title: "Basalt Ritual",
                img: "/images/642185744_122187974096429272_2839047367631036802_n.jpg",
                desc: "Mountain-heated stones for profound muscle release.",
                duration: "120 MIN"
              },
              {
                id: "03",
                title: "Zenith Stones",
                img: "/images/626194810_122186129408429272_8710849685127360293_n.jpg",
                desc: "Guided mindfulness on the ancient rocks.",
                duration: "60 MIN"
              }
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: i * 0.2 }}
                className="group relative flex flex-col gap-10"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
                  <img
                    src={service.img}
                    alt={service.title}
                    className="h-full w-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-spa-black/40 opacity-0 transition-opacity duration-700 group-hover:opacity-100 flex items-center justify-center">
                    <a 
                      href="https://wa.me/26658767669"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white px-10 py-4 text-[9px] font-bold tracking-[0.3em] uppercase text-spa-black transform translate-y-4 opacity-0 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100"
                    >
                      Inquire Now
                    </a>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-white/10 pb-6">
                    <span className="text-[9px] font-bold tracking-[0.4em] text-spa-gold uppercase">{service.id} — {service.duration}</span>
                  </div>
                  <h3 className="text-5xl font-bold tracking-tighter group-hover:text-spa-gold transition-colors duration-500">{service.title}</h3>
                  <p className="text-lg font-light leading-relaxed text-white/30">
                    {service.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Luxury Section */}
      <section className="py-40 md:py-72 bg-[#fafafa]">
        <div className="container mx-auto px-8 md:px-16">
          <div className="grid gap-32 lg:grid-cols-2 lg:items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5 }}
              className="relative order-2 lg:order-1"
            >
              <div className="aspect-[16/10] overflow-hidden rounded-3xl shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)]">
                <img
                  src="/images/635009376_122187109178429272_1608796341455283669_n.jpg"
                  alt="Professional setup"
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-16 -right-16 bg-spa-black rounded-3xl p-16 hidden md:block text-white shadow-2xl">
                <div className="space-y-4">
                  <div className="text-6xl font-bold text-spa-gold tracking-tighter">100%</div>
                  <div className="text-[9px] font-bold tracking-[0.5em] uppercase opacity-50">Professional Mobile Unit</div>
                </div>
              </div>
            </motion.div>

            <div className="space-y-20 order-1 lg:order-2">
              <div className="space-y-10">
                <div className="flex items-center gap-6">
                  <div className="h-[1px] w-16 bg-spa-gold" />
                  <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-spa-gold">03 — Infrastructure</span>
                </div>
                <h2 className="text-7xl font-bold leading-[0.85] tracking-tighter md:text-9xl">
                  Mobile <br />
                  <span className="text-stroke italic font-serif text-spa-black">Perfection</span>
                </h2>
                <p className="text-2xl font-light leading-relaxed text-spa-black/60">
                  Our mobile operation is a feat of engineering and luxury. We bring a fully managed, safe, and professional oasis to the most remote corners of the highlands.
                </p>
              </div>

              <div className="grid gap-10">
                {[
                  { title: "Branded Setup", desc: "Custom-built mobile sanctuary equipment." },
                  { title: "Safety First", desc: "Strict medical-grade hygiene protocols." },
                  { title: "Eco-Conscious", desc: "Zero-footprint mountain operation." }
                ].map((item, i) => (
                  <div key={i} className="group flex items-start gap-10 border-b border-spa-black/5 pb-10">
                    <span className="text-[11px] font-bold text-spa-gold mt-1">0{i+1}</span>
                    <div className="space-y-3">
                      <h4 className="text-xl font-bold uppercase tracking-widest group-hover:text-spa-gold transition-colors duration-500">{item.title}</h4>
                      <p className="text-base text-spa-black/40 italic">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery - Bento Grid */}
      <section id="gallery" className="bg-spa-black py-40 md:py-72 text-white">
        <div className="container mx-auto px-8 md:px-16">
          <div className="mb-40 text-center space-y-10">
            <span className="text-[10px] font-bold tracking-[0.6em] uppercase text-spa-gold">04 — The Gallery</span>
            <h2 className="text-8xl font-bold tracking-tighter md:text-[12vw]">Shared Joy</h2>
          </div>

          <div className="grid gap-10 lg:grid-cols-12 lg:grid-rows-2">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-8 lg:row-span-2 group relative aspect-video lg:aspect-auto overflow-hidden rounded-3xl"
            >
              <img
                src="/images/651392342_122189701124429272_676348056137930517_n.jpg"
                alt="Champagne celebration"
                className="h-full w-full object-cover transition-transform duration-[3s] group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-spa-black/60 opacity-0 transition-opacity duration-1000 group-hover:opacity-100 flex flex-col items-center justify-center text-center p-16">
                <h3 className="text-5xl font-bold text-white mb-10 tracking-tighter">Group Celebrations</h3>
                <a 
                  href="https://wa.me/26658767669"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-spa-gold px-16 py-6 text-[10px] font-bold tracking-[0.4em] uppercase text-white hover:bg-white hover:text-spa-black transition-all duration-500"
                >
                  Inquire Now
                </a>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-4 aspect-square overflow-hidden rounded-3xl"
            >
              <img
                src="/images/616845607_122184502670429272_6916680282714673888_n.jpg"
                alt="Client"
                className="h-full w-full object-cover transition-transform duration-[2s] hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="lg:col-span-4 aspect-square overflow-hidden rounded-3xl"
            >
              <img
                src="/images/557576365_122172265436429272_1566375889923314944_n.jpg"
                alt="Robe"
                className="h-full w-full object-cover transition-transform duration-[2s] hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gourmet Wilderness */}
      <section className="relative h-[120vh] min-h-[900px] w-full overflow-hidden bg-spa-black text-white">
        <motion.div 
          initial={{ scale: 1.2 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 3 }}
          className="absolute inset-0 opacity-50"
        >
          <img
            src="/images/617836937_122184503246429272_5438198088437891270_n.jpg"
            alt="BBQ Background"
            className="h-full w-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        <div className="absolute inset-0 bg-gradient-to-t from-spa-black via-spa-black/20 to-transparent" />

        <div className="container relative z-10 mx-auto h-full px-8 md:px-16 flex items-center">
          <div className="max-w-5xl space-y-16">
            <div className="flex items-center gap-6">
              <div className="h-[1px] w-16 bg-spa-gold" />
              <span className="text-[10px] font-bold tracking-[0.6em] uppercase text-spa-gold">05 — The Feast</span>
            </div>
            <h2 className="text-8xl font-bold leading-[0.85] tracking-tighter md:text-[14vw]">
              Gourmet <br />
              <span className="italic font-serif text-spa-gold">Wilderness</span>
            </h2>
            <p className="max-w-2xl text-3xl font-light leading-relaxed text-white/60">
              Complete your immersion with a curated mountain BBQ. Artisanal flavors prepared fresh in the wild, designed to complement your state of release.
            </p>
            <div className="pt-8">
              <a 
                href="https://wa.me/26658767669"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-block overflow-hidden border border-spa-gold/30 px-16 py-8 text-[10px] font-bold tracking-[0.5em] uppercase text-spa-gold backdrop-blur-sm"
              >
                <span className="relative z-10 group-hover:text-spa-black transition-colors duration-500">View Day Packages</span>
                <div className="absolute inset-0 translate-y-full bg-spa-gold transition-transform duration-700 ease-[0.16, 1, 0.3, 1] group-hover:translate-y-0" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="concierge" className="py-40 md:py-80 text-center bg-white relative">
        <div className="container mx-auto px-8 md:px-16">
          <motion.div 
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-6xl space-y-32"
          >
            <h2 className="text-8xl font-bold leading-[0.8] tracking-tighter md:text-[15vw]">
              Ready to <br />
              <span className="text-stroke italic font-serif text-spa-black">Release?</span>
            </h2>
            
            <div className="flex flex-col items-center justify-center gap-16 md:flex-row">
              <a 
                href="https://wa.me/26658767669" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group relative flex items-center gap-8 bg-spa-black px-20 py-10 text-[10px] font-bold tracking-[0.5em] uppercase text-white shadow-[0_40px_80px_-20px_rgba(0,0,0,0.4)] transition-all duration-700 hover:scale-105"
              >
                <MessageCircle size={24} className="text-spa-gold" />
                WhatsApp Booking
              </a>
              <a 
                href="tel:58767669"
                className="group flex items-center gap-8 border border-spa-black px-20 py-10 text-[10px] font-bold tracking-[0.5em] uppercase transition-all duration-700 hover:bg-spa-black hover:text-white"
              >
                Contact Concierge
                <ArrowRight size={20} className="text-spa-gold transition-transform duration-500 group-hover:translate-x-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-spa-black py-40 text-white">
        <div className="container mx-auto px-8 md:px-16">
          <div className="grid gap-40 lg:grid-cols-2">
            <div className="space-y-20">
              <h3 className="text-8xl font-bold tracking-tighter">RELEASE<span className="text-spa-gold">.</span></h3>
              <p className="max-w-md text-2xl font-light leading-relaxed text-white/30">
                Redefining luxury wellness through nature-immersive experiences in the heart of the Lesotho Highlands.
              </p>
              <div className="flex gap-16">
                <a href="https://www.instagram.com/touch_of_release_beauty_spa" target="_blank" rel="noopener noreferrer" className="text-white/20 hover:text-spa-gold transition-all duration-500 transform hover:scale-110"><Instagram size={32} /></a>
                <a href="https://tiktok.com/@thabietsukulu" target="_blank" rel="noopener noreferrer" className="text-white/20 hover:text-spa-gold transition-all duration-500 transform hover:scale-110">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-tiktok"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
                </a>
              </div>
            </div>
            
            <div className="grid gap-20 sm:grid-cols-2">
              <div className="space-y-12">
                <span className="text-[10px] font-bold tracking-[0.6em] uppercase text-spa-gold">Contact</span>
                <ul className="space-y-8 text-xl font-light text-white/50">
                  <li className="flex items-center gap-6 group cursor-pointer hover:text-white transition-colors duration-500">
                    <Phone size={18} className="text-spa-gold" /> 5876 7669
                  </li>
                  <li className="flex items-center gap-6 group cursor-pointer hover:text-white transition-colors duration-500">
                    <Mail size={18} className="text-spa-gold" /> mathutomolahli@gmail.com
                  </li>
                  <li className="flex items-center gap-6 group cursor-pointer hover:text-white transition-colors duration-500">
                    <MapPin size={18} className="text-spa-gold" /> Maseru, Lesotho
                  </li>
                </ul>
              </div>
              <div className="space-y-12">
                <span className="text-[10px] font-bold tracking-[0.6em] uppercase text-spa-gold">Newsletter</span>
                <div className="space-y-10">
                  <div className="flex border-b border-white/10 pb-8 group">
                    <input
                      type="email"
                      placeholder="Your Email"
                      className="w-full bg-transparent text-xl outline-none placeholder:text-white/5"
                    />
                    <ArrowRight className="text-spa-gold transition-transform duration-500 group-hover:translate-x-2" size={28} />
                  </div>
                  <p className="text-sm text-white/20 italic">Join our exclusive list for mountain updates.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-64 flex flex-col items-center justify-between gap-16 border-t border-white/5 pt-20 text-[9px] font-bold tracking-[0.5em] uppercase text-white/10 md:flex-row">
            <div>© 2026 Touch of Release. All Rights Reserved.</div>
            <div className="flex gap-16">
              <a href="#" className="hover:text-white transition-colors duration-500">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors duration-500">Terms of Service</a>
            </div>
            <div className="tracking-widest">Built by <span className="text-white/30">apex.dev</span></div>
          </div>
        </div>
      </footer>
    </div>
  );
}


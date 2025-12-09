import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { CORE_CONTENT } from "../data/mockData";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

// Words used to render the animated tagline in the hero heading
const taglineWords: string[] = [
  "Compliant",
  "Scalable",
  "Secure",
  "International",
  "Trade",
];

const Home: React.FC = () => {
  const { introDescription } = CORE_CONTENT;

  return (
    <div className="bg-slate-50">

      {/* ================= HERO ================= */}
      <section className="relative min-h-[92vh] flex items-center justify-center text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 container mx-auto px-6 max-w-5xl text-center">
          <motion.p 
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="text-sm tracking-widest uppercase text-corporate-gold mb-6"
          >
            Sabolla International Trading PLC
          </motion.p>

          <h1 className="text-5xl md:text-7xl font-extrabold mb-8 leading-tight">
            {taglineWords.map((word, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="inline-block mr-3"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p 
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.4 }}
            className="text-lg text-gray-200 mb-10"
          >
            Your trusted partner for compliant, scalable, and secure international trade operations.
          </motion.p>

          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <Link 
              to="/services"
              className="bg-corporate-gold text-corporate-blue font-bold py-4 px-10 rounded-full hover:brightness-105 transition"
            >
              Explore Services
            </Link>
            <Link 
              to="/contact"
              className="border-2 border-[#D4AF37] py-4 px-10 rounded-full hover:bg-[#D4AF37] hover:text-corporate-blue transition"
            >
              Talk to an Expert
            </Link>
          </motion.div>

          {/* Animated Stats */}
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "20+", label: "Years Experience" },
              { value: "100+", label: "International Suppliers" },
              { value: "150+", label: "Successful Shipments" },
              { value: "50+", label: "Product Categories" },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="bg-white/10 backdrop-blur rounded-xl p-6 border border-white/20"
              >
                <div className="text-4xl font-extrabold text-white mb-2">{stat.value}</div>
                <div className="text-xs uppercase tracking-widest text-gray-200">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

{/* ================= INTRO ================= */}
<section className="relative py-28 bg-white">
  <div className="absolute inset-0 bg-linear-to-br from-slate-50 via-white to-slate-100"></div>

  <div className="relative container mx-auto px-6 max-w-5xl text-center">
    <motion.h2 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-4xl md:text-5xl font-extrabold text-[#0A1F44] mb-8"
    >
      Who We Are
    </motion.h2>

    <motion.p 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2 }}
      className="text-lg text-gray-700 leading-relaxed"
    >
      {introDescription}
    </motion.p>
  </div>
</section>

      {/* ================= WORLD MAP ================= */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 text-center max-w-6xl">
          <h2 className="text-4xl font-bold text-[#0A1F44] mb-12">
            Our Global Footprint
          </h2>

          <div className="relative">
            <motion.img
              src="https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg"
              alt="World Map"
              className="w-full"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            />

            {/* Ethiopia Pin */}
            <div className="absolute top-[56%] left-[54%] w-5 h-5 bg-[#D4AF37] rounded-full shadow-lg animate-ping"></div>
            <div className="absolute top-[56%] left-[54%] w-5 h-5 bg-[#D4AF37] rounded-full shadow-lg"></div>
          </div>

          <p className="mt-6 text-gray-700 text-lg">
            Ethiopia is our operational hub — linking international suppliers to national markets.
          </p>
        </div>
      </section>

      {/* ================= PARTNERS ================= */}
<section className="relative py-28 bg-linear-to-b from-slate-100 to-white overflow-hidden">
  {/* Decorative Blur */}
  <div className="absolute -top-32 -left-32 w-96 h-96 bg-corporate-gold/10 blur-3xl rounded-full"></div>
  <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-corporate-blue/10 blur-3xl rounded-full"></div>

  <div className="relative container mx-auto px-6 max-w-7xl">
    <motion.h2 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-4xl md:text-5xl font-extrabold text-center text-[#0A1F44] mb-6"
    >
      Our Trusted Global Partners
    </motion.h2>

    <p className="text-center text-gray-600 max-w-2xl mx-auto mb-14">
      We collaborate with globally recognized manufacturers and technology leaders to deliver premium solutions into Ethiopia.
    </p>

    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
      {[
        "ASI (Europe) Ltd.",
        "Meraj International FZC",
        "INDRA AVITECH GmbH",
        "Rosenbauer",
        "Moto-Truck GmbH",
        "Leviathan Corporation",
        "Unit Export Ltd.",
        "Fire Safety Devices Pvt. Ltd.",
        "RESQTEC",
        "Jingshen International (HK) Ltd.",
        "Yiwu Foreal Import and Export Co. Ltd.",
        "Ethiopian Firms",
      ].map((partner, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05 }}
          whileHover={{ y: -6, scale: 1.04 }}
          className="group relative bg-white rounded-2xl shadow-lg p-6 flex items-center justify-center text-center border border-slate-200 hover:border-corporate-gold transition"
        >
          {/* Hover Glow */}
          <div className="absolute inset-0 rounded-2xl bg-linear-to-br from-corporate-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition" />

          <span className="relative z-10 text-sm font-bold text-[#0A1F44] group-hover:text-corporate-blue transition">
            {partner}
          </span>
        </motion.div>
      ))}
    </div>
  </div>
</section>


      {/* ================= CTA ================= */}
<section className="relative py-28 text-white text-center overflow-hidden">
  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{
      backgroundImage:
        "url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1920')",
    }}
  />
  <div className="absolute inset-0 bg-linear-to-r from-[#0A1F44]/90 via-black/70 to-[#0A1F44]/90"></div>

  <div className="relative z-10 container mx-auto px-6 max-w-5xl">
    <motion.h3
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="text-4xl md:text-5xl font-extrabold mb-6"
    >
      Ready to Expand into the Ethiopian Market?
    </motion.h3>

    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.3 }}
    >
      <Link
        to="/contact"
        className="inline-block bg-[#D4AF37] text-[#0A1F44] font-bold py-4 px-14 rounded-full hover:scale-105 hover:shadow-xl transition"
      >
        Book a Consultation
      </Link>
    </motion.div>
  </div>
</section>

    </div>
  );
};

export default Home;

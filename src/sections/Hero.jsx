import { motion } from "framer-motion";

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center"
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-4xl px-6 text-center text-white"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <p className="mb-4 uppercase tracking-[8px] text-yellow-500">
          Premium Catering • Durban
        </p>

        <h1
          className="mb-6 text-5xl font-bold leading-tight md:text-7xl"
          style={{ fontFamily: "Playfair Display" }}
        >
          Ngunezi
          <span className="block text-yellow-500">
            Fine Dining Experience
          </span>
        </h1>

        <p className="mb-6 text-2xl italic text-gray-200">
          "Let's take a journey to unforgettable taste buds."
        </p>

        <p className="mx-auto mb-10 max-w-3xl text-lg leading-8 text-gray-300">
          We specialise in unforgettable family lunches, weddings,
          birthday celebrations, corporate events, graduation parties,
          and large-scale catering across Durban, KwaZulu-Natal.
        </p>

        <div className="flex flex-col justify-center gap-5 sm:flex-row">
          <a
            href="#menu"
            className="rounded-full bg-yellow-500 px-8 py-4 font-semibold text-black transition hover:scale-105 hover:bg-yellow-400"
          >
            View Menu
          </a>

          <a
            href="#contact"
            className="rounded-full border-2 border-yellow-500 px-8 py-4 font-semibold text-white transition hover:bg-yellow-500 hover:text-black"
          >
            Contact Us
          </a>
        </div>

        {/* Scroll Down */}
        <div className="mt-16 animate-bounce text-yellow-500">
          ↓
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
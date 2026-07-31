import { motion } from "framer-motion";

function About() {
  return (
    <section
      id="about"
      className="bg-[#111111] py-24 px-6"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* Left */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
        >
          <p className="text-yellow-500 uppercase tracking-[6px] mb-3">
            About Us
          </p>

          <h2
            className="text-5xl font-bold mb-8"
            style={{ fontFamily: "Playfair Display" }}
          >
            Creating Unforgettable Dining Experiences
          </h2>

          <p className="text-gray-300 leading-8">
            Ngunezi Fine Dining Experience is a premium catering company
            based in Durban, South Africa.

            We specialise in unforgettable family lunches,
            weddings, celebrations, graduation ceremonies,
            traditional events and corporate catering.

            Every meal is prepared with passion,
            premium ingredients and professional presentation.
          </p>
        </motion.div>

        {/* Right */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
        >
          <img
            src="https://images.unsplash.com/photo-1555244162-803834f70033?w=1200"
            alt="Luxury Catering"
            className="rounded-3xl shadow-2xl"
          />
        </motion.div>

      </div>
    </section>
  );
}

export default About;
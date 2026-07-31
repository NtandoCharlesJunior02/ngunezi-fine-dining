import { motion } from "framer-motion";

function Chef() {
  return (
    <section id="chef" className="bg-black py-24 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <img
            src="https://placehold.co/500x600/png?text=Chef+Illustration"
            alt="Chef Illustration"
            className="rounded-3xl shadow-2xl"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="uppercase tracking-[5px] text-yellow-500 mb-3">
            Meet the Chef
          </p>

          <h2
            className="text-5xl font-bold mb-6"
            style={{ fontFamily: "Playfair Display" }}
          >
            Passion Served On Every Plate
          </h2>

          <p className="text-gray-300 leading-8">
            Our chef is passionate about creating unforgettable dining
            experiences using fresh ingredients, professional presentation,
            and authentic flavours. Every event receives the same dedication,
            whether it's an intimate family lunch or a large wedding
            celebration.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default Chef;
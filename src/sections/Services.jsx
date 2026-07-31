import { motion } from "framer-motion";
import {
  FaUtensils,
  FaBirthdayCake,
  FaGlassCheers,
  FaBriefcase,
  FaGraduationCap,
  FaHeart,
  FaUsers,
  FaDrumstickBite,
} from "react-icons/fa";

const services = [
  {
    icon: <FaUtensils size={40} />,
    title: "Family Lunches",
    description: "Delicious meals prepared with care for memorable family gatherings.",
  },
  {
    icon: <FaDrumstickBite size={40} />,
    title: "Family Dinners",
    description: "Premium dinner experiences with beautifully presented dishes.",
  },
  {
    icon: <FaBirthdayCake size={40} />,
    title: "Birthday Catering",
    description: "Celebrate birthdays with customised catering for every guest.",
  },
  {
    icon: <FaHeart size={40} />,
    title: "Weddings",
    description: "Luxury catering for unforgettable wedding celebrations.",
  },
  {
    icon: <FaBriefcase size={40} />,
    title: "Corporate Events",
    description: "Professional catering for meetings, conferences and business events.",
  },
  {
    icon: <FaGraduationCap size={40} />,
    title: "Graduation Celebrations",
    description: "Celebrate academic success with exceptional dining.",
  },
  {
    icon: <FaGlassCheers size={40} />,
    title: "Traditional Ceremonies",
    description: "Authentic catering that honours tradition and culture.",
  },
  {
    icon: <FaUsers size={40} />,
    title: "Large Functions",
    description: "Reliable catering solutions for events of any size.",
  },
];

function Services() {
  return (
    <section id="services" className="bg-black py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-yellow-500 uppercase tracking-[5px] mb-3">
            Our Services
          </p>

          <h2
            className="text-5xl font-bold"
            style={{ fontFamily: "Playfair Display" }}
          >
            Catering For Every Occasion
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="rounded-3xl border border-yellow-500/20 bg-white/5 backdrop-blur-md p-8 text-center transition"
            >
              <div className="text-yellow-500 mb-6 flex justify-center">
                {service.icon}
              </div>

              <h3 className="text-2xl font-semibold mb-4">
                {service.title}
              </h3>

              <p className="text-gray-300">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Services;
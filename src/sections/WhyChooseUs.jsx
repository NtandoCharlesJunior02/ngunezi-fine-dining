import {
  FaLeaf,
  FaUserTie,
  FaAward,
  FaHandshake,
  FaUsers,
  FaGlassCheers,
} from "react-icons/fa";

const features = [
  {
    icon: <FaLeaf />,
    title: "Fresh Ingredients",
    text: "We use fresh, quality ingredients to create every meal."
  },
  {
    icon: <FaUserTie />,
    title: "Professional Service",
    text: "Friendly and professional catering staff for every event."
  },
  {
    icon: <FaAward />,
    title: "Experienced Catering",
    text: "Delivering memorable dining experiences across Durban."
  },
  {
    icon: <FaHandshake />,
    title: "Affordable Luxury",
    text: "Premium catering without premium prices."
  },
  {
    icon: <FaUsers />,
    title: "Reliable Team",
    text: "Dedicated to making every event a success."
  },
  {
    icon: <FaGlassCheers />,
    title: "Large Event Specialists",
    text: "From family lunches to weddings and corporate functions."
  }
];

function WhyChooseUs() {
  return (
    <section className="bg-black py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">

          <p className="text-yellow-500 uppercase tracking-[5px]">
            Why Choose Us
          </p>

          <h2
            className="text-5xl font-bold mt-4"
            style={{ fontFamily: "Playfair Display" }}
          >
            Excellence In Every Event
          </h2>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {features.map((item, index) => (

            <div
              key={index}
              className="bg-white/5 border border-yellow-500/20 rounded-3xl p-8 hover:-translate-y-2 transition"
            >

              <div className="text-5xl text-yellow-500 mb-6">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {item.title}
              </h3>

              <p className="text-gray-300">
                {item.text}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;
import { motion } from "framer-motion";

const menuItems = [
  {
    title: "Chicken",
    image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=800",
    description: "Tender, juicy chicken prepared with our signature seasoning."
  },
  {
    title: "Mutton Biryani Rice",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800",
    description: "Fragrant basmati rice served with slow-cooked mutton."
  },
  {
    title: "Curry",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800",
    description: "Rich and flavourful curry made with authentic spices."
  },
  {
    title: "Braaied Meat",
    image: "https://images.unsplash.com/photo-1558030006-450675393462?w=800",
    description: "Perfectly grilled South African braai favourites."
  },
  {
    title: "Pumpkin",
    image: "https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=800",
    description: "Creamy and delicious traditional pumpkin."
  },
  {
    title: "Chicken Alfredo",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800",
    description: "Creamy Alfredo pasta with tender chicken."
  },
  {
    title: "Bunny Chow",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800",
    description: "A Durban classic served with rich homemade curry."
  }
];

function Menu() {
  return (
    <section id="menu" className="bg-[#111] py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-yellow-500 uppercase tracking-[5px]">
            Our Menu
          </p>

          <h2
            className="text-5xl font-bold mt-4"
            style={{ fontFamily: "Playfair Display" }}
          >
            Signature Dishes
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {menuItems.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.03 }}
              className="overflow-hidden rounded-3xl bg-white/5 backdrop-blur-lg border border-yellow-500/20"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-64 w-full object-cover"
              />

              <div className="p-6">

                <h3 className="text-2xl font-bold text-yellow-400 mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-300">
                  {item.description}
                </p>

              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Menu;
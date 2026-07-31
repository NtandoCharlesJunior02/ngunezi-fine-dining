import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-black border-t border-yellow-500/20 text-white">

      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">

        {/* Logo */}

        <div>
          <h2
            className="text-3xl font-bold text-yellow-500 mb-4"
            style={{ fontFamily: "Playfair Display" }}
          >
            Ngunezi Fine Dining
          </h2>

          <p className="text-gray-400">
            Creating unforgettable dining experiences for families,
            weddings, celebrations and corporate events throughout Durban.
          </p>
        </div>

        {/* Quick Links */}

        <div>
          <h3 className="text-xl font-semibold mb-4 text-yellow-500">
            Quick Links
          </h3>

          <ul className="space-y-3 text-gray-400">
            <li><a href="#home" className="hover:text-yellow-500">Home</a></li>
            <li><a href="#about" className="hover:text-yellow-500">About</a></li>
            <li><a href="#services" className="hover:text-yellow-500">Services</a></li>
            <li><a href="#menu" className="hover:text-yellow-500">Menu</a></li>
            <li><a href="#gallery" className="hover:text-yellow-500">Gallery</a></li>
            <li><a href="#contact" className="hover:text-yellow-500">Contact</a></li>
          </ul>
        </div>

        {/* Contact */}

        <div>
          <h3 className="text-xl font-semibold mb-4 text-yellow-500">
            Contact
          </h3>

          <div className="space-y-4 text-gray-400">

            <p className="flex items-center gap-3">
              <FaPhoneAlt />
              <a href="tel:+27602092830">
                060 209 2830
              </a>
            </p>

            <p className="flex items-center gap-3">
              <FaWhatsapp />
              <a
                href="https://wa.me/27602092830"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </p>

            <p className="flex items-center gap-3">
              <FaEnvelope />
              <a href="mailto:ntandomkame2@gmail.com">
                ntandomkame2@gmail.com
              </a>
            </p>

            <p className="flex items-center gap-3">
              <FaClock />
              Every Day
              <br />
              08:00 AM – 05:00 PM
            </p>

          </div>
        </div>

        {/* Social */}

        <div>
          <h3 className="text-xl font-semibold mb-4 text-yellow-500">
            Follow Us
          </h3>

          <div className="flex gap-4">

            <a
              href="https://wa.me/27602092830"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-yellow-500 text-black flex items-center justify-center hover:scale-110 transition"
            >
              <FaWhatsapp />
            </a>

            <a
              href="#"
              className="w-12 h-12 rounded-full bg-yellow-500 text-black flex items-center justify-center hover:scale-110 transition"
            >
              <FaFacebookF />
            </a>

            <a
              href="#"
              className="w-12 h-12 rounded-full bg-yellow-500 text-black flex items-center justify-center hover:scale-110 transition"
            >
              <FaInstagram />
            </a>

          </div>
        </div>

      </div>

      <div className="border-t border-yellow-500/20 text-center py-6 text-gray-500">

        © {new Date().getFullYear()} Ngunezi Fine Dining Experience.
        All Rights Reserved.

      </div>

    </footer>
  );
}

export default Footer;
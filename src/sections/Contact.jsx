import {
  FaPhoneAlt,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="bg-[#111] py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <p className="uppercase tracking-[5px] text-yellow-500">
            Contact Us
          </p>

          <h2
            className="text-5xl font-bold mt-4"
            style={{ fontFamily: "Playfair Display" }}
          >
            We'd Love To Hear From You
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10">

          <div className="bg-black rounded-3xl p-8 border border-yellow-500/20">

            <p className="flex items-center gap-4 mb-6">
              <FaMapMarkerAlt className="text-yellow-500" />
              Durban, KwaZulu-Natal
            </p>

            <p className="flex items-center gap-4 mb-6">
              <FaPhoneAlt className="text-yellow-500" />

              <a href="tel:+27602092830">
                060 209 2830
              </a>
            </p>

            <p className="flex items-center gap-4 mb-6">
              <FaWhatsapp className="text-yellow-500" />

              <a
                href="https://wa.me/27602092830"
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp
              </a>
            </p>

            <p className="flex items-center gap-4 mb-6">
              <FaEnvelope className="text-yellow-500" />

              <a href="mailto:ntandomkame2@gmail.com">
                ntandomkame2@gmail.com
              </a>
            </p>

            <p className="flex items-center gap-4">
              <FaClock className="text-yellow-500" />
              Every Day: 08:00 AM – 05:00 PM
            </p>

          </div>

          <div className="rounded-3xl overflow-hidden border border-yellow-500/20">
            <iframe
              title="Durban Map"
              src="https://www.google.com/maps?q=Durban,+KwaZulu-Natal&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              loading="lazy"
            ></iframe>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;
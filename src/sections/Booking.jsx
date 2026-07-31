import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

function Booking() {
  return (
    <section className="bg-black py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">

        <p className="uppercase tracking-[5px] text-yellow-500 mb-3">
          Bookings
        </p>

        <h2
          className="text-5xl font-bold mb-6"
          style={{ fontFamily: "Playfair Display" }}
        >
          Ready To Book?
        </h2>

        <p className="text-gray-300 text-lg mb-10">
          Bookings are made directly via phone or WhatsApp.
          Contact us today to discuss your event and receive a personalised quotation.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-6">

          <a
            href="tel:+27602092830"
            className="bg-yellow-500 text-black px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-3 hover:bg-yellow-400 transition"
          >
            <FaPhoneAlt />
            Call Now
          </a>

          <a
            href="https://wa.me/27602092830"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-yellow-500 text-yellow-500 px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-3 hover:bg-yellow-500 hover:text-black transition"
          >
            <FaWhatsapp />
            WhatsApp
          </a>

        </div>

      </div>
    </section>
  );
}

export default Booking;
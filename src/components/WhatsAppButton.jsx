import { FaWhatsapp } from "react-icons/fa";

function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/27602092830"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-green-500 px-5 py-4 text-white shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-green-600"
    >
      <FaWhatsapp className="text-3xl" />
      <span className="hidden font-semibold md:block">
        Chat with us
      </span>
    </a>
  );
}

export default WhatsAppButton;
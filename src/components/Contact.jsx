import { useState } from "react";
import { motion } from "framer-motion";

const Contact = () => {
  const [successMessage, setSuccessMessage] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "189a293e-8480-4a28-bf1c-3a40fd8709ce");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: json,
    }).then((res) => res.json());

    if (res.success) {
      setSuccessMessage(
        "Hi...!!! I GOT YOUR MESSAGE. I WILL GET BACK TO YOU SOON. THANKS!"
      );
      event.target.reset(); // Reset the form
    }
  };

  return (
    <div className="border-b border-neutral-900 pb-20">
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{ duration: 0.5 }}
        className="my-10 text-center text-4xl text-cyan-400"
      >
        Get in Touch
      </motion.h2>

      <p className="py-6 text-center text-gray-400">
        Submit the form below to get in touch with me
      </p>

      <div className="flex justify-center items-center">
        <form
          onSubmit={onSubmit}
          className="flex flex-col w-full md:w-1/2"
        >
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            className="p-2 bg-transparent border-2 border-gray-700 rounded-md text-white focus:outline-none"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            className="my-4 p-2 bg-transparent border-2 border-gray-700 rounded-md text-white focus:outline-none"
            required
          />
          <textarea
            name="message"
            placeholder="Enter your message"
            rows="10"
            className="p-2 bg-transparent border-2 border-gray-700 rounded-md text-white focus:outline-none"
            required
          ></textarea>

          <button
            type="submit"
            className="text-white bg-gradient-to-b from-cyan-500 to-blue-500 px-6 py-3 my-8 mx-auto flex items-center rounded-md hover:scale-110 duration-300"
          >
            Let's talk
          </button>
        </form>
      </div>

      {successMessage && (
        <div className="text-center text-green-400 font-medium mt-4">
          {successMessage}
        </div>
      )}
    </div>
  );
};

export default Contact;



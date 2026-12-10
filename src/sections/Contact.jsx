import { useState } from "react";
import axios from "axios";

const contactEmail = "pubudulakshan72@gmail.com";

const initialFormData = {
  name: "",
  email: "",
  message: "",
};

function Contact() {
  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({
    type: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setIsSubmitting(true);
    setFeedback({ type: "", message: "" });

    // Construct the data expected by Spring Boot
    const contactData = {
      name: formData.name,
      email: formData.email,
      subject: `Portfolio contact from ${formData.name}`,
      message: formData.message,
    };

    try {
      // Send POST request to Spring Boot
      const response = await axios.post(
        "http://localhost:8081/api/contact",
        contactData,
      );

      // If the request succeeds
      setFeedback({
        type: "success",
        message: response.data,
      });

      // Clear the form
      setFormData(initialFormData);
    } catch (error) {
      console.error("Contact form error:", error);

      setFeedback({
        type: "error",
        message:
          error.response?.data?.message ||
          "Unable to send your message. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="w-full bg-slate-950 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="technologies-font mb-3 text-center text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-green-200">
          Get in Touch
        </h2>

        <p className="mx-auto mb-8 max-w-xl text-center text-slate-300">
          Have a project in mind or want to say hello? Send me a message.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mx-auto max-w-2xl space-y-5 rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl sm:p-8"
        >
          <div>
            <label htmlFor="contact-name" className="mb-2 block font-medium">
              Name
            </label>

            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full rounded-lg border border-white/15 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-green-400 focus:ring-2 focus:ring-green-400/30"
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="mb-2 block font-medium">
              Email
            </label>

            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full rounded-lg border border-white/15 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-green-400 focus:ring-2 focus:ring-green-400/30"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="mb-2 block font-medium">
              Message
            </label>

            <textarea
              id="contact-message"
              name="message"
              rows="6"
              required
              value={formData.message}
              onChange={handleChange}
              className="w-full resize-y rounded-lg border border-white/15 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-green-400 focus:ring-2 focus:ring-green-400/30"
              placeholder="How can I help?"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-green-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-green-300 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-300"
          >
            {isSubmitting ? "Sending..." : "Send message"}
          </button>

          {feedback.message && (
            <p
              role="status"
              className={`text-center text-sm ${
                feedback.type === "success" ? "text-green-400" : "text-red-400"
              }`}
            >
              {feedback.message}
            </p>
          )}
        </form>

        <p className="mt-6 text-center text-slate-300">
          Or email me directly at{" "}
          <a
            href={`mailto:${contactEmail}`}
            className="text-green-300 underline underline-offset-4 hover:text-green-200"
          >
            {contactEmail}
          </a>
        </p>
      </div>
    </section>
  );
}

export default Contact;

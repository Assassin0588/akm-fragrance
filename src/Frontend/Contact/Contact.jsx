import { useState } from "react";
import { message } from "antd";
import Navbar from "../../components/Header/Navbar";
import Copyright from "../../components/Footer/Copyright";
import { addDoc, collection } from 'firebase/firestore';
import { firestore } from '../../config/firebase';
const initialForm = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

const Contact = () => {
  const [formData, setFormData] = useState(initialForm);
  const handleChange = (e) => { setFormData({ ...formData, [e.target.name]: e.target.value }) }
  const handleSubmit = async (e) => {
    e.preventDefault();
    message.success("Thank you! Your message has been sent.");
    setFormData(initialForm);

    // firebase contact form
    
    try {
      await addDoc(collection(firestore, "mail"), {
        to: "codewithawais.pk@gmail.com", // Replace with your receiving email
        message: {
          // subject: `New Contact Message from ${formData.name}`,
          text: `Name: ${formData.name}\nEmail: ${formData.email}\nPhone:\n${formData.phone}\nMessage:\n${formData.message}`,
          // html: `
          //   <h3>New Contact Form Submission</h3>
          //   <p><strong>Name:</strong> ${formData.name}</p>
          //   <p><strong>Email:</strong> ${formData.email}</p>
          //   <p><strong>Message:</strong><br/>${formData.message}</p>
          //   <p><strong>Phone:</strong><br/>${formData.phone}</p>
          // `
        }
      });
      setForm({ name: "", email: "", description: "" }); // Reset form
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  const inputClasses =
    "w-full rounded-lg border border-[#91752e]/45 bg-neutral-900 px-4 py-2.5 text-sm text-[#f4f1ea] placeholder:text-neutral-500 transition-colors focus:border-[#ecd381] focus:outline-none focus:ring-2 focus:ring-[#c9a24b]/30";

  return (
    <div className="min-h-screen flex flex-col pt-16 bg-neutral-950">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <h1 className="text-3xl font-bold text-[#ecd381]">Contact Us</h1>
        <p className="text-[#ecd381] mt-2">Get in touch with us anytime.</p>
        <div className="mt-6 p-6 sm:p-8 bg-neutral-900 rounded-xl border border-[#91752e]/60 shadow-sm">
          <p className="text-[#ecd381] text-2xl font-bold">We're Here to Hear From You</p>
          <p className="text-[#ecd381] leading-relaxed mt-3 text-justify">At AKM Fragrance, your satisfaction matters to us. Whether you have questions about our perfumes, attars, product availability, or orders, we're always here to help.</p>
          <p className="text-[#ecd381] leading-relaxed mt-3 text-justify">Feel free to contact us for product details, recommendations, or any assistance. Our team will be happy to guide you in finding the perfect fragrance.</p>
          <p className="text-[#ecd381] text-2xl font-bold mt-6">How We Can Help</p>
          <p className="text-[#ecd381] leading-relaxed mt-3 text-justify"><b className="text-[#ecd381]">General Inquiries</b> — Have a question about AKM Fragrance, our products, or anything else? Feel free to contact us.</p>
          <p className="text-[#ecd381] leading-relaxed mt-3 text-justify"><b className="text-[#ecd381]">Order Assistance</b> — Need help with an order, tracking, or delivery information? Our team is ready to assist you with any order-related queries.</p>
          <p className="text-[#ecd381] leading-relaxed mt-3 text-justify"><b className="text-[#ecd381]">Feedback & Suggestions</b> — Your feedback helps us grow. Whether it's a compliment or a suggestion, we'd love to hear it.</p>
          <p className="text-[#ecd381] leading-relaxed mt-3 text-justify"><b className="text-[#ecd381]">Partnership Opportunities</b> — Interested in collaborating with AKM Fragrance? We'd be happy to explore potential partnerships with you.</p>
          <p className="text-[#ecd381] text-2xl font-bold mt-6">Our Approach to Communication</p>
          <p className="text-[#ecd381] leading-relaxed mt-3 text-justify">We aim to communicate with respect, clarity, and honesty. While AKM Fragrance is a fragrance discovery platform and not a medical service, we are happy to assist with website-related questions and general inquiries whenever possible.</p>
          <p className="text-[#ecd381] leading-relaxed mt-3 text-justify">For questions about a specific product's ingredients, usage, safety, orders, shipping, refunds, or medical suitability, please contact the relevant product manufacturer or seller directly, as they are best positioned to provide accurate product-specific information.</p>

          {/* Contact Info & Form */}
          <div className="mt-8 pt-8 border-t border-[#91752e]/30 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div className="space-y-4">
              <p className="text-[#ecd381] text-2xl font-bold">Get in Touch With Us</p>
              <p className="text-[#ecd381] leading-relaxed text-justify">
                We welcome your message and appreciate your interest in AKM Fragrance.
              </p>

              <div className="space-y-3 pt-2">
                <div className="rounded-lg border border-[#91752e]/35 bg-neutral-950/70 cursor-pointer p-4 hover:bg-[#91752e]/20 hover:scale-105 duration-300 ">
                  <p className="text-xs uppercase tracking-wider text-[#91752e] font-semibold">Location</p>
                  <p className="text-[#f4f1ea] mt-1 font-medium">Misaqulmal, Nishatabad, Faisalabad, Pakistan.</p>
                </div>
                <a href="https://www.instagram.com/akm_fragrance/" target="_blank" rel="noopener noreferrer">
                  <div className="rounded-lg border border-[#91752e]/35 bg-neutral-950/70 cursor-pointer p-4 hover:bg-[#91752e]/20 hover:scale-105 duration-300 ">
                    <p className="text-xs uppercase tracking-wider text-[#91752e] font-semibold">Instagram</p>
                    <p className="text-[#f4f1ea] mt-1 font-medium">
                      akm_fragrance
                    </p>
                  </div>
                </a>
                <a href="https://wa.me/+923206733668" target="_blank" rel="noopener noreferrer">
                  <div className="rounded-lg border border-[#91752e]/35 bg-neutral-950/70 cursor-pointer p-4 mt-3 hover:bg-[#91752e]/20 hover:scale-105 duration-300 ">
                    <p className="text-xs uppercase tracking-wider text-[#91752e] font-semibold">Whatsapp</p>
                    <p className="text-[#f4f1ea] mt-1 font-medium">
                      +923206733668
                    </p>
                  </div>
                </a>
              </div>
              <p className="text-[#ecd381] font-bold text-lg pt-2">
                AKM Fragrance – Your Fragrance, Your Identity.
              </p>
            </div>

            {/* Contact Form */}
            <form
              onSubmit={handleSubmit}
              className="w-full rounded-2xl border border-[#91752e]/60 bg-neutral-950/90 p-5 sm:p-7 shadow-xl space-y-4"
            >
              <div className="text-center pb-2">
                <h2 className="text-2xl font-bold text-[#ecd381]">Send a Message</h2>
                <p className="text-xs sm:text-sm text-[#a89978] mt-1">
                  Fill out the form below and we will get back to you soon.
                </p>
              </div>

              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-[#ecd381] mb-1.5">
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
                  placeholder="Enter your name"
                  className={inputClasses}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-[#ecd381] mb-1.5">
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
                    placeholder="you@example.com"
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#ecd381] mb-1.5">
                    Phone
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="03XX-XXXXXXX"
                    className={inputClasses}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-[#ecd381] mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  className={`${inputClasses} resize-y`}
                />
              </div>

              <button
                type="submit"
                className="w-full cursor-pointer rounded-lg py-3 text-sm sm:text-base font-bold text-[#141006] transition-all duration-200 hover:-translate-y-0.5 shadow-[0_6px_20px_rgba(201,162,75,0.25)] hover:shadow-[0_8px_26px_rgba(201,162,75,0.4)] active:translate-y-0"
                style={{
                  background: "linear-gradient(180deg, #ecd381 0%, #c9a148 55%, #b18830 100%)",
                }}
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </main>
      <Copyright />
    </div>
  );
};

export default Contact;

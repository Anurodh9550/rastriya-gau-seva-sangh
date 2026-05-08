"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { FormEvent } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock3,
  Send,
} from "lucide-react";

export default function ContactPage() {
  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    alert("Thanks! Your message has been submitted.");
  };

  return (
    <main className="bg-[#f8f6ef] overflow-hidden">

      {/* ================= HERO SECTION ================= */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">

        {/* Background */}
        <Image
          src="/contectus2.png"
          alt="contact"
          fill
          priority
          className="object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 "></div>

        {/* Content */}
        <div className="relative z-10 text-center px-6">

          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-7xl font-extrabold text-white"
          >
            Contact Us
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-white/90 text-xl mt-8 max-w-3xl mx-auto leading-9"
          >
            Reach out to us for Gau Seva, ambulance support,
            donations, volunteering, or any assistance.
          </motion.p>
        </div>
      </section>

      {/* ================= CONTACT SECTION ================= */}
      <section className="py-24 px-6">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          {/* ================= LEFT INFO ================= */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >

            <h5 className="text-yellow-500 text-2xl font-bold mb-5">
              Get In Touch
            </h5>

            <h2 className="text-5xl font-extrabold text-[#111] leading-tight">
              We Are Always Ready To Help
            </h2>

            <p className="text-gray-600 text-lg leading-9 mt-8">
              Contact our team for emergency rescue support,
              volunteer registration, donations, or partnership inquiries.
            </p>

            {/* Contact Cards */}
            <div className="space-y-6 mt-12">

              {/* PHONE */}
              <div className="relative overflow-hidden rounded-[28px] border border-[#d8c07a] bg-[linear-gradient(145deg,#fffaf0_0%,#f7ebcf_55%,#f3dfb0_100%)] p-7 shadow-[0_20px_55px_rgba(100,72,20,0.22)] flex items-center gap-5">
                <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-yellow-300/35 blur-3xl"></div>
                <div className="pointer-events-none absolute -left-10 -bottom-12 h-32 w-32 rounded-full bg-amber-400/25 blur-3xl"></div>

                <div className="w-20 h-20 rounded-full bg-yellow-100 flex items-center justify-center">
                  <Phone
                    size={34}
                    className="text-yellow-600"
                  />
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-[#111]">
                    Phone Number
                  </h3>

                  <p className="text-gray-600 mt-2">
                    +91 9211472800
                  </p>
                </div>
              </div>

              {/* EMAIL */}
              <div className="bg-white rounded-[28px] p-7 shadow-[0_15px_45px_rgba(0,0,0,0.08)] flex items-center gap-5">

                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
                  <Mail
                    size={34}
                    className="text-green-600"
                  />
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-[#111]">
                    Email Address
                  </h3>

                  <p className="text-gray-600 mt-2">
                    rgsshq@gmail.com
                  </p>
                </div>
              </div>

              {/* ADDRESS */}
              <div className="bg-white rounded-[28px] p-7 shadow-[0_15px_45px_rgba(0,0,0,0.08)] flex items-center gap-5">

                <div className="relative z-10 w-20 h-20 rounded-full bg-white/85 border border-[#d8c07a] flex items-center justify-center shadow-[0_10px_30px_rgba(140,101,32,0.25)]">
                  <MapPin
                    size={34}
                    className="text-amber-700"
                  />
                </div>

                <div className="relative z-10">
                  <p className="text-xs md:text-sm uppercase tracking-[0.18em] text-amber-700 font-semibold">
                    Premium Office
                  </p>
                  <h3 className="text-2xl font-bold text-[#111] mt-1">
                    Office Address
                  </h3>

                  <p className="text-[#5f4b25] mt-2 font-medium">
                    C77, Sector 63A, Noida, Uttar Pradesh
                  </p>
                </div>
              </div>

              {/* HOURS */}
              <div className="bg-white rounded-[28px] p-7 shadow-[0_15px_45px_rgba(0,0,0,0.08)] flex items-center gap-5">

                <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center">
                  <Clock3
                    size={34}
                    className="text-red-600"
                  />
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-[#111]">
                    Working Hours
                  </h3>

                  <p className="text-gray-600 mt-2">
                    24/7 Emergency Gau Ambulance Support
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ================= RIGHT FORM ================= */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="bg-white rounded-[35px] p-10 shadow-[0_20px_60px_rgba(0,0,0,0.10)]"
          >

            <h3 className="text-4xl font-extrabold text-[#111]">
              Send Message
            </h3>

            <p className="text-gray-600 mt-4 leading-8">
              Fill out the form and our team will contact you shortly.
            </p>

            {/* FORM */}
            <form onSubmit={handleContactSubmit} className="space-y-6 mt-10">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-[#f8f6ef] border border-gray-200 rounded-2xl px-6 py-5 outline-none"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-[#f8f6ef] border border-gray-200 rounded-2xl px-6 py-5 outline-none"
              />

              <input
                type="text"
                placeholder="Phone Number"
                className="w-full bg-[#f8f6ef] border border-gray-200 rounded-2xl px-6 py-5 outline-none"
              />

              <textarea
                rows={5}
                placeholder="Write Your Message..."
                className="w-full bg-[#f8f6ef] border border-gray-200 rounded-2xl px-6 py-5 outline-none resize-none"
              ></textarea>

              {/* BUTTON */}
              <button className="bg-yellow-500 hover:bg-yellow-600 transition text-white px-10 py-5 rounded-full text-lg font-bold shadow-xl inline-flex items-center gap-3">
                Send Message
                <Send size={22} />
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* ================= MAP SECTION ================= */}
      <section className="pb-24 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="overflow-hidden rounded-[35px] shadow-[0_20px_60px_rgba(0,0,0,0.10)]">
            <iframe
              title="RGSS Office Location Map"
              src="https://www.google.com/maps?q=C77,+Sector+63A,+Noida,+Uttar+Pradesh&output=embed"
              className="w-full h-[450px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  Ambulance,
  Phone,
  HeartHandshake,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";

export default function GauAmbulancePage() {
  const router = useRouter();
  return (
    <main className="bg-[#f8f6ef] overflow-hidden">

      {/* ================= HERO SECTION ================= */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">

        {/* Background Image */}
        <Image
          src="/gauan.png"
          alt="gau ambulance"
          fill
          priority
          className="object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-5xl">

          <motion.h1
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-7xl font-extrabold text-white leading-tight"
          >
            Emergency Gau Ambulance Service
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-white/90 text-xl md:text-2xl mt-6 leading-9"
          >
            Rapid rescue and medical support for injured and abandoned cows.
          </motion.p>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center gap-5 mt-10">

            <button
              onClick={() => window.open("tel:+919211472800", "_self")}
              className="bg-[#ffb300] hover:bg-[#f59e0b] transition px-8 py-4 rounded-full text-white font-bold text-lg shadow-xl"
            >
              Call Ambulance
            </button>

            <button
              onClick={() => router.push("/donations/amount")}
              className="border border-white text-white hover:bg-white hover:text-black transition px-8 py-4 rounded-full font-bold text-lg"
            >
              Donate Now
            </button>
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="py-24 px-6">

        <div className="max-w-7xl mx-auto">

          {/* Heading */}
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold text-[#0d4d3c]">
              Our Ambulance Services
            </h2>

            <p className="text-gray-600 text-xl mt-5">
              Dedicated rescue support for cows across different emergencies.
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

            {[
              {
                icon: Ambulance,
                title: "Emergency Rescue",
                desc: "Fast response rescue for injured and abandoned cows.",
              },

              {
                icon: Stethoscope,
                title: "Medical Treatment",
                desc: "Immediate veterinary support and medicines.",
              },

              {
                icon: ShieldCheck,
                title: "Safe Transportation",
                desc: "Secure transport to nearby Gaushalas and hospitals.",
              },

              {
                icon: HeartHandshake,
                title: "24/7 Support",
                desc: "Round-the-clock emergency response services.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{
                  y: -10,
                }}
                className="bg-white rounded-[30px] p-8 shadow-xl border border-gray-100"
              >
                <div className="w-20 h-20 rounded-full bg-[#fff4d6] flex items-center justify-center mx-auto">
                  <item.icon
                    size={40}
                    className="text-[#ffb300]"
                  />
                </div>

                <h3 className="text-2xl font-bold text-center mt-7">
                  {item.title}
                </h3>

                <p className="text-gray-600 text-center leading-8 mt-4">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-20">
            <h2 className="text-5xl font-extrabold text-[#0d4d3c]">
              How Our Rescue Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

            {[
              "Receive Emergency Call",
              "Dispatch Ambulance Team",
              "Rescue & Medical Treatment",
            ].map((step, index) => (
              <div
                key={index}
                className="relative bg-[#f8f6ef] rounded-[30px] p-10 shadow-lg text-center"
              >
                <div className="w-16 h-16 bg-[#0d4d3c] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto">
                  {index + 1}
                </div>

                <h3 className="text-2xl font-bold mt-8">
                  {step}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= GALLERY ================= */}
      <section className="py-24 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold text-[#0d4d3c]">
              Rescue Moments
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

            {[
              "/amb1.jpg",
              "/amb2.jpg",
              "/ambu3.jpg",
              "/ambu4.jpg",
            ].map((img, index) => (
              <motion.div
                key={index}
                whileHover={{
                  scale: 1.04,
                }}
                className="overflow-hidden rounded-[25px] shadow-xl"
              >
                <Image
                  src={img}
                  alt="gallery"
                  width={400}
                  height={500}
                  className="w-full h-[350px] object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="relative py-28 overflow-hidden">

        <Image
          src="/cta-bg.jpg"
          alt="cta"
          fill
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">

          <h2 className="text-5xl md:text-6xl font-extrabold text-white leading-tight">
            Help Us Save More Lives
          </h2>

          <p className="text-white/90 text-xl mt-6 leading-9">
            Your support helps us rescue and protect injured cows every day.
          </p>

          <button
            onClick={() => router.push("/donations/amount")}
            className="mt-10 bg-[#ffb300] hover:bg-[#f59e0b] transition px-10 py-5 rounded-full text-white font-bold text-xl shadow-2xl"
          >
            Donate For Gau Ambulance
          </button>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section className="py-24 px-6 bg-white">

        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-5xl font-extrabold text-[#0d4d3c]">
            Emergency Contact
          </h2>

          <div className="mt-12 bg-[#f8f6ef] rounded-[30px] p-10 shadow-xl">

            <Phone
              size={60}
              className="mx-auto text-[#ffb300]"
            />

            <h3 className="text-4xl font-bold mt-6">
              +91 9211472800
            </h3>

            <p className="text-gray-600 text-xl mt-4">
              Available 24/7 for emergency rescue.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  Heart,
  HandHelping,
  Users,
  ArrowRight,
} from "lucide-react";

export default function CowFeedingProgram() {
  const router = useRouter();
  return (
    <main className="bg-[#f8f5ef] overflow-hidden">

      {/* ================= HERO SECTION ================= */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">

        {/* Background Image */}
        <Image
          src="/foodbg.jpg"
          alt="Cow Feeding"
          fill
          priority
          className="object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/55"></div>

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-5xl">

          <motion.h1
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-7xl font-extrabold text-white leading-tight"
          >
            Cow Feeding <span className="text-yellow-400">Program</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-white/90 text-lg md:text-2xl mt-8 leading-9"
          >
            Help us feed hungry cows and support Gau Mata
            with nutritious food, water, and daily care.
          </motion.p>

          <motion.button
            whileHover={{ scale: 1.08 }}
            onClick={() => router.push("/donations/amount")}
            className="mt-10 bg-yellow-500 hover:bg-yellow-600 transition text-white px-10 py-4 rounded-full text-lg font-bold shadow-2xl"
          >
            Donate For Feeding
          </motion.button>
        </div>
      </section>

      {/* ================= ABOUT SECTION ================= */}
      <section className="py-24 px-6">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <Image
              src="/foodcard.jpg"
              alt="feeding"
              width={700}
              height={700}
              className="rounded-[35px] shadow-[0_25px_60px_rgba(0,0,0,0.18)]"
            />
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >

            <h5 className="text-yellow-500 text-2xl font-bold mb-5">
              Gau Seva Initiative
            </h5>

            <h2 className="text-4xl md:text-5xl font-extrabold text-[#111] leading-tight">
              Every Meal Given To A Cow Is A Blessing
            </h2>

            <p className="text-gray-600 text-lg leading-9 mt-8">
              Thousands of cows struggle daily for food and water.
              Our Cow Feeding Program ensures nutritious meals,
              green fodder, and clean water for stray and shelter cows.
            </p>

            <p className="text-gray-600 text-lg leading-9 mt-6">
              Your support helps us organize feeding drives,
              rescue hungry cows, and provide long-term care.
            </p>

          </motion.div>
        </div>
      </section>

      {/* ================= IMPACT SECTION ================= */}
      <section className="pb-24 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">

            <h2 className="text-5xl font-extrabold text-[#111]">
              Our Feeding Impact
            </h2>

            <p className="text-gray-600 text-lg mt-5">
              Together we are feeding and protecting cows every day.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {[
              {
                icon: <Heart size={42} />,
                title: "5000+ Cows Fed",
                desc: "Nutritious meals provided daily.",
              },

              {
                icon: <HandHelping size={42} />,
                title: "Daily Food Drives",
                desc: "Organized in multiple locations.",
              },

              {
                icon: <Users size={42} />,
                title: "300+ Volunteers",
                desc: "Actively helping Gau Seva.",
              },
            ].map((item, index) => (

              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className="bg-white rounded-[30px] p-10 shadow-[0_15px_45px_rgba(0,0,0,0.08)] text-center"
              >

                <div className="w-24 h-24 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center mx-auto">
                  {item.icon}
                </div>

                <h3 className="text-3xl font-bold mt-8">
                  {item.title}
                </h3>

                <p className="text-gray-600 mt-5 leading-8">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= GALLERY ================= */}
      <section className="py-24 bg-white px-6">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">

            <h2 className="text-5xl font-extrabold text-[#111]">
              Moments Of Gau Seva
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

            {[
              "/fooditem1.jpg",
              "/fooditem2.jpg",
              "/fooditem3.jpg",
              "/fooditem4.jpg",
            ].map((img, index) => (

              <motion.div
                key={index}
                whileHover={{ scale: 1.04 }}
                className="overflow-hidden rounded-[28px]"
              >
                <Image
                  src={img}
                  alt="gallery"
                  width={400}
                  height={500}
                  className="w-full h-[320px] object-cover hover:scale-110 transition duration-700"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="relative py-28 overflow-hidden">

        <Image
          src="/help.jpg"
          alt="cta"
          fill
          className="object-cover"
        />

        <div className="absolute inset-0 bg-[#000]/65"></div>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">

          <h2 className="text-5xl md:text-6xl font-extrabold text-white leading-tight">
            Help Feed Hungry Cows Today
          </h2>

          <p className="text-white/80 text-xl leading-9 mt-8">
            Your small contribution can bring food,
            care, and hope to countless cows.
          </p>

          <button
            onClick={() => router.push("/donations/amount")}
            className="mt-10 bg-yellow-500 hover:bg-yellow-600 transition text-white px-10 py-5 rounded-full text-xl font-bold shadow-2xl inline-flex items-center gap-3"
          >
            Donate Now
            <ArrowRight size={24} />
          </button>
        </div>
      </section>
    </main>
  );
}
// src/components/Hero.jsx
import { Link } from "react-router-dom";
import background from "@/assets/images/peace.webp";

export default function Hero() {
  return (
    <>
      <section
        id="home"
        className="
          w-full 
          min-h-screen 
          md:h-[95vh] 
          flex items-center 
          pt-24
        "
        style={{
          backgroundImage: `url(${background})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="bg-black/50 w-full min-h-screen md:h-full flex items-center">
          <div className="max-w-4xl px-6 md:px-12 mt-5">

            {/* ABOUT OSYWIN BUTTON → ABOUT US PAGE */}
            <Link
              to="/about-us"
              className="inline-block mb-6 px-6 py-2 bg-white/90 hover:bg-white text-gray-900 font-medium rounded-md shadow-sm backdrop-blur-sm transition"
            >
              ABOUT OSYWIN
            </Link>

            {/* Primary Company */}
            <h1 className="text-white text-2xl md:text-3xl font-bold leading-tight">
              WINN Psychiatry & Mental Health Services
            </h1>

            {/* Description */}
            <p className="text-white text-lg md:text-2xl mt-4 max-w-3xl">
              Professional psychiatric evaluations, medication management,
              child & adolescent mental health, crisis stabilization, and
              telepsychiatry — compassionate care for every stage of life.
            </p>

            {/* Secondary Company */}
            <p className="text-white/90 text-lg mt-6 max-w-2xl italic">
              Also Home to{" "}
              <span className="font-semibold">
                Renewed Wellness & Recovery Services
              </span>{" "}
              — “Where Recovery Begins and Lives Are Renewed.”
            </p>

            {/* CTA Buttons */}
            <div className="mt-4 mb-4 flex flex-wrap gap-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-md font-semibold transition w-full md:w-auto text-center">
                Book Mental Health Appointment
              </button>

              <button className="bg-white/85 hover:bg-white text-gray-900 px-8 py-3 rounded-md font-semibold transition w-full md:w-auto text-center">
                Explore Recovery Programs →
              </button>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

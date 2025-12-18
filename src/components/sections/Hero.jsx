// src/components/Hero.jsx
import { Link } from "react-router-dom";
import { useState } from "react";
import background from "@/assets/images/peace.webp";

export default function Hero() {
  const [showMentalHealthModal, setShowMentalHealthModal] = useState(false);
  const [showRecoveryModal, setShowRecoveryModal] = useState(false);

  return (
    <>
      <section
        id="home"
        className="w-full min-h-screen md:h-[95vh] flex items-center pt-24"
        style={{
          backgroundImage: `url(${background})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="bg-black/50 w-full min-h-screen md:h-full flex items-center">
          <div className="max-w-4xl px-6 md:px-12 mt-5">
            <Link
              to="/about-us"
              className="inline-block mb-6 px-6 py-2 bg-white/90 hover:bg-white text-gray-900 font-medium rounded-md shadow-sm backdrop-blur-sm transition"
            >
              ABOUT OSYWIN
            </Link>

            <h1 className="text-white text-2xl md:text-3xl font-bold leading-tight">
              WINN Psychiatry & Mental Health Services
            </h1>

            <p className="text-white text-lg md:text-2xl mt-4 max-w-3xl">
              Professional psychiatric evaluations, medication management,
              child & adolescent mental health, crisis stabilization, and
              telepsychiatry — compassionate care for every stage of life.
            </p>

            <p className="text-white/90 text-lg mt-6 max-w-2xl italic">
              Also Home to{" "}
              <span className="font-semibold">
                Renewed Wellness & Recovery Services
              </span>{" "}
              — “Where Recovery Begins and Lives Are Renewed.”
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() => setShowMentalHealthModal(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-md font-semibold transition w-full md:w-auto text-center"
              >
                Book Mental Health Appointment
              </button>

              <button
                onClick={() => setShowRecoveryModal(true)}
                className="bg-white/85 hover:bg-white text-gray-900 px-8 py-3 rounded-md font-semibold transition w-full md:w-auto text-center"
              >
                Explore Recovery Programs →
              </button>
            </div>
          </div>
        </div>
      </section>

      {showMentalHealthModal && (
        <MentalHealthBookingModal onClose={() => setShowMentalHealthModal(false)} />
      )}

      {showRecoveryModal && (
        <RecoveryProgramsModal onClose={() => setShowRecoveryModal(false)} />
      )}
    </>
  );
}

function MentalHealthBookingModal({ onClose }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappNumber = "12156811972";
    const text = encodeURIComponent(
      `*New Mental Health Appointment Request*\n\n` +
      `I'm taking a positive and courageous step toward better mental health.\n\n` +
      `Name: ${name}\n` +
      `Phone: ${phone}\n` +
      `Email: ${email || "Not provided"}\n` +
      `Message:\n${message || "No additional details"}\n\n` +
      `Thank you for your compassionate support.`
    );

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${text}`;

    setSubmitted(true);
    setTimeout(() => {
      window.open(whatsappUrl, "_blank");
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
      setSubmitted(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-8 overflow-y-auto">
      <div className="relative w-full max-w-lg rounded-xl bg-white p-6 md:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-500 hover:text-gray-800 text-2xl"
        >
          ×
        </button>

        {submitted ? (
          <div className="text-center py-8 md:py-12">
            <div className="text-5xl md:text-6xl mb-4">🌟</div>
            <h2 className="text-xl md:text-2xl font-bold text-green-600 mb-4">
              Thank You – Your Request Is On Its Way!
            </h2>
            <p className="text-gray-700 text-sm md:text-base">
              You're taking a brave step. We'll respond with care very soon.
            </p>
          </div>
        ) : (
          <>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
              Book a Mental Health Appointment
            </h2>
            <p className="text-gray-600 mb-6 text-sm md:text-base">
              Share your details below for an instant WhatsApp reply.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
              <input
                type="text"
                placeholder="Full Name *"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-md border border-gray-300 px-4 py-2 md:py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="tel"
                placeholder="Phone Number *"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-md border border-gray-300 px-4 py-2 md:py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="email"
                placeholder="Email (optional)"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-md border border-gray-300 px-4 py-2 md:py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <textarea
                placeholder="Preferred service or message (e.g., psychiatric evaluation, child therapy)"
                rows="3"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-md border border-gray-300 px-4 py-2 md:py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 md:py-3 rounded-md transition flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.273.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.884 3.488"/>
                </svg>
                Send via WhatsApp
              </button>
            </form>

            <div className="mt-6 pt-4 border-t border-gray-200 text-center">
              <p className="text-sm text-gray-500 mb-2">Prefer email?</p>
              <p className="text-sm text-gray-700 mb-1">Send to:</p>
              <a
                href="mailto:winifred.ogbunamiri@osywin.com?subject=Mental%20Health%20Appointment%20Request&body=Hello%2C%0A%0AI%20would%20like%20to%20schedule%20a%20mental%20health%20appointment.%20Please%20contact%20me%20to%20discuss%20options.%0A%0AThank%20you."
                className="text-blue-600 hover:underline font-medium break-all text-sm"
              >
                winifred.ogbunamiri@osywin.com
              </a>
              <p className="text-xs text-gray-500 mt-2">
                Click to open email or copy address
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function RecoveryProgramsModal({ onClose }) {
  const recoveryWhatsappNumber = "12158682542";
  const formattedPhone = "+1 (215) 868-2542";

  const openWhatsApp = () => {
    const text = encodeURIComponent(
      `*Inquiry about Renewed Wellness & Recovery Services*\n\n` +
      `Hello, I'm ready to explore recovery options and take a hopeful step toward healing and renewal.\n\n` +
      `I'd like to learn more about your programs and how to get started. Thank you for providing a supportive path forward.`
    );
    window.open(`https://wa.me/${recoveryWhatsappNumber}?text=${text}`, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-8 overflow-y-auto">
      <div className="relative w-full max-w-4xl rounded-2xl bg-white shadow-2xl max-h-[90vh] overflow-y-auto p-6 md:p-8">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-500 hover:text-gray-800 text-2xl z-10"
        >
          ×
        </button>

        <h2 className="text-2xl md:text-4xl font-bold text-center text-gray-900 mb-4">
          Renewed Wellness & Recovery Services
        </h2>
        <p className="text-base md:text-xl text-center text-gray-700 italic mb-8 md:mb-12 max-w-3xl mx-auto">
          Holistic recovery and wellness programs empowering individuals to rebuild, heal, and sustain a meaningful life in recovery.
        </p>

        <div className="grid md:grid-cols-2 gap-6 md:gap-10">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 md:p-8 shadow-md hover:shadow-xl transition">
            <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-4">1</div>
            <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-3">
              Outpatient Substance Abuse Treatment
            </h3>
            <p className="text-gray-700 mb-4 text-sm md:text-base">
              Structured weekly counseling for recovery while maintaining work, school, or family responsibilities.
            </p>
            <ul className="space-y-2 text-gray-600 text-sm md:text-base">
              <li className="flex items-start"><span className="text-blue-600 mr-2">•</span> Individual addiction counseling</li>
              <li className="flex items-start"><span className="text-blue-600 mr-2">•</span> Recovery planning</li>
              <li className="flex items-start"><span className="text-blue-600 mr-2">•</span> Craving and trigger management</li>
              <li className="flex items-start"><span className="text-blue-600 mr-2">•</span> Substance-use education</li>
              <li className="flex items-start"><span className="text-blue-600 mr-2">•</span> Relapse-prevention strategies</li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-xl p-6 md:p-8 shadow-md hover:shadow-xl transition">
            <div className="text-4xl md:text-5xl font-bold text-teal-600 mb-4">2</div>
            <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-3">
              Intensive Outpatient Program (IOP)
            </h3>
            <p className="text-gray-700 mb-4 text-sm md:text-base">
              A deeper level of care offering structured support without residential treatment.
            </p>
            <ul className="space-y-2 text-gray-600 text-sm md:text-base">
              <li className="flex items-start"><span className="text-teal-600 mr-2">•</span> Multiple weekly group therapy sessions</li>
              <li className="flex items-start"><span className="text-teal-600 mr-2">•</span> Individual counseling</li>
              <li className="flex items-start"><span className="text-teal-600 mr-2">•</span> Family involvement and education</li>
              <li className="flex items-start"><span className="text-teal-600 mr-2">•</span> Peer recovery coaching</li>
              <li className="flex items-start"><span className="text-teal-600 mr-2">•</span> Optional urinalysis monitoring</li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 md:p-8 shadow-md hover:shadow-xl transition">
            <div className="text-4xl md:text-5xl font-bold text-green-600 mb-4">3</div>
            <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-3">
              Peer Recovery Support Services
            </h3>
            <p className="text-gray-700 mb-4 text-sm md:text-base">
              Certified peer specialists providing guidance through lived recovery experience.
            </p>
            <ul className="space-y-2 text-gray-600 text-sm md:text-base">
              <li className="flex items-start"><span className="text-green-600 mr-2">•</span> Recovery coaching</li>
              <li className="flex items-start"><span className="text-green-600 mr-2">•</span> Encouragement and accountability</li>
              <li className="flex items-start"><span className="text-green-600 mr-2">•</span> Goal-setting and planning</li>
              <li className="flex items-start"><span className="text-green-600 mr-2">•</span> Life-skills support</li>
              <li className="flex items-start"><span className="text-green-600 mr-2">•</span> Connection to community resources</li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 md:p-8 shadow-md hover:shadow-xl transition">
            <div className="text-4xl md:text-5xl font-bold text-purple-600 mb-4">4</div>
            <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-3">
              Life Skills & Wellness Development
            </h3>
            <p className="text-gray-700 mb-4 text-sm md:text-base">
              Programs designed to build independence, confidence, and healthy routines.
            </p>
            <ul className="space-y-2 text-gray-600 text-sm md:text-base">
              <li className="flex items-start"><span className="text-purple-600 mr-2">•</span> Time management</li>
              <li className="flex items-start"><span className="text-purple-600 mr-2">•</span> Employment readiness</li>
              <li className="flex items-start"><span className="text-purple-600 mr-2">•</span> Healthy boundaries</li>
              <li className="flex items-start"><span className="text-purple-600 mr-2">•</span> Emotional coping skills</li>
              <li className="flex items-start"><span className="text-purple-600 mr-2">•</span> Financial literacy</li>
              <li className="flex items-start"><span className="text-purple-600 mr-2">•</span> Self-care practices</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 md:mt-12 text-center">
          <p className="text-base md:text-lg text-gray-600 mb-2">
            Ready to begin your journey toward lasting recovery?
          </p>
          <p className="text-lg md:text-xl font-semibold text-gray-800 mb-4 md:mb-6">
            Reach us at <a href={`tel:${formattedPhone.replace(/\D/g, '')}`} className="text-blue-600 hover:underline">{formattedPhone}</a>
          </p>
          <button
            onClick={openWhatsApp}
            className="bg-green-600 hover:bg-green-700 text-white px-8 md:px-10 py-3 md:py-4 rounded-md font-semibold text-base md:text-lg transition inline-flex items-center gap-2 md:gap-3"
          >
            <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.273.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.884 3.488"/>
            </svg>
            Contact Us on WhatsApp
          </button>

          <div className="mt-6 pt-4 border-t border-gray-200 text-center">
            <p className="text-sm text-gray-500 mb-2">Prefer email?</p>
            <p className="text-sm text-gray-700 mb-1">Send to:</p>
            <a
              href="mailto:osita.ogbunamiri@osywin.com?subject=Inquiry%20About%20Recovery%20Programs&body=Hello%2C%0A%0AI%20am%20interested%20in%20learning%20more%20about%20your%20recovery%20programs.%0A%0AThank%20you."
              className="text-blue-600 hover:underline font-medium break-all text-sm"
            >
              osita.ogbunamiri@osywin.com
            </a>
            <p className="text-xs text-gray-500 mt-2">
              Click to open email or copy address
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
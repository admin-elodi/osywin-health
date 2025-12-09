// src/app/friends/page.jsx
import { Heart, Phone, Send } from "lucide-react";
import trees from "@/assets/images/palms.jpg";

export default function Friends() {
  return (
    <div className="pt-24 pb-32 bg-[#0a0a0a] text-white relative overflow-hidden">
      {/* Subtle palm background */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{ backgroundImage: `url(${trees})`, backgroundSize: "cover" }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 space-y-32">

        {/* Title – Warm, Proud, Eternal */}
        <div className="text-center space-y-8">
          <h1
            className="text-7xl md:text-9xl font-black tracking-widest text-white/95"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            FRIENDS
          </h1>
          <p className="text-2xl md:text-3xl italic text-white/70">
            Because in Udo, nobody walks alone.
          </p>
        </div>

        {/* Ashiri Monitor – Good News Only */}
        <section className="bg-white/10 backdrop-blur-3xl rounded-3xl p-10 border border-white/20 shadow-2xl">
          <h2 className="text-4xl font-bold text-center mb-10 text-green-400 tracking-wide">
            Ashiri Monitor
          </h2>
          <div className="space-y-7 text-lg md:text-xl">
            {[
              "Mama Ngozi paid school fees for 12 children this week",
              "Emeka in America just finished his younger brother’s house",
              "Chief Okorie donated new chairs to the town hall",
              "Sister Chioma visits the hospital every evening to pray with the sick"
            ].map((ashiri, i) => (
              <div key={i} className="flex items-start gap-4">
                <Heart className="w-6 h-6 text-red-400 mt-1 flex-shrink-0" />
                <p className="text-white/90">{ashiri}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href="https://wa.me/2347066064379?text=Ashiri%3A%20I%20get%20good%20news%20to%20share%20"
              className="inline-flex items-center gap-3 px-8 py-4 bg-green-600 hover:bg-green-500 rounded-full font-bold text-lg transition"
            >
              <Send size={24} />
              Send Ashiri
            </a>
          </div>
        </section>

        {/* Friend of the Week – Quiet Coronation */}
        <section className="bg-white/10 backdrop-blur-3xl rounded-3xl p-12 border border-amber-500/30 shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-amber-400">
            Friend of the Week
          </h2>

          <div className="max-w-md mx-auto text-center space-y-6">
            <div className="w-48 h-48 mx-auto rounded-full bg-gradient-to-br from-amber-400 to-yellow-600 p-2 shadow-xl">
              <div className="w-full h-full rounded-full bg-gray-300 border-4 border-dashed border-white/40" />
            </div>

            <div>
              <h3 className="text-4xl font-black">Chief (Mrs.) Chinyere Ume</h3>
              <p className="text-xl italic text-white/80 mt-4 max-w-lg mx-auto leading-relaxed">
                “She has been cooking for widows every Sunday for 7 years straight.”
              </p>
            </div>
          </div>
        </section>

        {/* Dial-a-Friend – Someone Is Always There */}
        <section className="bg-white/10 backdrop-blur-3xl rounded-3xl p-10 border border-cyan-500/30 shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-cyan-400 flex items-center justify-center gap-4">
            <Phone className="animate-pulse" size={36} />
            Dial-a-Friend
          </h2>
          <p className="text-center text-xl mb-8 text-white/80">
            Feeling low? Call a brother or sister right now.
          </p>

          <div className="text-center space-y-5 text-xl">
            <p>
              Pst. Emma –{" "}
              <a href="tel:+2348031234567" className="text-cyan-400 font-bold">0803-123-4567</a>
            </p>
            <p>
              Sis. Adaku –{" "}
              <a href="tel:+2347066064379" className="text-cyan-400 font-bold">0706-606-4379</a>
            </p>
          </div>
        </section>

        {/* Final Whisper – The Soul of Udo */}
        <div className="text-center">
          <p className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-amber-400 to-red-400 tracking-widest">
            ONE UDO. ONE LOVE.
          </p>
        </div>

      </div>
    </div>
  );
}
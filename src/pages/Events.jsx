// src/app/events/page.jsx
import { Calendar, MapPin, Clock, Users, Sparkles } from "lucide-react";
import trees from "@/assets/images/palms.jpg";

const upcomingEvents = [
  {
    date: "Sun 24 Nov",
    title: "Thanksgiving Service",
    location: "St. Michael’s Catholic Church, Udo",
    time: "9:00 AM",
    type: "church",
    highlight: "Harvest & Bazaar"
  },
  {
    date: "Wed 27 Nov",
    title: "Umuada Meeting",
    location: "Town Hall, Nkwo Udo",
    time: "4:00 PM",
    type: "community",
    highlight: "All daughters of Udo"
  },
  {
    date: "Fri 29 Nov",
    title: "Youth Hangout @ Friends Lounge",
    location: "Friends’ Lounge",
    time: "7:00 PM till late",
    type: "social",
    highlight: "Live band + pepper soup"
  },
  {
    date: "Sun 1 Dec",
    title: "Chief Mrs. Adaora’s Mother Burial",
    location: "Umuezeala Udo",
    time: "10:00 AM",
    type: "burial",
    highlight: "Final respect"
  },
  {
    date: "Sat 7 Dec",
    title: "Traditional Wedding: Opara × Okorie",
    location: "Okorie Compound, Umuofor",
    time: "11:00 AM",
    type: "wedding",
    highlight: "Igba Nkwụ"
  },
];

export default function Events() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: `url(${trees})`, backgroundSize: "cover" }} />

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-24 space-y-32">

        {/* Title – Regal and Warm */}
        <div className="text-center space-y-8">
          <h1 className="text-7xl md:text-9xl font-black tracking-widest" style={{ fontFamily: "Playfair Display, serif" }}>
            EVENTS
          </h1>
          <p className="text-2xl italic text-white/70">Wetin dey happen this week?</p>
        </div>

        {/* Today’s Highlight – The One Event Everyone Must Know */}
        <div className="bg-gradient-to-br from-purple-600 via-pink-600 to-red-600 p-1 rounded-3xl shadow-2xl">
          <div className="bg-black/95 backdrop-blur-3xl rounded-3xl p-12 text-center space-y-6 border border-white/20">
            <Sparkles className="w-16 h-16 mx-auto text-yellow-400 animate-pulse" />
            <p className="text-3xl font-bold">Today • Sunday 24 November</p>
            <p className="text-5xl font-black text-yellow-300">Thanksgiving & Harvest</p>
            <p className="text-xl text-white/90">St. Michael’s Catholic Church • 9 AM</p>
            <p className="text-lg text-white/70 italic">Come with your yams, goats, and dancing shoes</p>
          </div>
        </div>

        {/* This Week’s Calendar – Clean, Glass Cards */}
        <div className="space-y-10">
          {upcomingEvents.map((event, i) => (
            <div
              key={i}
              className="group bg-white/10 backdrop-blur-3xl rounded-3xl p-8 border border-white/10 hover:border-white/30 transition-all duration-500 hover:scale-[1.02]"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-4 text-lg">
                    <span className="font-bold text-amber-400">{event.date}</span>
                    {event.type === "wedding" && <span className="text-pink-400">♥</span>}
                    {event.type === "burial" && <span className="text-gray-400">✝</span>}
                    {event.type === "social" && <span className="text-green-400">♪</span>}
                  </div>
                  <h3 className="text-3xl font-bold">{event.title}</h3>
                  <div className="flex items-center gap-6 text-white/70 text-lg">
                    <span className="flex items-center gap-2">
                      <MapPin size={20} /> {event.location}
                    </span>
                    <span className="flex items-center gap-2">
                      <Clock size={20} /> {event.time}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-xl font-medium text-white/90">{event.highlight}</p>
                  {event.type === "social" && (
                    <a href="https://wa.me/2347066064379" className="inline-block mt-3 px-6 py-2 bg-green-600 rounded-full text-sm font-bold hover:bg-green-500">
                      Reserve Seat
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Submit New Event */}
        <div className="text-center">
          <a
            href="https://wa.me/2347066064379?text=New%20Event%3A%20"
            className="inline-flex items-center gap-4 px-14 py-7 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-2xl font-black tracking-wider hover:scale-105 transition shadow-2xl"
          >
            <Calendar size={36} />
            Add Event to Calendar
          </a>
          <p className="mt-4 text-white/60 text-lg">
            Wedding • Burial • Meeting • Thanksgiving • Party
          </p>
        </div>

        {/* Final Whisper */}
        <p className="text-center text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 tracking-widest">
          LIFE NO DEY END FOR MBAISE
        </p>
      </div>
    </div>
  );
}
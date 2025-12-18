// src/components/Programs.jsx
import React from "react";

const programs = [
  {
    title: "Outpatient Substance Abuse Treatment",
    description:
      "Structured weekly counseling for recovery while maintaining work, school, or family responsibilities.",
    features: [
      "Individual addiction counseling",
      "Recovery planning",
      "Craving and trigger management",
      "Substance-use education",
      "Relapse-prevention strategies",
    ],
  },
  {
    title: "Intensive Outpatient Program (IOP)",
    description:
      "Deeper level of care with more support without residential treatment.",
    features: [
      "Multiple weekly group therapy sessions",
      "Individual counseling",
      "Family support and education",
      "Peer recovery coaching",
      "Urinalysis monitoring (optional)",
    ],
  },
  {
    title: "Behavioral & Mental Health Counseling",
    description:
      "Professional services to manage emotional and psychological challenges.",
    features: [
      "Anxiety & stress",
      "Depression",
      "Trauma & PTSD",
      "Anger issues",
      "Emotional instability",
      "Life transitions",
    ],
  },
  {
    title: "Peer Recovery Support Services",
    description:
      "Certified peer specialists provide mentorship from lived experience.",
    features: [
      "Recovery coaching",
      "Encouragement and accountability",
      "Goal-setting and planning",
      "Life-skills support",
      "Connection to community resources",
    ],
  },
  {
    title: "Family Support & Education",
    description: "Support for families affected by addiction.",
    features: [
      "Family therapy",
      "Educational workshops",
      "Communication rebuilding",
      "Reconciliation and healing support",
      "Tools for supporting a loved one in recovery",
    ],
  },
  {
    title: "Life Skills & Wellness Development",
    description: "Build skills for healthy, independent lifestyle.",
    features: [
      "Time management",
      "Employment readiness",
      "Healthy boundaries",
      "Emotional coping skills",
      "Financial literacy",
      "Personal responsibility",
      "Self-care practices",
    ],
  },
  {
    title: "Prevention & Community Education Programs",
    description:
      "Partner with communities to promote prevention and awareness.",
    features: [
      "Substance-use prevention seminars",
      "Youth and teen drug-awareness workshops",
      "Workplace wellness & addiction training",
      "Faith-based recovery education",
    ],
  },
];

export default function Programs() {
  return (
    <section
      id="programs"
      className="w-full py-24 px-4 md:px-8 lg:px-16 bg-gradient-to-b from-slate-50 to-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-4xl font-semibold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent mb-6">
            OSYWIN Healthcare Services Limited
          </h2>
          <p className="text-xl md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Delivering comprehensive care through{" "}
            <span className="text-blue-600 font-light">
              WINN Psychiatry & Mental Health Services
            </span>{" "}
            and{" "}
            <span className="text-blue-600 font-light">
              Renewed Wellness & Recovery Services
            </span>
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div
              key={index}
              className="group bg-white/70 backdrop-blur-xl border border-slate-100/50 hover:border-blue-200/60 rounded-2xl p-8 h-full flex flex-col hover:-translate-y-2 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-100/50"
            >
              {/* Icon/Number */}
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                <span className="text-white font-medium text-lg">
                  {index + 1}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1 flex flex-col justify-between">
                <h3 className="text-2xl font-semibold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors duration-300 leading-tight">
                  {program.title}
                </h3>

                <p className="text-slate-600 mb-6 leading-relaxed text-lg flex-shrink-0">
                  {program.description}
                </p>

                <ul className="space-y-3 flex-1">
                  {program.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-start group-hover:text-slate-800 transition-colors"
                    >
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2.5 mr-3 flex-shrink-0 group-hover:scale-110 transition-transform" />
                      <span className="text-sm leading-relaxed">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

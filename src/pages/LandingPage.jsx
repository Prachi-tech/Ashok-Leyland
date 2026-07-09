import LoginCard from "../components/login/LoginCard";
import TemplateCard from "../components/template/TemplateCard";

import {
  HiChartBar,
  HiDocumentText,
  HiBolt,
} from "react-icons/hi2";

function LandingPage() {
  const features = [
    {
      icon: <HiChartBar className="text-4xl text-[#003B73]" />,
      title: "Production Tracking",
      description:
        "Monitor production records and manufacturing activities in real time.",
    },
    {
      icon: <HiDocumentText className="text-4xl text-[#003B73]" />,
      title: "Digital Templates",
      description:
        "Replace paper-based forms with secure digital production templates.",
    },
    {
      icon: <HiBolt className="text-4xl text-[#003B73]" />,
      title: "Fast & Efficient",
      description:
        "Improve operational efficiency through a centralized management portal.",
    },
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-slate-100">
        <div className="container-custom py-20">

         <div className="text-center max-w-6xl mx-auto px-4">

            <span className="inline-block bg-blue-100 text-[#003B73] px-4 py-2 rounded-full font-semibold mb-6">
              Ashok Leyland Digital Manufacturing
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight leading-[1.1] text-slate-800">
                Production Management{" "}
                <span className="text-[#003B73]">System</span>
            </h1>

            <p className="mt-8 text-lg text-slate-600 leading-8">
              Streamline production records, quality inspections,
              maintenance reports and manufacturing workflows
              using one unified enterprise platform.
            </p>

          </div>

          {/* Cards */}
          <div className="grid lg:grid-cols-2 gap-10 mt-20">
            <LoginCard />
            <TemplateCard />
          </div>

        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">

        <div className="container-custom">

          <div className="text-center mb-14">

            <h2 className="text-4xl font-bold text-[#003B73]">
              Why Choose This System?
            </h2>

            <p className="mt-4 text-slate-600">
              Built for modern production management and industrial operations.
            </p>

          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-white rounded-3xl border border-slate-200 shadow-lg p-8 text-center hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
              >
                <div className="flex justify-center mb-6">
                  {feature.icon}
                </div>

                <h3 className="text-xl font-bold text-slate-800">
                  {feature.title}
                </h3>

                <p className="mt-4 text-slate-600 leading-7">
                  {feature.description}
                </p>
              </div>
            ))}

          </div>

        </div>

      </section>
    </main>
  );
}

export default LandingPage;
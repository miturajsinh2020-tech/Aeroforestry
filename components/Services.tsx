import React from 'react';
import { Scan, CloudRain, Trees, BarChart3, Bot, Sprout } from 'lucide-react';

const services = [
  {
    icon: <Scan className="w-6 h-6 text-sky-500" />,
    title: "Aerial Mapping",
    description: "High-fidelity multispectral imaging to detect crop stress before it becomes visible to the human eye.",
    color: "bg-sky-50"
  },
  {
    icon: <Bot className="w-6 h-6 text-emerald-500" />,
    title: "AeroAI Advisor",
    description: "Gemini-powered insights that analyze historical data and real-time conditions to suggest planting schedules.",
    color: "bg-emerald-50"
  },
  {
    icon: <CloudRain className="w-6 h-6 text-indigo-500" />,
    title: "Precision Irrigation",
    description: "Targeted water delivery systems integrated with soil moisture sensors to reduce waste by up to 50%.",
    color: "bg-indigo-50"
  },
  {
    icon: <Trees className="w-6 h-6 text-teal-500" />,
    title: "Forestry Management",
    description: "Automated tree counting, species classification, and biomass estimation for sustainable timber.",
    color: "bg-teal-50"
  },
  {
    icon: <Sprout className="w-6 h-6 text-green-600" />,
    title: "Soil Health",
    description: "Deep analytics on N-P-K levels, pH balance, and organic matter content for regenerative farming.",
    color: "bg-green-50"
  },
  {
    icon: <BarChart3 className="w-6 h-6 text-blue-500" />,
    title: "Carbon Credits",
    description: "Verified carbon sequestration data tracking to help you monetize your sustainable practices.",
    color: "bg-blue-50"
  }
];

const Services: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base font-semibold text-emerald-600 uppercase tracking-wide">Our Technology</h2>
          <p className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Intelligence for every acre
          </p>
          <p className="mt-4 max-w-2xl text-xl text-slate-500 mx-auto">
            We combine aerospace engineering with agronomy to deliver actionable data.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group p-8 rounded-2xl bg-white border border-slate-100 hover:border-emerald-100 shadow-sm hover:shadow-xl hover:shadow-emerald-900/5 transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-emerald-700 transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
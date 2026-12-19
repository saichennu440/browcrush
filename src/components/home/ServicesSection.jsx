import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';

const services = [
  {
    id: 1,
    title: 'Microblading',
    image: './home page/Microblading.jpg',
    description: 'Hair-stroke technique for fuller, natural-looking brows that lasts 18-24 months.',
    features: ['Natural Hair Strokes', '2 Sessions Included', '18-24 Months Duration'],
  },
  {
    id: 2,
    title: 'Lip Blush',
    image: './home page/Lip Blush.jpg',
    description: 'Adds a soft wash of color, enhancing lip shape and fullness while keeping a natural look.',
    features: ['Color Enhancement', 'Shape Definition', '36-48 Months Duration'],
  },
  {
    id: 3,
    title: 'Ombre Brows',
    image: './home page/Ombre Brows.jpg',
    description: 'Soft, powdery effect for a defined look that lasts 30-36 months.',
    features: ['Powdery Finish', 'Defined Shape', '30-36 Months Duration'],
  },
  {
    id: 4,
    title: 'Lash Extensions',
    image: './home page/Lash Extensions.jpg',
    description: 'Classic, Hybrid, or Volume lash extensions for stunning, long-lasting lashes.',
    features: ['Multiple Styles', 'Natural to Dramatic', '4-6 Weeks Duration'],
  },
  // {
  //   id: 5,
  //   title: 'Hydrafacial',
  //   image: './home page/Hydrafacial.jpg',
  //   description: 'Deep cleansing facial for glass-skin vibes under 90 minutes.',
  //   features: ['Deep Cleansing', 'Instant Glow', 'No Downtime'],
  // },
  {
    id: 6,
    title: 'Combination Brows',
    image: './home page/Combinationbrows.jpg',
    description: 'A blend of hair strokes and shading for a customized brow look.',
    features: ['Hair Strokes', 'Shading', '30-36 Months Duration'],
  },
  {
    id: 7,
    title: 'Nano Brows',
    image: './home page/Nanobrows.jpg',
    description: 'Ultra-fine hair strokes created with a machine.',
    features: ['Ultra-Fine Strokes', 'Machine-Created', '24-30 Months Duration'],
  },
];

const team = [
  {
    name: 'Pravallika Dudhi',
    designation: 'Founder & Lead PMU Artist',
    image: '/about_page/team1.png',
  },
  {
    name: 'Rani Bhumanarar',
    designation: 'PMU Artist & Skin Expert',
    image: '/about_page/team2.png',
  },
  {
    name: 'Lakshmi Tiruwa',
    designation: 'PMU Artist & Studio Manager',
    image: '/about_page/team3.png',
  },
];

export default function ServicesSection() {
  const [activeService, setActiveService] = useState(0);
  const service = services[activeService];

  return (
    <section className="py-2 bg-gradient-to-b from-white to-[#f5f0e8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-[#1a1a1a]">
            Transform Your Look <span className="text-[#d4a547]">with</span>
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Professional semi-permanent makeup and beauty services to enhance your natural features.
          </p>
        </motion.div>

        <div className="grid min-w-0 lg:grid-cols-2 gap-12 items-start">
          <motion.div
            key={activeService}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl shadow-xl overflow-hidden"
          >
            <div className="relative">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-80 object-cover"
              />
              <div className="absolute top-4 right-4 bg-[#1a1a1a]/90 backdrop-blur-sm rounded-full px-4 py-2">
                <span className="text-4xl font-bold text-[#d4a547]/50">0{activeService + 1}</span>
              </div>
            </div>
            <div className="p-5 sm:p-8">
              <h3 className="text-2xl font-bold text-[#1a1a1a]">{service.title}</h3>
              <p className="mt-4 text-gray-600">{service.description}</p>
              <ul className="mt-6 space-y-3">
                {service.features.map(feature => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-[#d4a547]/10 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-[#d4a547]" aria-hidden="true" />
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-[#e9ddc7] pt-6">
                {/* <h4 className="font-semibold text-[#1a1a1a]">Meet our team</h4> */}
                <ul className="mt-4 grid grid-cols-1 gap-4 min-[440px]:grid-cols-3">
                  {team.map(member => (
                    <li
                      key={member.name}
                      className="flex min-w-0 items-center gap-3 min-[440px]:flex-col min-[440px]:gap-2 min-[440px]:text-center"
                    >
                      <img
                        src={member.image}
                        alt=""
                        width={64}
                        height={64}
                        loading="lazy"
                        decoding="async"
                        className="h-14 w-14 shrink-0 rounded-full border-2 border-[#d4a547] bg-[#f5f0e8] object-cover object-top sm:h-16 sm:w-16"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold leading-snug text-[#1a1a1a]">{member.name}</p>
                        <p className="mt-0.5 text-xs leading-snug text-gray-600">{member.designation}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          <div className="flex min-w-0 gap-4 overflow-x-auto pb-4 lg:flex-wrap lg:overflow-visible">
            {services.map((item, index) => (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setActiveService(index)}
                aria-pressed={activeService === index}
                className={`relative flex-shrink-0 w-40 lg:w-44 cursor-pointer group transition-all duration-300 text-left rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4a547] ${
                  activeService === index ? 'scale-105' : 'hover:scale-105'
                }`}
              >
                <span className="relative block h-64 rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src={item.image}
                    alt=""
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/80 to-transparent" />
                  <span className={`absolute top-4 right-4 w-10 h-10 bg-[#d4a547] rounded-full flex items-center justify-center transform transition-all duration-300 ${
                    activeService === index ? 'opacity-100 scale-100' : 'opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100'
                  }`}>
                    <ArrowUpRight className="w-5 h-5 text-[#1a1a1a]" aria-hidden="true" />
                  </span>
                  <span className="absolute bottom-0 left-0 right-0 p-4">
                    <span className="block text-white font-semibold text-sm" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
                      {item.title}
                    </span>
                  </span>
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Link
            to={createPageUrl('Services')}
            className="inline-flex items-center gap-2 bg-[#1a1a1a] text-[#d4a547] px-8 py-4 rounded-full font-medium hover:bg-[#2a2a2a] transition-colors"
          >
            View All Services
            <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

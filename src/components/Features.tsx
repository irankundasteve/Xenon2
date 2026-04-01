import { motion } from "motion/react";
import { ArrowUpRight, ShieldCheck, Zap, BarChart3, Globe } from "lucide-react";

export default function Features() {
  const benefits = [
    "Personalized Financial Coaching",
    "Competitive Interest Rates",
    "Seamless Digital Integration",
    "Dedicated Business Support"
  ];

  const features = [
    {
      title: "Expert Advice and Support",
      description: "Our team of seasoned financial experts is here to guide you through every step of your business journey.",
      icon: ShieldCheck,
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600",
      size: "large"
    },
    {
      title: "Wide Range of Loan Products",
      description: "From startup capital to expansion loans, we have the right product for your needs.",
      icon: Zap,
      size: "small"
    },
    {
      title: "Real-time Analytics",
      description: "Track your business growth with our advanced dashboard and reporting tools.",
      icon: BarChart3,
      size: "small"
    },
    {
      title: "Global Reach",
      description: "Expand your business internationally with our cross-border payment solutions.",
      icon: Globe,
      size: "medium"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-12 gap-12 mb-20">
          {/* Left: Numbered Benefits */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-dark-navy text-white p-10 rounded-[40px] h-full"
            >
              <h2 className="text-3xl font-display mb-8">Why Choose <span className="text-neon-green">Xenon</span>?</h2>
              <div className="space-y-8">
                {benefits.map((benefit, idx) => (
                  <div key={idx} className="flex gap-6 items-start group cursor-default">
                    <span className="text-neon-green font-display text-2xl opacity-40 group-hover:opacity-100 transition-opacity">0{idx + 1}</span>
                    <div className="border-b border-white/10 pb-4 flex-1 flex justify-between items-center">
                      <span className="text-lg font-medium">{benefit}</span>
                      <ArrowUpRight size={20} className="text-neon-green opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Features Grid */}
          <div className="lg:col-span-7 grid md:grid-cols-2 gap-6">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className={`p-8 rounded-[40px] border border-gray-100 pill-shadow hover:border-neon-green/30 transition-all group ${
                  feature.size === 'large' ? 'md:col-span-2 bg-gray-50' : ''
                }`}
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-white rounded-2xl pill-shadow text-neon-green group-hover:bg-neon-green group-hover:text-dark-navy transition-colors">
                    <feature.icon size={24} />
                  </div>
                  <ArrowUpRight size={20} className="text-gray-300 group-hover:text-neon-green transition-colors" />
                </div>
                <h3 className="text-xl font-display mb-3">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">{feature.description}</p>
                {feature.image && (
                  <div className="rounded-3xl overflow-hidden aspect-video">
                    <img src={feature.image} alt={feature.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { motion } from "motion/react";
import { CheckCircle2, Users } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 bg-dark-navy text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h1 className="text-5xl md:text-7xl font-display leading-[1.1] mb-6">
            Unlock Your Business <br />
            <span className="text-neon-green italic">Potential</span> with <br />
            Xenon Bank
          </h1>
          <p className="text-gray-400 text-lg md:text-xl mb-8 max-w-lg leading-relaxed">
            Empowering entrepreneurs with flexible financial solutions, expert guidance, and a community built for growth.
          </p>
          
          <ul className="space-y-4 mb-10">
            {["Flexible Loan Products", "Expert Business Support", "24/7 Digital Banking"].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm md:text-base font-medium">
                <CheckCircle2 className="text-neon-green" size={20} />
                {item}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-4">
            <button className="bg-neon-green text-dark-navy px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform pill-shadow">
              APPLY NOW
            </button>
            <button className="border border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/5 transition-colors">
              LEARN MORE
            </button>
          </div>
        </motion.div>

        {/* Right Content - Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-[4/5] md:aspect-square rounded-t-[120px] rounded-b-[40px] overflow-hidden border-4 border-white/10">
            <img 
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=1000" 
              alt="Professional Business" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Floating Stat Card */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            viewport={{ once: true }}
            className="absolute -bottom-6 -left-6 md:-left-12 bg-white text-dark-navy p-6 rounded-[32px] pill-shadow flex items-center gap-4"
          >
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-gray-200">
                  <img 
                    src={`https://i.pravatar.cc/150?u=${i}`} 
                    alt="User" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 font-bold text-lg">
                <Users size={18} className="text-neon-green" />
                12M+
              </div>
              <div className="text-xs text-gray-500 font-medium uppercase tracking-wider">Active Users</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

import { motion } from "motion/react";
import { Star } from "lucide-react";

export default function SocialImpact() {
  const testimonials = [
    { name: "Sarah J.", role: "Tech Founder", text: "Xenon Bank understood my vision when others didn't. Their expansion loan was a game-changer.", avatar: "https://i.pravatar.cc/150?u=11" },
    { name: "Michael R.", role: "Retail Owner", text: "The digital tools are incredibly intuitive. I save hours every week on my business accounting.", avatar: "https://i.pravatar.cc/150?u=12" },
    { name: "Elena D.", role: "Creative Director", text: "Expert advice that actually makes sense. They're more than a bank; they're a growth partner.", avatar: "https://i.pravatar.cc/150?u=13" },
  ];

  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1 bg-white px-4 py-2 rounded-full pill-shadow mb-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} size={14} className="fill-neon-green text-neon-green" />
            ))}
            <span className="text-xs font-bold ml-2 text-dark-navy">4.9/5 RATING</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-display mb-6">Our Positive <span className="neon-italic">Social Impact</span></h2>
          <p className="text-gray-500 max-w-2xl mx-auto">We're committed to fostering a diverse and inclusive business ecosystem where everyone has the opportunity to thrive.</p>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-12 no-scrollbar snap-x">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              className="min-w-[320px] md:min-w-[400px] bg-white p-10 rounded-[40px] pill-shadow snap-center"
              whileHover={{ y: -10 }}
            >
              <p className="text-lg text-gray-600 italic mb-8 leading-relaxed">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                <div>
                  <div className="font-bold text-dark-navy">{t.name}</div>
                  <div className="text-xs text-gray-400 font-medium uppercase tracking-wider">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-neon-green w-6' : 'bg-gray-200'} transition-all`} />
          ))}
        </div>
      </div>
    </section>
  );
}

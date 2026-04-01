import { motion } from "motion/react";
import { Play, ChevronLeft, ChevronRight } from "lucide-react";

export default function RealStories() {
  const stories = [
    { title: "Scaling a Sustainable Fashion Brand", author: "Emma Watson", image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800" },
    { title: "From Garage Startup to Global Tech", author: "David Chen", image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800" },
    { title: "Revitalizing Local Communities", author: "Marcus Thorne", image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800" },
  ];

  return (
    <section className="py-24 bg-dark-navy text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-display mb-4">Real Stories, <span className="neon-italic">Real Results</span></h2>
            <p className="text-gray-400 max-w-xl">See how Xenon Bank has helped businesses across the globe reach new heights of success.</p>
          </div>
          <div className="flex gap-4">
            <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
              <ChevronLeft size={24} />
            </button>
            <button className="w-12 h-12 rounded-full bg-neon-green text-dark-navy flex items-center justify-center hover:scale-105 transition-transform">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {stories.map((story, idx) => (
            <motion.div
              key={idx}
              className="group cursor-pointer"
              whileHover={{ y: -10 }}
            >
              <div className="relative aspect-[3/4] rounded-[40px] overflow-hidden mb-6">
                <img src={story.image} alt={story.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-navy/80 via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-16 h-16 rounded-full bg-neon-green text-dark-navy flex items-center justify-center pill-shadow">
                    <Play size={24} fill="currentColor" />
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-display mb-2 group-hover:text-neon-green transition-colors">{story.title}</h3>
              <div className="text-sm text-gray-400 font-medium uppercase tracking-wider">{story.author}</div>
            </motion.div>
          ))}
        </div>

        {/* Simple Lead Form */}
        <div className="mt-24 bg-white/5 p-10 md:p-16 rounded-[60px] border border-white/10 text-center">
          <h3 className="text-3xl md:text-4xl font-display mb-8">Ready to start your <span className="text-neon-green">journey</span>?</h3>
          <div className="max-w-md mx-auto flex flex-col md:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 bg-white/10 border border-white/10 rounded-full px-6 py-4 focus:outline-none focus:border-neon-green transition-colors"
            />
            <button className="bg-neon-green text-dark-navy px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform pill-shadow">
              APPLY NOW
            </button>
          </div>
          <p className="mt-6 text-xs text-gray-500">By clicking Apply Now, you agree to our Terms of Service and Privacy Policy.</p>
        </div>
      </div>
    </section>
  );
}

import { motion } from "motion/react";

export default function TrustBar() {
  const awards = [
    { name: "Forbes", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Forbes_logo.svg/2560px-Forbes_logo.svg.png" },
    { name: "G2", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/G2_Crowd_logo.svg/1200px-G2_Crowd_logo.svg.png" },
    { name: "TechCrunch", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/TechCrunch_logo.svg/1200px-TechCrunch_logo.svg.png" },
    { name: "Bloomberg", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Bloomberg_L.P._logo.svg/2560px-Bloomberg_L.P._logo.svg.png" },
  ];

  return (
    <section className="bg-dark-navy py-12 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 opacity-50 grayscale hover:grayscale-0 transition-all">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">Awards & Recognition</div>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {awards.map((award) => (
              <img 
                key={award.name}
                src={award.logo} 
                alt={award.name} 
                className="h-6 md:h-8 w-auto object-contain brightness-0 invert"
                referrerPolicy="no-referrer"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

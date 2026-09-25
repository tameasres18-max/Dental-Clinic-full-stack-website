import { FaCode, FaGithub, FaHeart, FaRocket } from "react-icons/fa6";
import { stats } from "../data/siteData.js";

const statIcons = [FaRocket, FaHeart, FaCode, FaGithub];

export default function Stats() {
  return (
    <section className="py-16 lg:py-24">
      <div className="section-shell">
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-r from-accent-pink via-accent-violet to-sky-500 p-[1px] shadow-2xl shadow-fuchsia-900/30">
          <div className="grid gap-0 rounded-[2rem] bg-[#090b16] px-6 py-8 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((item, index) => {
              const Icon = statIcons[index];

              return (
                <div key={item.label} className="flex items-center gap-4 px-4 py-4 xl:justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-fuchsia-300">
                    <Icon />
                  </div>
                  <div>
                    <p className="font-display text-3xl font-bold text-white">{item.value}</p>
                    <p className="text-sm text-slate-400">{item.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

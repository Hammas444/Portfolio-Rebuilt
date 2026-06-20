import React from 'react';

const EditorialHeader: React.FC = () => {
  return (
    <header className="max-w-4xl mx-auto px-6 pt-32 pb-20 border-b border-slate-100">
      <div className="flex flex-col md:flex-row justify-between items-end gap-12">



       {/* Left: Clean Portrait */}
{/* 🛠️ FIX: Added 'w-fit mx-auto md:mx-0' to center the entire block on mobile screens */}
<div className="relative group shrink-0 w-fit mx-auto md:mx-0">
  <div className="w-48 h-64 md:w-56 md:h-72 bg-slate-100 rounded-2xl overflow-hidden transition-all duration-500 shadow-2xl shadow-slate-200">
    <img src="/HammasProfile.jpg" className="w-full h-full object-cover" alt="Hammas Sheikh Profile" />
  </div>
  
  {/* Decorative tag */}
  <div className="absolute -bottom-4 -left-4 -rotate-1 bg-[#4BB8FA] text-white px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest shadow-xl">
    Software Engineer
  </div>
</div>


        {/* Right: Large Bold Title */}
        <div className="max-w-xl">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-slate-900 leading-[0.85]">
           M. Hammas <br /> Sheikh
          </h1>
          <p className="mt-10 text-xl text-slate-400 font-light leading-relaxed">
            I build web apps . AI enthusiast . Learning new things .
          </p>
        </div>

        


      </div>
    </header>
  );
};

export default EditorialHeader;
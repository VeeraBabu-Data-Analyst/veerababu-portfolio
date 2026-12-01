const Education = () => {
  return (
    <section
      id="education"
      className="bg-slate-950 text-white px-6 md:px-12 lg:px-20 py-16 md:py-20 border-t border-slate-900"
    >
      <div className="max-w-5xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-12 md:mb-14">
          <p className="text-cyan-400 text-sm md:text-base font-semibold tracking-[0.2em] uppercase mb-3">
            EDUCATION
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Academic Background
          </h2>

          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto">
            Undergraduate foundation in Computer Science and quantitative problem solving.
          </p>
        </div>

        {/* Education Card */}
        <div className="bg-slate-900 border border-slate-800 hover:border-cyan-400 transition-all duration-300 rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white">
                Bachelor of Science (B.Sc.) in Computer Science
              </h3>
              <p className="text-cyan-400 text-lg font-medium mt-1">
                Sri ABN &amp; PRR College of Science
              </p>
            </div>

            <div className="md:text-right">
              <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold border border-cyan-500/40 bg-cyan-500/10 text-cyan-400">
                Aug 2020 – Aug 2023
              </span>
              <p className="text-slate-400 text-sm mt-2">
                West Godavari, Andhra Pradesh • Grade: B+
              </p>
            </div>
          </div>

          <p className="text-slate-300 text-sm md:text-base leading-relaxed mt-4">
            Built a strong foundation in programming fundamentals, database concepts,
            data structures, and analytical reasoning—supporting current work in
            data-driven claims analysis and transition into Data Analytics.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Education;

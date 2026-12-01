const Experience = () => {
  const highlights = [
    {
      title: "Claims & Edit-Rule Analysis",
      detail:
        "Analyze high-volume US Healthcare claims, adjudication edit rules, and payment anomalies within Payment Integrity (PI) workflows to ensure accuracy and reduce false-positive flags."
    },
    {
      title: "KPI & WIP Operational Reporting",
      detail:
        "Track and report daily Work-in-Progress (WIP) volumes, aging trends, and SLA compliance in Microsoft Excel to keep team delivery consistently on target."
    },
    {
      title: "Process Innovation (2x Bright Idea)",
      detail:
        "Identified frontline edit-rule patterns and submitted actionable improvement proposals that reduced false-positive claim edits and improved adjudication speed."
    }
  ];

  const kpis = [
    { value: "118.86%", label: "Peak Efficiency" },
    { value: "100%", label: "Internal & External Quality" },
    { value: "10x", label: "Bravo! Diamond Awards" },
    { value: "2x", label: "Bright Idea Honors" }
  ];

  const tags = [
    "Healthcare Payment Integrity",
    "Claims Analysis",
    "Root Cause Analysis",
    "Microsoft Excel",
    "WIP & SLA Reporting",
    "Process Optimization"
  ];

  return (
    <section
      id="experience"
      className="bg-slate-950 text-white px-6 md:px-12 lg:px-20 py-20"
    >
      <div className="max-w-5xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-12 md:mb-14">
          <p className="text-cyan-400 text-sm md:text-base font-semibold tracking-[0.2em] uppercase mb-3">
            EXPERIENCE
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Professional Journey
          </h2>

          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto">
            Delivering operational precision, claims root-cause analysis, and
            data-driven process improvements in US Healthcare.
          </p>
        </div>

        {/* Full-Width Spotlight Card */}
        <div className="relative bg-slate-900 border border-slate-800 hover:border-cyan-400/70 transition-all duration-300 rounded-2xl p-6 sm:p-8 md:p-10 shadow-xl overflow-hidden">
          {/* Top Accent Bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-sky-500 to-cyan-400"></div>

          {/* Role Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-slate-800">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 mb-3">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                CURRENT ROLE
              </div>

              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                Claim Associate
              </h3>

              <p className="text-cyan-400 text-lg md:text-xl font-medium mt-1">
                Optum (UnitedHealth Group)
              </p>
            </div>

            <div className="md:text-right">
              <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold border border-slate-700 bg-slate-800/80 text-slate-200">
                August 2024 – Present
              </span>
              <p className="text-slate-400 text-sm mt-2">
                Payment Integrity (PI) • Hyderabad, India
              </p>
            </div>
          </div>

          {/* KPI Highlight Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 my-7">
            {kpis.map((kpi, idx) => (
              <div
                key={idx}
                className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 text-center"
              >
                <p className="text-2xl sm:text-3xl font-bold text-cyan-400">
                  {kpi.value}
                </p>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  {kpi.label}
                </p>
              </div>
            ))}
          </div>

          {/* Structured Responsibility Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-7">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="bg-slate-950/50 border border-slate-800/90 rounded-xl p-5"
              >
                <h4 className="text-white font-semibold text-base mb-2 flex items-center gap-2">
                  <span className="text-cyan-400">▸</span>
                  {item.title}
                </h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Skill Tags */}
          <div className="flex flex-wrap gap-2 pt-2">
            {tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium border border-cyan-500/30 bg-cyan-500/10 text-cyan-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Experience;

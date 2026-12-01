const Skills = () => {
  const skillGroups = [
    {
      title: "Data Analysis & Spreadsheets",
      icon: "📊",
      skills: [
        "Microsoft Excel",
        "XLOOKUP & INDEX/MATCH",
        "Pivot Tables",
        "Power Query",
        "Data Cleaning",
        "KPI Reporting"
      ]
    },
    {
      title: "Databases & Querying",
      icon: "🗄️",
      skills: [
        "SQL",
        "Joins & Subqueries",
        "CTEs",
        "Window Functions",
        "Data Validation"
      ]
    },
    {
      title: "Business Intelligence & Viz",
      icon: "📈",
      skills: [
        "Microsoft Power BI",
        "DAX",
        "Interactive Dashboards",
        "Data Storytelling"
      ]
    },
    {
      title: "Programming & Libraries",
      icon: "🐍",
      skills: [
        "Python",
        "Pandas",
        "NumPy",
        "Matplotlib",
        "Exploratory Data Analysis"
      ]
    },
    {
      title: "Domain & Tools",
      icon: "🏥",
      skills: [
        "Healthcare Payment Integrity",
        "Claims Analysis",
        "Root Cause Analysis",
        "Git",
        "GitHub"
      ]
    }
  ];

  return (
    <section
      id="skills"
      className="py-24 px-6 md:px-12 lg:px-20 bg-slate-950"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-10 md:mb-14">
          <p className="text-cyan-400 font-semibold tracking-widest uppercase">
            Skills
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
            Analytics &amp; Technical Toolkit
          </h2>

          <p className="text-slate-400 max-w-2xl mx-auto mt-5 text-lg">
            Tools and domain skills I use for claims analysis, data cleaning,
            reporting, and business intelligence.
          </p>
        </div>

        {/* Skill Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {skillGroups.map((group, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5 md:p-7 hover:border-cyan-400 transition-all duration-300 hover:-translate-y-1"
            >

              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">
                  {group.icon}
                </span>

                <h3 className="text-xl font-bold text-white">
                  {group.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-2 rounded-lg bg-slate-800 text-slate-300 text-sm border border-slate-700 hover:border-cyan-400 hover:text-cyan-400 transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Skills;

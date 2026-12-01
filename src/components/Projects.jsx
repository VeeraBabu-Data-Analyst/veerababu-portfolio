const Projects = () => {
  const projects = [
    {
      status: "IN PROGRESS • EXCEL & POWER BI",
      title: "Healthcare Claims & Denial KPI Dashboard",
      description:
        "Interactive operational dashboard analyzing synthetic healthcare claim edit patterns, turnaround times (TAT), and false-positive trends to surface actionable process improvements.",
      technologies: [
        "Microsoft Excel",
        "Power Query",
        "Pivot Tables",
        "Power BI",
        "DAX",
        "Healthcare Analytics",
      ],
      github:
        "https://github.com/VeeraBabu-Data-Analyst",
    },

    {
      status: "ROADMAP • SQL",
      title: "Payment Integrity Claims Audit & Anomaly Queries",
      description:
        "SQL analytics project using joins, CTEs, and window functions on public/synthetic claims datasets to detect duplicate billing, provider outliers, and edit-rule hit rates.",
      technologies: [
        "SQL",
        "CTEs",
        "Window Functions",
        "Data Cleaning",
        "Root Cause Analysis",
      ],
      github:
        "https://github.com/VeeraBabu-Data-Analyst",
    },

    {
      status: "ROADMAP • PYTHON",
      title: "Healthcare Claims Exploratory Data Analysis",
      description:
        "End-to-end data cleaning, statistical profiling, and visual trend analysis of healthcare claim volumes and rejection categories using Python data libraries.",
      technologies: [
        "Python",
        "Pandas",
        "NumPy",
        "Matplotlib",
        "EDA",
      ],
      github:
        "https://github.com/VeeraBabu-Data-Analyst",
    },
  ];

  return (
    <section
      id="projects"
      className="w-full max-w-full overflow-x-hidden bg-slate-950 py-24 px-4 sm:px-6 md:px-12 lg:px-16"
    >
      <div className="w-full max-w-7xl mx-auto min-w-0">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 font-semibold tracking-widest uppercase">
            Portfolio &amp; Roadmap
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
            Data Analytics Projects
          </h2>

          <p className="text-slate-400 max-w-2xl mx-auto mt-5 text-lg leading-8">
            Domain-focused analytics projects in Excel, SQL, Power BI, and Python
            building toward my May 2027 Data Analyst transition.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid w-full max-w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="min-w-0 w-full max-w-full overflow-hidden bg-slate-900 border border-slate-800 rounded-2xl p-6
                         hover:border-cyan-400
                         hover:-translate-y-1
                         transition-all duration-300
                         flex flex-col"
            >

              {/* Project Status */}
              <div className="text-cyan-400 text-xs font-semibold tracking-wider mb-4">
                {project.status}
              </div>

              {/* Title */}
              <h3 className="text-xl md:text-2xl font-bold text-white mb-4 break-words">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-slate-400 leading-7 mb-6 break-words">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mb-7 min-w-0">
                {project.technologies.map((technology, techIndex) => (
                  <span
                    key={techIndex}
                    className="max-w-full px-3 py-1.5 rounded-lg
                               bg-slate-800
                               border border-slate-700
                               text-slate-300
                               text-sm
                               break-words
                               hover:border-cyan-400
                               hover:text-cyan-400
                               transition"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              {/* GitHub Button */}
              <div className="mt-auto pt-2">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center
                             px-5 py-2.5
                             rounded-lg
                             border border-cyan-400
                             text-cyan-400
                             font-medium
                             hover:bg-cyan-400
                             hover:text-slate-950
                             transition"
                >
                  View on GitHub →
                </a>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Projects;

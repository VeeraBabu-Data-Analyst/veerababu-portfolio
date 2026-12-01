function About() {
  return (
    <section id="about" className="py-24 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="max-w-3xl">

          <p className="text-sky-400 font-semibold uppercase tracking-wider mb-3">
            About Me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Turning healthcare claims data into actionable insights
          </h2>

          <p className="text-lg text-slate-300 leading-relaxed mb-6">
            I'm Paidikondala Veera Babu, a Claim Associate at Optum (UnitedHealth Group)
            with 2+ years of hands-on experience in US Healthcare Payment Integrity (PI)
            and Claims Analysis, transitioning into a Data Analyst role by May 2027.
          </p>

          <p className="text-lg text-slate-400 leading-relaxed">
            Recognized with 10 UnitedHealth Group Bravo! Diamond Awards (2024–2026) —
            including honors for 118.86% operational efficiency, 100% internal &amp; external
            quality, and 2x Bright Idea process improvements — I combine domain expertise
            with Microsoft Excel, SQL, Power BI, and Python to solve operational problems.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-12">

          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
            <h3 className="text-xl font-semibold mb-3 text-white">
              🏥 Payment Integrity
            </h3>
            <p className="text-slate-400">
              US Healthcare claims analysis, edit-rule validation, false-positive
              reduction, and daily Work-in-Progress (WIP) tracking.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
            <h3 className="text-xl font-semibold mb-3 text-white">
              📊 Data Analytics
            </h3>
            <p className="text-slate-400">
              Data cleaning, KPI reporting, and dashboard storytelling using
              Microsoft Excel, SQL, Power BI, and Python.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
            <h3 className="text-xl font-semibold mb-3 text-white">
              🏆 Proven Execution
            </h3>
            <p className="text-slate-400">
              10x Bravo! Diamond Awardee with 118.86% efficiency, 100% quality
              compliance, and frontline root-cause process improvements.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;

export default function ExperienceSection() {
  const experiences = [
    {
      title: "Research Lead",
      company: "Bina Labs",
      period: "Nov 2024 — Present",
      type: "Research",
      description: [
        "Lead a 10-person research team developing automated flood-damage assessment pipelines for Arch Insurance; achieved 74.67% mIoU on RescueNet, outperforming standard baselines by ~30%.",
        "Engineered a high-resolution training strategy using 1024×1024 center cropping, Online Hard Example Mining (OHEM), and Compound Loss, driving a 9.6% IoU improvement in detecting major building damage.",
        "Developed a custom smooth sliding-window inference pipeline to eliminate stitching artifacts in 4K satellite imagery.",
        "Enabled large-scale training on 100k+ images by containerizing GPU workflows with Docker on Jetstream Cloud."
      ]
    },
    {
      title: "1st Place — Data for Good Hackathon",
      company: "JPMorgan Chase",
      period: "Oct 2025",
      type: "Hackathon",
      description: [
        "Achieved 1st place (top team among 7 nonprofit-aligned teams, 20 total competitors) analyzing 10 datasets (~3,000 rows each) to uncover drivers of student learning outcomes over a 3-year period.",
        "Built an end-to-end analysis pipeline using Python (pandas, seaborn, matplotlib), engineered 8+ derived features including pre/post score deltas, and evaluated models using R² and RMSE.",
        "Developed and presented data-driven recommendations to JPMorgan and NFTE stakeholders for curriculum and regional strategy modifications."
      ]
    },
    {
      title: "Biostatistics & Programming Intern",
      company: "Incyte Corporation",
      period: "Jun 2025 — Jul 2025",
      type: "Internship",
      description: [
        "Enabled comparative analysis of survival projections across 4+ time-lock scenarios by developing R visualizations (tidyverse, ggplot2) to benchmark Weibull mixture models against Kaplan–Meier curves.",
        "Cut manual configuration time by ~80–90% and increased code reusability across 5+ datasets by refactoring legacy scripts into modular components.",
        "Accelerated workflow execution from minutes to seconds by automating the generation of projection plots for the biostatistics team."
      ]
    }
  ];

  return (
    <section className="py-24" id="experience" style={{ background: 'var(--surface)' }}>
      <div className="container-xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="section-badge">
            Experience
          </span>
          <h2 className="section-title">
            Professional Experience
          </h2>
          <p className="section-subtitle">
            Research, internships, and competitive achievements
          </p>
        </div>

        {/* Timeline - Desktop */}
        <div className="relative container-lg hidden md:block" style={{ padding: 0 }}>
          {/* Timeline Line */}
          <div className="timeline-line"></div>

          {/* Experience Items */}
          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                {/* Timeline Dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 timeline-dot z-10"></div>

                {/* Content Card */}
                <div className={`w-[calc(50%_-_40px)] ${index % 2 === 0 ? 'pr-0' : 'pl-0'}`}>
                  <div className="card card-hover p-7 relative overflow-hidden">
                    {/* Top accent */}
                    <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: 'var(--accent-500)' }}></div>

                    {/* Type + Period */}
                    <div className="flex items-center gap-3 mb-4 flex-wrap">
                      <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md"
                        style={{
                          background: 'rgba(245, 158, 11, 0.08)',
                          color: 'var(--accent-400)',
                          border: '1px solid rgba(245, 158, 11, 0.15)'
                        }}>
                        {exp.type}
                      </span>
                      <span className="text-xs text-neutral-500 font-medium">
                        {exp.period}
                      </span>
                    </div>

                    {/* Job Title */}
                    <h3 className="text-lg font-bold text-white mb-1.5 leading-tight">
                      {exp.title}
                    </h3>

                    {/* Company */}
                    <p className="text-sm font-medium mb-4" style={{ color: 'var(--accent-400)' }}>
                      {exp.company}
                    </p>

                    {/* Description */}
                    <ul className="space-y-2.5">
                      {exp.description.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start">
                          <span className="w-1 h-1 rounded-full mt-2 mr-2.5 flex-shrink-0" style={{ background: 'var(--accent-500)' }}></span>
                          <span className="text-neutral-400 text-sm leading-relaxed">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Spacer */}
                <div className="w-[calc(50%_-_40px)]"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline - Mobile */}
        <div className="md:hidden space-y-6">
          {experiences.map((exp, index) => (
            <div key={index} className="card card-hover p-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: 'var(--accent-500)' }}></div>

              {/* Type + Period */}
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="text-xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded"
                  style={{
                    background: 'rgba(245, 158, 11, 0.08)',
                    color: 'var(--accent-400)',
                    border: '1px solid rgba(245, 158, 11, 0.15)'
                  }}>
                  {exp.type}
                </span>
                <span className="text-xs text-neutral-500 font-medium">
                  {exp.period}
                </span>
              </div>

              <h3 className="text-base font-bold text-white mb-1 leading-tight">
                {exp.title}
              </h3>

              <p className="text-sm font-medium mb-3" style={{ color: 'var(--accent-400)' }}>
                {exp.company}
              </p>

              <ul className="space-y-2">
                {exp.description.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start">
                    <span className="w-1 h-1 rounded-full mt-2 mr-2 flex-shrink-0" style={{ background: 'var(--accent-500)' }}></span>
                    <span className="text-neutral-400 text-sm leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

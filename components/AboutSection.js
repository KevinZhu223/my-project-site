export default function AboutSection() {
  const skillCategories = [
    {
      label: "Languages",
      skills: ["Python", "Java", "R", "C", "C++", "SQL", "JavaScript", "HTML/CSS"]
    },
    {
      label: "Frameworks & Libraries",
      skills: ["PyTorch", "NumPy", "pandas", "scikit-learn", "tidyverse", "spaCy", "NLTK", "OpenAI API", "React", "Next.js", "FastAPI"]
    },
    {
      label: "Tools & Platforms",
      skills: ["Docker", "Git", "Linux", "Jira", "Vercel", "Google Cloud Platform"]
    }
  ];

  return (
    <section id="about" className="py-24" style={{ background: 'var(--surface)' }}>
      <div className="container-xl">
        <div className="text-center mb-16">
          <span className="section-badge">
            About
          </span>
          <h2 className="section-title">
            About Me
          </h2>
          <p className="section-subtitle">
            Background, education, and technical skill set
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 container-sm" style={{ padding: 0 }}>
          {/* Background + Education - Left column */}
          <div className="space-y-6">
            {/* Background */}
            <div className="card card-hover p-7 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: 'var(--accent-500)' }}></div>
              <h3 className="text-lg font-bold text-white mb-4">
                Background
              </h3>
              <p className="text-neutral-400 text-sm leading-relaxed mb-3">
                I&apos;m a CS student at Lehigh University with a focus on building scalable applications
                and extracting insights from complex datasets. My work spans computer vision research,
                full-stack development, and data-driven analysis.
              </p>
              <p className="text-neutral-400 text-sm leading-relaxed">
                I thrive on projects that combine technical depth with real-world impact — from
                satellite imagery analysis for disaster response to platforms that democratize
                access to information.
              </p>
            </div>

            {/* Education */}
            <div className="card card-hover p-7 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: 'var(--accent-500)' }}></div>
              <h3 className="text-lg font-bold text-white mb-4">
                Education
              </h3>
              <div className="rounded-lg p-4" style={{ background: 'var(--surface)' }}>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold"
                    style={{ background: 'rgba(245, 158, 11, 0.1)', color: 'var(--accent-400)', border: '1px solid rgba(245, 158, 11, 0.15)' }}>
                    LU
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">Lehigh University</p>
                    <p className="text-xs text-neutral-400">B.S. Computer Science, Minor in Data Science</p>
                    <p className="text-xs text-neutral-500 mt-0.5">GPA: 3.41 · Graduating May 2027</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Skills - Right column */}
          <div>
            <div className="card card-hover p-7 relative overflow-hidden h-full">
              <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: 'var(--accent-500)' }}></div>
              <h3 className="text-lg font-bold text-white mb-6">
                Technical Skills
              </h3>
              <div className="space-y-6">
                {skillCategories.map((category, catIndex) => (
                  <div key={catIndex}>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent-500)' }}></div>
                      <h4 className="text-sm font-semibold text-neutral-300 uppercase tracking-wider">
                        {category.label}
                      </h4>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, index) => (
                        <span key={index} className="skill-badge">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

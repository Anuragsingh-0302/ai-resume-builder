import { Mail, Phone, MapPin, Linkedin, Github, Globe } from "lucide-react";

const ProfessionalTemplate = ({ data, accentColor }) => {
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const [year, month] = dateStr.split("-");
    return new Date(year, month - 1).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
    });
  };

  return (
    <div className="max-w-5xl mx-auto bg-gray-50 shadow-lg rounded-lg overflow-hidden font-sans">
      {/* Header */}
      <header
        className="p-8 text-white"
        style={{ backgroundColor: accentColor }}
      >
        <h1 className="text-4xl font-bold leading-tight">
          {data.personal_info?.full_name || "Your Name"}
        </h1>
        <p className="text-lg opacity-90">
          {data.personal_info?.headline || "Professional Title"}
        </p>
        <div className="mt-3 flex flex-wrap gap-4 text-sm opacity-90">
          {data.personal_info?.email && (
            <div className="flex items-center gap-2">
              <Mail size={14} /> {data.personal_info.email}
            </div>
          )}
          {data.personal_info?.phone && (
            <div className="flex items-center gap-2">
              <Phone size={14} /> {data.personal_info.phone}
            </div>
          )}
          {data.personal_info?.location && (
            <div className="flex items-center gap-2">
              <MapPin size={14} /> {data.personal_info.location}
            </div>
          )}
        </div>
      </header>

      {/* Body */}
      <main className="grid grid-cols-3 gap-6 p-8">
        {/* Left Sidebar */}
        <div className="col-span-1 space-y-6">
          {/* Links */}
          {(data.personal_info?.linkedin ||
            data.personal_info?.github ||
            data.personal_info?.website) && (
            <section className="bg-white rounded-lg shadow-sm p-4">
              <h2
                className="text-sm font-semibold uppercase border-l-4 pl-2 mb-2"
                style={{ borderColor: accentColor, color: accentColor }}
              >
                Contact Links
              </h2>
              <div className="space-y-1 text-sm break-all text-gray-700">
                {data.personal_info?.linkedin && (
                  <div className="flex items-center gap-2">
                    <Linkedin size={14} /> {data.personal_info.linkedin}
                  </div>
                )}
                {data.personal_info?.github && (
                  <div className="flex items-center gap-2">
                    <Github size={14} /> {data.personal_info.github}
                  </div>
                )}
                {data.personal_info?.website && (
                  <div className="flex items-center gap-2">
                    <Globe size={14} /> {data.personal_info.website}
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Education */}
          {data.education?.length > 0 && (
            <section className="bg-white rounded-lg shadow-sm p-4">
              <h2
                className="text-sm font-semibold uppercase border-l-4 pl-2 mb-2"
                style={{ borderColor: accentColor, color: accentColor }}
              >
                Education
              </h2>
              {data.education.map((edu, i) => (
                <div key={i} className="mb-3 text-sm">
                  <p className="font-semibold">{edu.institution}</p>
                  <p className="text-gray-700">
                    {edu.degree} {edu.field && `in ${edu.field}`}
                  </p>
                  <p className="text-xs text-gray-500">
                    {formatDate(edu.graduation_date)}
                  </p>
                </div>
              ))}
            </section>
          )}

          {/* Skills */}
          {data.skills?.length > 0 && (
            <section className="bg-white rounded-lg shadow-sm p-4">
              <h2
                className="text-sm font-semibold uppercase border-l-4 pl-2 mb-2"
                style={{ borderColor: accentColor, color: accentColor }}
              >
                Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 text-xs rounded-full border"
                    style={{ borderColor: accentColor, color: accentColor }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Main Content */}
        <div className="col-span-2 space-y-8">
          {/* Summary */}
          {data.professional_summary && (
            <section className="bg-white rounded-lg shadow-sm p-5">
              <h2
                className="text-lg font-semibold uppercase border-l-4 pl-2 mb-2"
                style={{ borderColor: accentColor, color: accentColor }}
              >
                Professional Summary
              </h2>
              <p className="text-sm text-gray-700 leading-relaxed">
                {data.professional_summary}
              </p>
            </section>
          )}

          {/* Experience */}
          {data.experience?.length > 0 && (
            <section className="bg-white rounded-lg shadow-sm p-5">
              <h2
                className="text-lg font-semibold uppercase border-l-4 pl-2 mb-4"
                style={{ borderColor: accentColor, color: accentColor }}
              >
                Experience
              </h2>
              {data.experience.map((exp, i) => (
                <div key={i} className="mb-5">
                  <div className="flex justify-between">
                    <h3 className="font-semibold text-gray-800">
                      {exp.position}
                    </h3>
                    <span className="text-xs text-gray-500">
                      {formatDate(exp.start_date)} –{" "}
                      {exp.is_current ? "Present" : formatDate(exp.end_date)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700">{exp.company}</p>
                  {exp.description && (
                    <p className="text-xs text-gray-600 mt-1">
                      {exp.description}
                    </p>
                  )}
                </div>
              ))}
            </section>
          )}

          {/* Projects */}
          {data.projects?.length > 0 && (
            <section className="bg-white rounded-lg shadow-sm p-5">
              <h2
                className="text-lg font-semibold uppercase border-l-4 pl-2 mb-4"
                style={{ borderColor: accentColor, color: accentColor }}
              >
                Projects
              </h2>
              {data.projects.map((proj, i) => (
                <div key={i} className="mb-4">
                  <p className="font-semibold text-gray-800">{proj.name}</p>
                  <p className="text-sm text-gray-600">{proj.description}</p>
                </div>
              ))}
            </section>
          )}
        </div>
      </main>
    </div>
  );
};

export default ProfessionalTemplate;

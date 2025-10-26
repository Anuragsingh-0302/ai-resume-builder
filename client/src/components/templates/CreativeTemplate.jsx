import { Mail, Phone, MapPin, Linkedin, Github, Globe } from "lucide-react";

const CreativeTemplate = ({ data, accentColor }) => {
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const [year, month] = dateStr.split("-");
    return new Date(year, month - 1).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
    });
  };

  return (
    <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-lg overflow-hidden flex">
      {/* Left Sidebar */}
      <aside
        className="w-1/3 p-8 text-white flex flex-col justify-between"
        style={{ backgroundColor: accentColor }}
      >
        <div>
          <div className="mb-8">
            <h1 className="text-3xl font-bold leading-tight">
              {data.personal_info?.full_name || "Your Name"}
            </h1>
            <p className="opacity-90 text-sm mt-1">
              {data.personal_info?.headline || "Full Stack Developer"}
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-2 text-sm opacity-90">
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

          {/* Links */}
          {(data.personal_info?.linkedin ||
            data.personal_info?.github ||
            data.personal_info?.website) && (
            <div className="mt-6 space-y-2 text-sm">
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
          )}

          {/* Skills */}
          {data.skills?.length > 0 && (
            <section className="mt-8">
              <h2 className="text-sm uppercase font-semibold tracking-wide border-b pb-1 mb-2">
                Skills
              </h2>
              <ul className="text-sm space-y-1">
                {data.skills.map((s, i) => (
                  <li key={i}>• {s}</li>
                ))}
              </ul>
            </section>
          )}

          {/* Education */}
          {data.education?.length > 0 && (
            <section className="mt-6">
              <h2 className="text-sm uppercase font-semibold tracking-wide border-b pb-1 mb-2">
                Education
              </h2>
              {data.education.map((edu, i) => (
                <div key={i} className="mb-3 text-sm">
                  <p className="font-semibold">{edu.institution}</p>
                  <p>{edu.degree} {edu.field && `in ${edu.field}`}</p>
                  <p className="text-xs opacity-80">
                    {formatDate(edu.graduation_date)}
                  </p>
                </div>
              ))}
            </section>
          )}
        </div>
      </aside>

      {/* Right Content */}
      <main className="w-2/3 p-8 bg-gray-50 space-y-8">
        {data.professional_summary && (
          <section>
            <h2
              className="text-lg font-semibold uppercase tracking-wide mb-2 border-b-2 pb-1"
              style={{ borderColor: accentColor, color: accentColor }}
            >
              Profile
            </h2>
            <p className="text-gray-700 text-sm leading-relaxed">
              {data.professional_summary}
            </p>
          </section>
        )}

        {data.experience?.length > 0 && (
          <section>
            <h2
              className="text-lg font-semibold uppercase tracking-wide mb-2 border-b-2 pb-1"
              style={{ borderColor: accentColor, color: accentColor }}
            >
              Experience
            </h2>
            {data.experience.map((exp, i) => (
              <div key={i} className="mb-4 bg-white shadow-sm p-3 rounded-lg">
                <div className="flex justify-between">
                  <h3 className="font-semibold text-gray-800">{exp.position}</h3>
                  <span className="text-xs text-gray-500">
                    {formatDate(exp.start_date)} -{" "}
                    {exp.is_current ? "Present" : formatDate(exp.end_date)}
                  </span>
                </div>
                <p className="text-sm text-gray-700">{exp.company}</p>
                {exp.description && (
                  <p className="text-xs text-gray-600 mt-1">{exp.description}</p>
                )}
              </div>
            ))}
          </section>
        )}

        {data.projects?.length > 0 && (
          <section>
            <h2
              className="text-lg font-semibold uppercase tracking-wide mb-2 border-b-2 pb-1"
              style={{ borderColor: accentColor, color: accentColor }}
            >
              Projects
            </h2>
            {data.projects.map((proj, i) => (
              <div
                key={i}
                className="mb-3 bg-white shadow-sm p-3 rounded-lg hover:shadow-md transition"
              >
                <p className="font-medium text-gray-800">{proj.name}</p>
                <p className="text-sm text-gray-600 mt-1">
                  {proj.description}
                </p>
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  );
};

export default CreativeTemplate;

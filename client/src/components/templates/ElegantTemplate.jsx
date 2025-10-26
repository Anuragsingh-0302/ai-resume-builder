import { Mail, Phone, MapPin, Linkedin, Github, Globe } from "lucide-react";

const ElegantTemplate = ({ data, accentColor }) => {
    const formatDate = (dateStr) => {
        if (!dateStr) return "";
        const [year, month] = dateStr.split("-");
        return new Date(year, month - 1).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
        });
    };

    return (
        <div className="max-w-4xl mx-auto p-10 bg-white text-gray-900 border rounded-lg shadow-sm">
            <header className="text-center mb-10">
                <h1 className="text-4xl font-bold mb-1" style={{ color: accentColor }}>
                    {data.personal_info?.full_name || "Your Name"}
                </h1>
                <p className="text-gray-700">{data.personal_info?.headline || "Your Professional Title"}</p>

                <div className="flex justify-center gap-4 text-sm text-gray-600 mt-3 flex-wrap">
                    {data.personal_info?.email && <span>📧 {data.personal_info.email}</span>}
                    {data.personal_info?.phone && <span>📞 {data.personal_info.phone}</span>}
                    {data.personal_info?.location && <span>📍 {data.personal_info.location}</span>}
                </div>
            </header>

            {data.professional_summary && (
                <section className="mb-6 border-t border-gray-200 pt-4">
                    <h2 className="font-semibold mb-2 text-lg" style={{ color: accentColor }}>Summary</h2>
                    <p className="text-gray-700 leading-relaxed">{data.professional_summary}</p>
                </section>
            )}

            {data.experience?.length > 0 && (
                <section className="mb-6 border-t border-gray-200 pt-4">
                    <h2 className="font-semibold mb-2 text-lg" style={{ color: accentColor }}>Experience</h2>
                    {data.experience.map((exp, i) => (
                        <div key={i} className="mb-3">
                            <div className="flex justify-between">
                                <h3 className="font-medium">{exp.position}</h3>
                                <span className="text-sm text-gray-500">
                                    {formatDate(exp.start_date)} - {exp.is_current ? "Present" : formatDate(exp.end_date)}
                                </span>
                            </div>
                            <p className="text-gray-700">{exp.company}</p>
                            <p className="text-gray-600 text-sm mt-1">{exp.description}</p>
                        </div>
                    ))}
                </section>
            )}

            {data.education?.length > 0 && (
                <section className="mb-6 border-t border-gray-200 pt-4">
                    <h2 className="font-semibold mb-2 text-lg" style={{ color: accentColor }}>Education</h2>
                    {data.education.map((edu, i) => (
                        <div key={i} className="mb-2">
                            <h3 className="font-medium">{edu.degree} {edu.field && `in ${edu.field}`}</h3>
                            <p className="text-gray-700">{edu.institution}</p>
                        </div>
                    ))}
                </section>
            )}

            {data.skills?.length > 0 && (
                <section className="border-t border-gray-200 pt-4">
                    <h2 className="font-semibold mb-2 text-lg" style={{ color: accentColor }}>Skills</h2>
                    <div className="flex flex-wrap gap-3">
                        {data.skills.map((skill, i) => (
                            <span
                                key={i}
                                className="px-3 py-1 rounded-full text-sm border"
                                style={{ borderColor: accentColor, color: accentColor }}
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

export default ElegantTemplate;

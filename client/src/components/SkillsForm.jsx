import { Plus, Sparkles, X } from "lucide-react";
import React from "react";

const SkillsForm = ({ data, onChange }) => {
  const [newSkill, setNewSkill] = React.useState("");

  const addSkill = () => {
    if (newSkill.trim() && !data.includes(newSkill.trim())) {
      onChange([...data, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const removeSkill = (indexToRemove) => {
    const updated = data.filter((_, index) => index !== indexToRemove);
    onChange(updated);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSkill();
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
          Skills
        </h3>
        <p className="text-sm text-gray-500">
          Add your technical and soft skills
        </p>
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          onKeyDown={handleKeyPress}
          className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg"
          placeholder="Enter a skill(e.g., JavaScript)"
        />
        <button
          onClick={addSkill}
          disabled={!newSkill.trim()}
          className="flex items-center gap-2 px-4 py-2 text-sm bg-lime-700 text-white rounded-lg hover:bg-lime-900 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Plus className="size-4" />
          Add Skill
        </button>
      </div>
      {data.length > 0 ? (
        <div className="flex flex-wrap gap-3">
          {data.map((skill, index) => (
            <span key={index} className="flex items-center gap-2 px-3 py-1 bg-lime-100 text-lime-800 rounded-full text-sm">
                {skill}
                <button onClick={() => removeSkill(index)} className="ml-1 hover:bg-lime-200 p-1 rounded-full transition-colors">
                    <X className="w-3 h-3" />
                </button>
            </span>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">
            <Sparkles className="w-10 h-10 mx-auto mb-2 text-gray-300"/>
            <p>No skills added yet.</p>
            <p className="text-sm">Add your technical and soft skills above to showcase your expertise.</p>
        </div>
      )}

      <div className="bg-lime-50 p-3 rounded-lg">
        <p className="text-sm text-lime-800"><strong>Tip:</strong>Add 8-12 relevant skills. Include both technical skills (programming languages, frameworks, databases, etc.) and soft skills (communication, problem-solving, teamwork, etc.)</p>
      </div>
    </div>
  );
};

export default SkillsForm;

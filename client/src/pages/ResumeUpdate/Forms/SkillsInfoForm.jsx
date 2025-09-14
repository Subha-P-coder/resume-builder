import React from "react";
import Input from "../../../components/Inputs/Input";
import { LuPlus, LuTrash2 } from "react-icons/lu";
import RatingInput from "../../../components/ResumeSections/RatingInput";

const SkillsInfoForm = ({
  skillsInfo,
  updateArrayItem,
  addArrayItem,
  removeArrayItem,
}) => {
  return (
    <div className="px-5 pt-5">
      <h2 className="text-lg font-semibold text-gray-900">Skills</h2>

      <div className="mt-4 flex flex-col gap-4 mb-3">
        {skillsInfo.map((skill, index) => (
          <div
            key={index}
            className="border border-gray-200 p-4 rounded-xl shadow-sm relative hover:shadow-md transition-all"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Skill Name */}
              <Input
                label="Skill Name"
                placeholder="Java"
                type="text"
                value={skill.name || ""}
                onChange={({ target }) =>
                  updateArrayItem(index, "name", target.value)
                }
              />

              {/* Proficiency Rating */}
              <div className="flex flex-col">
                <label className="text-[13px] text-slate-800 mb-1">
                  Proficiency ({Math.round((skill.progress || 0) / 20)}/5)
                </label>
                <div className="mt-5">
                  <RatingInput
                    value={Math.min(100, Math.max(0, skill.progress || 0))}
                    total={5}
                    onChange={(newValue) =>
                      updateArrayItem(index, "progress", newValue)
                    }
                  />
                </div>
              </div>
            </div>

            {/* Remove Button */}
            {skillsInfo.length > 1 && (
              <button
                type="button"
                className="absolute top-3 right-3 text-red-600 hover:text-red-800"
                onClick={() => removeArrayItem(index)}
              >
                <LuTrash2 />
              </button>
            )}
          </div>
        ))}

        {/* Add Skill Button */}
        <button
          type="button"
          className="self-start flex items-center gap-2 px-4 py-2 rounded-xl border border-purple-300 bg-purple-50 text-purple-800 text-sm font-medium hover:bg-purple-100 transition-all"
          onClick={() =>
            addArrayItem({
              name: "",
              progress: 0,
            })
          }
        >
          <LuPlus /> Add Skill
        </button>
      </div>
    </div>
  );
};

export default SkillsInfoForm;

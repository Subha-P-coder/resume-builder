import React from "react";
import Input from "../../../components/Inputs/Input";
import { LuPlus, LuTrash2 } from "react-icons/lu";
import RatingInput from "../../../components/ResumeSections/RatingInput";

const AdditionalInfoForm = ({
  languages,
  interests,
  updateArrayItem,
  addArrayItem,
  removeArrayItem,
}) => {
  return (
    <div className="px-5 pt-5">
      <h2 className="text-lg font-semibold text-gray-900">Additional Info</h2>

      {/* ================= Languages ================= */}
      <div className="mt-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-2">Languages</h3>
        <div className="flex flex-col gap-4">
          {languages.map((lang, index) => (
            <div
              key={index}
              className="border border-gray-200/80 p-4 rounded-lg relative"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                {/* Language Name */}
                <Input
                  label="Language"
                  placeholder="English"
                  value={lang.name || ""}
                  onChange={({ target }) =>
                    updateArrayItem("languages", index, "name", target.value)
                  }
                />

                {/* Proficiency */}
                <div className="flex flex-col items-center">
                  <label className="text-sm font-bold text-black mb-3 self-start">
                    Proficiency
                  </label>
                  <RatingInput
                    value={lang.progress || 0}
                    onChange={(value) =>
                      updateArrayItem("languages", index, "progress", value)
                    }
                    total={5}
                    activeColor="#9333ea"   // purple active
                    inactiveColor="#f3e8ff" // light purple inactive
                  />
                </div>
              </div>

              {/* Remove Language */}
              {languages.length > 1 && (
                <button
                  type="button"
                  className="absolute top-3 right-3 text-red-600 hover:text-red-800"
                  onClick={() => removeArrayItem("languages", index)}
                >
                  <LuTrash2 />
                </button>
              )}
            </div>
          ))}

          {/* Add Language */}
          <button
            type="button"
            className="self-start flex items-center gap-2 px-3 py-2 rounded bg-purple-100 text-purple-800 text-sm font-medium hover:bg-purple-200"
            onClick={() => addArrayItem("languages", { name: "", progress: 0 })}
          >
            <LuPlus /> Add Language
          </button>
        </div>
      </div>

      {/* ================= Interests ================= */}
      <div className="mt-8 mb-4">
        <h3 className="text-sm font-semibold text-gray-700">Interests</h3>
        <div className="flex flex-col gap-3">
          {interests.map((interest, index) => (
            <div key={index} className="relative">
              <Input
                placeholder="e.g. Reading"
                value={interest.name || ""}
                onChange={({ target }) =>
                  updateArrayItem("interests", index, "name", target.value)
                }
              />

              {/* Remove Interest */}
              {interests.length > 1 && (
                <button
                  type="button"
                  className="absolute top-3 right-3 text-red-600 hover:text-red-800"
                  onClick={() => removeArrayItem("interests", index)}
                >
                  <LuTrash2 />
                </button>
              )}
            </div>
          ))}

          {/* Add Interest */}
          <button
            type="button"
            className="self-start flex items-center gap-2 px-3 py-2 rounded bg-purple-100 text-purple-800 text-sm font-medium hover:bg-purple-200"
            onClick={() => addArrayItem("interests", { name: "" })}
          >
            <LuPlus /> Add Interest
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdditionalInfoForm;

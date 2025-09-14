import React, { useEffect, useRef, useState } from "react";
import {
  LuMapPinHouse,
  LuMail,
  LuPhone,
  LuRss,
  LuGithub,
  LuUser,
} from "react-icons/lu";
import { RiLinkedinLine } from "react-icons/ri";
import ContactInfo from "../ResumeSections/ContactInfo";
import EducationInfo from "../ResumeSections/EducationInfo";
import { formatYearMonth } from "../../utils/helper";
import LanguageSection from "../ResumeSections/LanguageSection";
import WorkExperience from "../ResumeSections/WorkExperience";
import ProjectInfo from "../ResumeSections/ProjectInfo";
import SkillsSection from "../ResumeSections/SkillsSection";
import CertificationInfo from "../ResumeSections/CertificationInfo";

const DEFAULT_THEME = ["#EBFDFF", "#A1F4FD", "#CDFAFE", "#00B8DB", "#4A5565"];

const Title = ({ text, color }) => {
  return (
    <div className="relative inline-block mb-2.5">
      <h2 className="relative z-10 font-bold">{text}</h2>
      <span
        className="absolute left-0 bottom-0 h-1 w-full"
        style={{ backgroundColor: color }}
      ></span>
    </div>
  );
};

const TemplateTwo = ({ resumeData, colorPalette, containerWidth }) => {
  const themeColors = colorPalette?.length > 0 ? colorPalette : DEFAULT_THEME;

  const resumeRef = useRef(null);
  const [baseWidth, setBaseWidth] = useState(800);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    //calculate the scale factor based on the container width
    const actualBaseWidth = resumeRef.current.offsetWidth;
    setBaseWidth(actualBaseWidth); //get actual baseWidth
    setScale(containerWidth / baseWidth);
  }, [containerWidth]);

  return (
    <div
      ref={resumeRef}
      className="p-3 bg-white"
      style={{
        transform: containerWidth > 0 ? `scale(${scale})` : "none",
        transformOrigin: "top left",
        width: containerWidth > 0 ? `${baseWidth}px` : "auto", //keep the original size so scaling works correctly
        height: "auto",
      }}
    >
      <div className="px-10 pt-10 pb-5">
        <div className="flex items-start gap-5 mb-5">
          <div
            className="w-[140px] h-[140px] max-w-[140px]  max-h-[140px] rounded-2xl flex items-center justify-center"
            style={{ backgroundColor: themeColors[1] }}
          >
            {resumeData.profileInfo.profilePreviewUrl ? (
              <img
                src={resumeData.profileInfo.profilePreviewUrl}
                className="w-[140px] h-[140px] rounded-2xl"
              />
            ) : (
              <div
                className="w-[140px] h-[140px]  flex items-center justify-center text-5xl rounded-full"
                style={{ color: themeColors[4] }}
              >
                <LuUser />
              </div>
            )}
          </div>

          <div>
            <div className="grid grid-cols-12 gap-6 items-start">
              {/* Left Column: Name + Designation + Basic Contacts */}
              <div className="col-span-12 md:col-span-6 space-y-3">
                <h2 className="text-3xl font-bold leading-tight">
                  {resumeData.profileInfo.fullName}
                </h2>
                <p className="text-base font-medium text-gray-600 mb-4">
                  {resumeData.profileInfo.designation}
                </p>

                <ContactInfo
                  icon={<LuMapPinHouse />}
                  iconBG={themeColors[2]}
                  value={resumeData.contactInfo.location}
                />
                <ContactInfo
                  icon={<LuMail />}
                  iconBG={themeColors[2]}
                  value={resumeData.contactInfo.email}
                />
              </div>

              {/* Right Column: Other Contacts */}
              <div className="col-span-12 md:col-span-6 space-y-3">
                <ContactInfo
                  icon={<LuPhone />}
                  iconBG={themeColors[2]}
                  value={resumeData.contactInfo.phone}
                />
                {resumeData.contactInfo.linkedin && (
                  <ContactInfo
                    icon={<RiLinkedinLine />}
                    iconBG={themeColors[2]}
                    value={resumeData.contactInfo.linkedin}
                    type="linkedin"
                  />
                )}
                {resumeData.contactInfo.github && (
                  <ContactInfo
                    icon={<LuGithub />}
                    iconBG={themeColors[2]}
                    value={resumeData.contactInfo.github}
                    type="github"
                  />
                )}
                <ContactInfo
                  icon={<LuRss />}
                  iconBG={themeColors[2]}
                  value={resumeData.contactInfo.website}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-10 pb-5">
        <div>
          <Title text="Professional Summary" color={themeColors[1]} />

          <p className="text-sm font-medium ">
            {resumeData.profileInfo.summary}
          </p>
        </div>

        <div className="mt-4">
          <Title text="Work Experience" color={themeColors[1]} />

          {resumeData.workExperience.map((data, index) => (
            <WorkExperience
              key={`work_${index}`}
              company={data.company}
              role={data.role}
              duration={`${formatYearMonth(data.startDate)} - ${formatYearMonth(
                data.endDate
              )}`}
              durationColor={themeColors[4]}
              description={data.description}
            />
          ))}
        </div>

        <div className="mt-4">
          <Title text="Projects" color={themeColors[1]} />

          {resumeData.projects.map((project, index) => (
            <ProjectInfo
              key={`project_${index}`}
              title={project.title}
              description={project.description}
              githubLink={project.github}
              liveDemoUrl={project.liveDemo}
              bgColor={themeColors[2]}
            />
          ))}
        </div>

        <div className="mt-5">
          <Title text="Education" color={themeColors[1]} />

          <div className="grid grid-cols-2 gap-6">
            {resumeData.education.map((data, index) => (
              <EducationInfo
                key={`education${index}`}
                degree={data.degree}
                institution={data.institution}
                duration={`${formatYearMonth(
                  data.startDate
                )} - ${formatYearMonth(data.endDate)}`}
              />
            ))}
          </div>
        </div>

        <div className="mt-4">
          <Title text="Certifications" color={themeColors[1]} />

          <div className="grid grid-cols-2 gap-2">
            {resumeData.certifications.map((data, index) => (
              <CertificationInfo
                key={`cert_${index}`}
                title={data.title}
                issuer={data.issuer}
                year={data.year}
                bgColor={themeColors[2]}
              />
            ))}
          </div>
        </div>

        <div className="mt-4">
          <Title text="Skills" color={themeColors[1]} />

          <SkillsSection
            skills={resumeData.skills}
            accentColor={themeColors[3]}
            bgColor={themeColors[2]}
          />
        </div>

        <div className="grid grid-cols-2 gap-10 mt-4">
          <div className="">
            <Title text="Languages" color={themeColors[1]} />

            <LanguageSection
              languages={resumeData.languages}
              accentColor={themeColors[3]}
              bgColor={themeColors[2]}
            />
          </div>

          {resumeData.interests?.length > 0 && (
            <div className="">
              <Title text="Interests" color={themeColors[1]} />

              <div className="flex flex-wrap gap-3 mt-4">
                {resumeData.interests
                  .filter(Boolean)
                  .map((interestObj, index) => (
                    <div
                      key={`interest_${index}`}
                      className="text-xs font-medium py-1 px-3 rounded-lg"
                      style={{ backgroundColor: themeColors[2] }}
                    >
                      {interestObj.name}
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TemplateTwo;

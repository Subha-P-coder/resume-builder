import React from "react";

const ContactInfo = ({ icon, iconBG, value, type }) => {
  if (!value) return null;

  // Normalize incoming value (trim & coerce to string)
  const raw = String(value).trim();
  if (!raw) return null;

  // Build a proper href for linkable types
  let href = raw;

  if (type === "linkedin") {
    if (/^https?:\/\//i.test(raw)) {
      href = raw;
    } else if (/^www\./i.test(raw)) {
      href = `https://${raw}`;
    } else if (/linkedin\.com/i.test(raw)) {
      href = raw.startsWith("http") ? raw : `https://${raw}`;
    } else {
      // assume username (strip leading @)
      href = `https://www.linkedin.com/in/${raw.replace(/^@/, "")}`;
    }
  } else if (type === "github") {
    if (/^https?:\/\//i.test(raw)) {
      href = raw;
    } else if (/^www\./i.test(raw)) {
      href = `https://${raw}`;
    } else if (/github\.com/i.test(raw)) {
      href = raw.startsWith("http") ? raw : `https://${raw}`;
    } else {
      href = `https://github.com/${raw.replace(/^@/, "")}`;
    }
  } else if (/^www\./i.test(raw)) {
    href = `https://${raw}`;
  }

  const isLink =
    type === "linkedin" ||
    type === "github" ||
    /^https?:\/\//i.test(raw) ||
    /^www\./i.test(raw);

  return (
    <div className="flex items-center gap-3">
      <div
        className="w-[30px] h-[30px] flex items-center justify-center rounded-full"
        style={{ backgroundColor: iconBG }}
      >
        {icon}
      </div>

      {isLink ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-[12px] font-medium break-all"
        >
          {raw}
        </a>
      ) : (
        <p className="flex-1 text-[12px] font-medium break-all">{raw}</p>
      )}
    </div>
  );
};

export default ContactInfo;

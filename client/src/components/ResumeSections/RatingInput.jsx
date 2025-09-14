import React from "react";

const RatingInput = ({
  value = 0,
  total = 5,
  onChange = () => {},
  color = "#9125E6",
  bgColor = "#E0E0E0",
}) => {
  // Convert 0–100 scale to 0–5 scale
  const displayValue = Math.round((value / 100) * total);

  const handleClick = (index) => {
    // Convert back to 0–100 scale
    const newValue = Math.round(((index + 1) / total) * 100);
    onChange(newValue);
  };

  return (
    <div className="flex gap-2 cursor-pointer">
      {Array.from({ length: total }).map((_, index) => {
        const isActive = index < displayValue;
        return (
          <div
            key={index}
            onClick={() => handleClick(index)}
            className="w-5 h-5 rounded transition-all duration-200"
            style={{
              backgroundColor: isActive ? color : bgColor,
            }}
          />
        );
      })}
    </div>
  );
};

export default RatingInput;

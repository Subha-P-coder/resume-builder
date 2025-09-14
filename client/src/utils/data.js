import TEMPLATE_ONE_IMG from '../assets/Hero_img.png'
import TEMPLATE_TWO_IMG from '../assets/Hero_img.png'
import TEMPLATE_THREE_IMG from '../assets/Hero_img.png'

export const resumeTemplates = [
  {
    id: "01",
    thumbnailImg: TEMPLATE_ONE_IMG,
    colorPaletteCode: "themeOne",
  },
  {
    id: "02",
    thumbnailImg: TEMPLATE_TWO_IMG,
    colorPaletteCode: "themeTwo",
  },
  {
    id: "03",
    thumbnailImg: TEMPLATE_THREE_IMG,
    colorPaletteCode: "themeThree",
  },
];

export const themeColorPalette = [
  {
    themeOne: [
      ["#E0F0FF", "#A1F4FD", "#CEFAFE", "#00B8DB", "#4A5565"],

      ["#E9FBFB", "#B4EFE7", "#93E2DA", "#SAC9A0", "#3D4C5A"],
      ["#F5F4FF", "#E0DBFF", "#C9C2F8", "#8579D1", "#4B4B5C"],
      ["#F0FAFF", "#06F0FF", "#AFDEFF", "#3399FF", "#445361"],
      ["#FFF5F7", "#FFFE0EC", "#FAC6D4", "#F6729C", "#5A5A5A"],
      ["#F9FAFB", "#E4E7EB", "#CBD5E0", "#7FF9CF5", "#2D3748"],

      ["#F4FFFD", "#D3FDF2", "#B0E904", "#34C790", "#384C48"],
      ["#FFF7F0", "#FFE6D9", "#FFD2BA", "#FF9561", "#4C4743"],
      ["#F9FCFF", "#E3F0F9", "#C0DDEE", "#6CA6CF", "#4654SE"],
      ["#FFFDF6", "#FFF4D7", "#FFE7A0", "#FFD000", "#57534E"],
      ["#EFFCFF", "#CBF0FF", "#99E0FF", "#007BA7", "#2B3A42"],

      ["#F7F7F7", "#E4E4E4", "#CFCFCF", "#4A4A4A", "#222222"],
      ["#E3F2F0", "#E4E4E4", "#CFCFCF", "#1E88E5", "#0D47A1"],      
    ],
  },
];

export const DUMMY_RESUME_DATA = {
  profileInfo: {
    profileImg: null,
    previewUrl: "",
    fullName: "John Doe",
    role: "Full Stack Developer",
    about: "Passionate MERN stack developer skilled in building scalable applications.",
  },
  contactInfo: {
    email: "john.doe@example.com",
    phone: "+1 234 567 890",
    address: "New York, USA",
  },
  workExperience: [
    {
      title: "Frontend Developer",
      company: "Tech Corp",
      duration: "2022 - Present",
      description:
        "Worked on building responsive web applications using React.js and Tailwind CSS.",
    },
  ],
  education: [
    {
      degree: "B.Sc. Computer Science",
      institution: "XYZ University",
      year: "2022",
    },
  ],
  skills: ["JavaScript", "React.js", "Node.js", "MongoDB", "Express.js"],
  projects: [
    {
      title: "Blog CMS",
      description:
        "A custom CMS for blogging using Express and React. Includes WYSIWYG editor.",
      github: "https://github.com/timeToProgram/blog-cms",
      liveDemo: "https://blogcms.timetoprogram.dev",
    },
  ],
  certifications: [
    {
      title: "Full Stack Web Developer",
      issuer: "Udemy",
      year: "2023",
    },
    {
      title: "React Advanced Certification",
      issuer: "Coursera",
      year: "2022",
    },
  ],
  languages: [
    { name: "English", progress: 100 },
    { name: "Spanish", progress: 70 },
    { name: "French", progress: 40 },
  ],
  interests: ["Reading", "Open Source Contribution", "Hiking"],
};

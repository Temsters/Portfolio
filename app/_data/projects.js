import gbtacImage from "../_images/gbtac.png";
import listoImage from "../_images/listo.png";
import appomodoroImage from "../_images/appomodoro.png";

export const projects = [
  {
    title: "GBTAC Analytics Platform",
    description:
      "Web-based analytics platform for SAIT's Green Building Technology Access Centre. Combines SQL building data with weather APIs to power dashboards, trend analysis, and predictive insights.",
    image: gbtacImage,
    imageBackground: "bg-white",
    links: [
      { label: "Video Demo", url: "https://www.youtube.com/watch?v=ic-fP7rawUU" },
      { label: "GitHub", url: "https://github.com/SoftDevCLF/capstone-gbtac" },
      { label: "Behind the Code", url: "https://tomateam-behind-the-code.vercel.app/" }
    ],
  },
  {
    title: "Listo Task Manager",
    description:
      "Full-stack productivity app with secure auth, task CRUD, categories, filtering, and daily motivational quotes.",
    image: listoImage,
    imageBackground: "bg-[#050522]",
    links: [
      { label: "Live App", url: "https://todoapp-kohl-one.vercel.app/" },
      { label: "GitHub", url: "https://github.com/SoftDevCLF/to-do-app" },
    ],
  },
  {
    title: "Appomodoro",
    description:
      "Android Pomodoro timer app with task creation, progress tracking, and a responsive UI built from modular components.",
    image: appomodoroImage,
    imageBackground: "bg-[#fff3df]",
    links: [
      { label: "GitHub", url: "https://github.com/SoftDevCLF/AppomodoroProject" },
    ],
  },
];
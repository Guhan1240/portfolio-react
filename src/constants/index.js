import project1 from "../assets/projects/project-1.avif";
import project2 from "../assets/projects/project-3.png";
import project3 from "../assets/projects/project-2.png";


export const HERO_CONTENT = `I am a passionate MERN stack developer dedicated to building dynamic, full-stack web applications from concept to deployment. My expertise lies in crafting responsive and interactive user interfaces with React, while architecting robust and scalable server-side solutions using Node.js, Express, and MongoDB. I thrive on leveraging the entire JavaScript ecosystem to create seamless, efficient, and modern digital experiences that solve real-world problems.`;

export const ABOUT_TEXT = `As a dedicated MERN stack developer, I specialize in creating end-to-end web solutions using MongoDB, Express.js, React, and Node.js to build seamless digital experiences. I excel at developing robust back-end systems with RESTful APIs and efficient database management while crafting responsive, interactive front-end interfaces. My expertise includes building scalable applications that prioritize both performance and user experience across the entire development stack. I am passionate about writing clean, maintainable code and continuously learning new technologies to enhance my development capabilities and deliver innovative web solutions.`;



export const PROJECTS = [
  {
    title: "User Authentication",
    link:"https://front-end-eight-flax.vercel.app/",
    image: project1,
    description:
      "The User Authentication module is designed to provide secure and seamless access control within the application. It includes essential features such as user registration, login, logout, and protected routes. Built using  Express.js, MongoDB, and JWT, this system ensures data integrity and security throughout the authentication process",
    technologies: ["HTML", "CSS", "React.js", "Express.js", "MongoDB"],
  },
  {
    title: "Toast Playground",
      link:"https://toast-playground.netlify.app/",
    image: project2,
    description:
      "Toast Playground is an interactive React application designed to demonstrate how toast notifications work in real time. It allows users to customize and preview different types of toast messages using a clean and intuitive interface. The project is built entirely with React.js, leveraging React Hooks for state management and reusable functional components.",
    technologies: ["HTML", "CSS", "React.js"],
  },
  {
    title: "Dictnory Hunt",
    link:"https://symphonious-choux-8c384c.netlify.app/",
    image: project3,
    description:
      "I developed a fully responsive business directory webpage that allows users to search for stores in real time, utilizing HTML5, CSS3,JavaScript and React.js",
    technologies: ["HTML", "CSS", "React", "Bootstrap"],
  },
  // {
  //   title: "Blogging Platform",
  //   image: project4,
  //   description:
  //     "A platform for creating and publishing blog posts, with features like rich text editing, commenting, and user profiles.",
  //   technologies: ["HTML", "CSS", "Vue.js", "Express", "mySQL"],
  // },
];

export const CONTACT = {
  address: "Virudhunagar",
  phoneNo: "+91 7397722377 ",
  email: "sguhan635@gmail.com",
};

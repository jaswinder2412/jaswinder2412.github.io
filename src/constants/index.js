import {
  mobile,
  backend,
  creator,
  web,
  carrent,
  jobit,
  tripguide,
  portfour,
  portnine,
  portsix,
  xavertise,
  royalpaan,
  devopsep1,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Experience",
  },
  {
    id: "tech",
    title: "Skills",
  },
  {
    id: "projects",
    title: "Projects",
  }, 
  {
    id: "xavertise",
    title: "Xavertise",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "React Developer",
    icon: mobile,
  },
  { 
    title: "PHP Developer",
    icon: backend,
  },
  {
    title: "Laravel Developer",
    icon: creator,
  },
];

const skillGroups = [
  {
    "name": "Languages",
    "items": [
      "JavaScript",
      "TypeScript",
      "PHP",
      "SQL",
      "C",
      "C++",
      "Java"
    ]
  },
  {
    "name": "Frontend",
    "items": [
      "React",
      "Redux",
      "HTML5",
      "CSS3",
      "SCSS",
      "Bootstrap",
      "Tailwind CSS",
      "Redux Toolkit",
      "Three.js"
    ]
  },
  {
    "name": "Backend",
    "items": [
      "Node.js",
      "Express.js",
      "Laravel",
      "Yii2",
      "CodeIgniter",
      "REST APIs",
      "GraphQL",
      "Socket.IO",
      "Stripe",
      "PayPal",
      "Twilio"
    ]
  },
  {
    "name": "Databases",
    "items": [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "NoSQL"
    ]
  },
  {
    "name": "Cloud and tools",
    "items": [
      "AWS EC2",
      "S3",
      "VPC",
      "Ubuntu",
      "Apache",
      "PM2",
      "Docker",
      "Git",
      "GitHub",
      "JIRA",
      "Postman",
      "CI/CD",
      "Webpack",
      "Figma",
      "Adobe XD"
    ]
  },
  {
    "name": "Now learning (DevOps)",
    "items": ["Linux", "Kubernetes", "Terraform", "GitHub Actions", "Prometheus", "Grafana"]
  }
];

const education = [
  {
    "title": "Post Graduate Diploma in Web Programming",
    "school": "CDI College, Montréal",
    "date": "May 2020 – June 2022"
  },
  {
    "title": "Bachelor of Technology in Computer Science",
    "school": "Adesh Institute of Engineering & Technology, India",
    "date": "July 2012 – May 2016"
  }
];

const certifications = [
  "Zero To Mastery Academy: React and Computer Science",
  "React Basic",
  "SQL Basic"
];

const experiences = [
  {
    "title": "Full Stack Engineer",
    "company_name": "SKM Soft Solutions, Montréal",
    "date": "February 2023 – Present",
    "points": [
      "Design and develop full-stack applications using React, Vite, Redux, Node.js, Express.js and MySQL.",
      "Build secure REST APIs with JWT authentication and role-based access control.",
      "Deploy and maintain applications on AWS using EC2, Ubuntu, Apache, SSL and PM2.",
      "Collaborate with clients and development teams to define requirements and deliver reliable solutions."
    ]
  },
  {
    "title": "Full Stack Developer",
    "company_name": "RapidSofts IT Services, India",
    "date": "March 2021 – December 2022",
    "points": [
      "Developed MERN-stack applications and deployed them on AWS EC2 using Ubuntu and Apache.",
      "Integrated Clover and Datatrax APIs for point-of-sale and travel-booking applications.",
      "Developed a Laravel charity fundraising platform with Stripe payment integration.",
      "Built CRUD-based APIs and collaborated with mobile application development teams.",
      "Worked with Node.js, Express.js, React, Redux, Laravel, Twilio, Socket.IO, PayPal, Stripe and Amazon S3."
    ]
  },
  {
    "title": "Senior PHP Programmer",
    "company_name": "Invito Software Solutions, Mohali",
    "date": "April 2019 – January 2020",
    "points": [
      "Developed and deployed PHP applications on AWS using EC2, VPC and S3.",
      "Built Laravel and Yii2 admin panels for mobile and web applications.",
      "Integrated Socket.IO and Node.js chat functionality.",
      "Communicated with clients to gather requirements and present project plans.",
      "Worked with React, Node.js, PostgreSQL, WordPress and Adobe XD."
    ]
  },
  {
    "title": "PHP Developer",
    "company_name": "The Brihaspati Infotech Pvt. Ltd., Mohali",
    "date": "July 2017 – April 2019",
    "points": [
      "Developed responsive interfaces using HTML5, CSS3, JavaScript and Bootstrap.",
      "Built server-side applications using PHP, MySQL, CodeIgniter and Yii2.",
      "Integrated Google APIs, including Analytics, Maps and OAuth.",
      "Participated in Agile and Scrum development processes."
    ]
  },
  {
    "title": "PHP Developer",
    "company_name": "Iniz Solutions, India",
    "date": "June 2016 – June 2017",
    "points": [
      "Developed PHP and WordPress websites and integrated third-party APIs.",
      "Collaborated with the software development team to deliver client projects."
    ]
  }
];

const testimonials = [
  {
    testimonial:
      "Jaswinder made good contribution as a software developer at Invito Software Solutions LLP. He was someone who was innovative in problem solving and was keen to learn and willing to undertake difficult challenges.",
    name: "Vipul Bansal",
    designation: "CTO",
    company: "Invito Soft Solutions",
    image: "https://cdn4.iconfinder.com/data/icons/small-n-flat/24/user-512.png",
  },
  {
    testimonial:
      "Jaswinder is a good developer and was able to complete the work on time. We were fully satisfied with his performance while he worked with us. He is surely recommended ! ",
    name: "Kunal Khular",
    designation: "CEO",
    company: "TBI",
    image: "https://cdn4.iconfinder.com/data/icons/small-n-flat/24/user-512.png",
  },
  {
    testimonial:
      "Jaswinder is self motivated, forward thinking and knowledgeable web developer. We both have worked in various projects based on different technologies. He is very calm and good listener. It was fantastic to work with him.",
    name: "Jatin Behl",
    designation: "CTO",
    company: "RapidSoft",
    image: "https://cdn4.iconfinder.com/data/icons/small-n-flat/24/user-512.png",
  },
];

const projects = [
  {
    name: "Daman Construction",
    description: "Designed and Developed by Xavertise — live website for Daman Construction (owner Damanpreet Singh, Nepean, ON): concrete driveways and slabs, bathroom remodels, basement construction, patios and gazebos, and house painting, with project estimation starting prices, testimonials and contact details.",
    tags: [{name:"wordpress",color:"blue-text-gradient"},{name:"web-design",color:"green-text-gradient"},{name:"construction",color:"pink-text-gradient"}],
    image: "/daman-thumbnail.jpg",
    source_code_link: "https://damanconstruction.com/",
    link_label: "Visit damanconstruction.com",
  },
  {
    name: "XAVERTISE ERP — Live demo (in development)",
    description: "Free open-source ERP in development — Next.js landing, login and profile frontend live on Cloudflare Pages, NestJS API on Render, Neon Postgres. Planned CRM, sales, inventory, manufacturing, finance and HR modules. AGPL-3.0.",
    tags: [{name:"next.js",color:"blue-text-gradient"},{name:"nestjs",color:"green-text-gradient"},{name:"postgresql",color:"pink-text-gradient"}],
    image: "/xavertise-erp-thumbnail.svg",
    source_code_link: "https://xavertise-erp.pages.dev/",
    link_label: "Visit live ERP demo",
  },
  {
    name: "Xavertise",
    description: "My AI-first web design, e-commerce, SEO and agentic AI company site — React, Three.js 3D hero, GSAP animation, real URLs and technical SEO, live on Cloudflare.",
    tags: [{name:"react",color:"blue-text-gradient"},{name:"three.js",color:"green-text-gradient"},{name:"seo",color:"pink-text-gradient"}],
    image: xavertise,
    source_code_link: "https://xavertise.com",
    link_label: "Visit xavertise.com",
  },
  {
    name: "Royal Paan — Concept redesign",
    description: "Concept redesign for a paan brand: editorial typography, rich green-and-gold art direction and a single-file build, hosted free on GitHub Pages. Concept work — no client results claimed.",
    tags: [{name:"html/css",color:"blue-text-gradient"},{name:"design",color:"green-text-gradient"},{name:"github-pages",color:"pink-text-gradient"}],
    image: royalpaan,
    source_code_link: "https://jaswinder2412.github.io/royal-paan-concept/",
    link_label: "View live concept",
  },
  {
    name: "DevOps From Scratch — Episode 1",
    description: "Animated DevOps tutorial series on the Xavertise YouTube channel. Episode 1: What is DevOps? SDLC, Waterfall vs Agile — stepwise animation synced to voiceover, with Shorts and Reels cuts.",
    tags: [{name:"devops",color:"blue-text-gradient"},{name:"youtube",color:"green-text-gradient"},{name:"animation",color:"pink-text-gradient"}],
    image: devopsep1,
    source_code_link: "https://youtu.be/yG3CtL8CJ_w",
    link_label: "Watch Episode 1",
  },
  {
    name: "Infinity collection",
    description:
      "Web-based platform that allows users to design Tshirts as per their requirements. User can add logo and symbols plus texts to their tshirts and order on site.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "nodejs",
        color: "pink-text-gradient",
      },
    ],
    image: portsix,
    source_code_link: "https://github.com/",
  },
  {
    name: "Car Rent",
    description:
      "Web-based platform that allows users to search, book, and manage car rentals from various providers, providing a convenient and efficient solution for transportation needs.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "nosql",
        color: "green-text-gradient",
      },
      {
        name: "firestore",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    source_code_link: "https://github.com/",
  },
  {
    name: "Get Go Home Loans",
    description:
      "GetGo Home Loans is one of South Africa's largest bond originators. The provide home loans and helped thousands of happy customers find and secure their new homes.",
    tags: [
      {
        name: "WordPress",
        color: "blue-text-gradient",
      },
      {
        name: "MySql",
        color: "green-text-gradient",
      },
      {
        name: "PHP",
        color: "pink-text-gradient",
      },
    ],
    image: portfour,
    source_code_link: "https://www.getgohomeloans.com/",
  },
  {
    name: "Vacation Rental",
    description:
      "Web-based platform that allows users to search, book, and manage lodges from various providers, providing a convenient and efficient solution for accomodation needs.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: portnine,
    source_code_link: "https://github.com/",
  },
  {
    name: "Job IT",
    description:
      "Web application that enables users to search for job openings, view estimated salary ranges for positions, and locate available jobs based on their current location.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },
      {
        name: "scss",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    source_code_link: "https://github.com/",
  },
  {
    name: "Trip Guide",
    description:
      "A comprehensive travel booking platform that allows users to book flights, hotels, and rental cars, and offers curated recommendations for popular destinations.",
    tags: [
      {
        name: "Laravel",
        color: "blue-text-gradient",
      },
      {
        name: "MySql",
        color: "green-text-gradient",
      },
      {
        name: "PHP",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://github.com/",
  },
];

export { services, skillGroups, education, certifications, experiences, testimonials, projects };

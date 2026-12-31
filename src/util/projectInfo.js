import { SiCss, SiExpress, SiGsap, SiHtml5, SiJavascript, SiMongodb, SiNodedotjs, SiReact, SiTailwindcss, SiVite } from "react-icons/si";

export const projects = [
  {
    id: 1,
    title: "Straw Hat Pirate Crew",
    imgPoster: "img/project1/poster-img1.webp",
    description:
      "A frontend-only web project inspired by the Straw Hat Pirates from One Piece. It showcases the crew members, parts of their stories, and their government-issued bounties through an anime-inspired interface with smooth animations and responsive design.",
    projectReflection:
      "I created this project because One Piece is one of my favorite anime series, and I wanted to turn my interest into a practical web development project. It helped me improve my React.js skills, practice component-based development, and learn how to use GSAP to create smooth and engaging animations. I also gained more experience with responsive layouts, visual design, and building a complete frontend project from an idea.",
      imgDetail : [
      '/img/project1/img1-1.webp',
      '/img/project1/img1-2.webp',
      '/img/project1/img1-3.webp',
      '/img/project1/img1-4.webp',
      '/img/project1/img1-5.webp',
      '/img/project1/img1-6.webp',
    ],
      code : 'https://github.com/chetraemm-del/straw-hat-pirate',
      category : 'frontend',
      techStack : [{name : 'HTML', icon : SiHtml5},{name : 'CSS', icon : SiCss},{name : 'JavaScript', icon : SiJavascript},{name : 'React', icon : SiReact},{name : 'Tailwind CSS', icon : SiTailwindcss},{name : 'Gsap',icon : SiGsap }]
  },
  {
    id: 2,
    title: "E-commerce",
    imgPoster: "img/project2/poster-img2.webp",
    description:
      "This project is a frontend-only e-commerce website designed to showcase products through a clean and visually appealing layout. It includes sections for best-selling products, all products, contact information, and an about page. The products are displayed using an organized grid layout to create a smooth and enjoyable browsing experience. Since this is a frontend-only project, users cannot perform actions such as adding products to a cart, placing orders, or making payments.",
    projectReflection:
      "This was my first project built with React.js, and it played an important role in helping me understand the fundamentals of React development. Through this project, I learned how to create and reuse components, work with React Hooks, organize content into different pages, and use React Router for navigation. I also gained experience in structuring a frontend application, managing the layout of product sections, and creating a consistent user interface. Although the project does not include backend functionality or real e-commerce actions, it helped me build a strong foundation in React.js and gave me more confidence in developing larger and more interactive applications.",
      imgDetail : [
      '/img/project2/img2-1.webp',
      '/img/project2/img2-2.webp',
      '/img/project2/img2-3.webp',
      '/img/project2/img2-4.webp',
      '/img/project2/img2-5.webp',
    ],
      code : 'https://github.com/chetraemm-del/ecommerce-project',
      category : 'frontend',
      techStack : [{name : 'HTML', icon : SiHtml5},{name : 'CSS', icon : SiCss},{name : 'JavaScript', icon : SiJavascript},{name : 'React', icon : SiReact},{name : 'Tailwind CSS', icon : SiTailwindcss},{name : 'Gsap',icon : SiGsap }]
  },
  {
    id: 3,
    title: "E-commerce",
    imgPoster: "img/project3/poster-img3.webp",
    description:
      "This project is a frontend-only e-commerce website built using HTML and CSS. It showcases different products through sections such as best sellers, all products, about, and contact. The website uses a clean and organized grid layout to present the products and create a visually appealing browsing experience. Since it is a static frontend project, users cannot perform e-commerce actions such as adding products to a cart, placing orders, or making payments",
    projectReflection:
      "I created this project while I was first learning HTML and CSS. It helped me understand the fundamentals of building a website, including creating the structure of web pages with HTML and styling them with CSS. Through this project, I practiced organizing content, designing product layouts, working with grids, adjusting spacing, and creating a consistent visual appearance. It also helped me understand how different sections of a website work together and gave me my first practical experience in turning a design idea into a complete webpage. Although the project is frontend-only and does not include interactive functionality, it provided me with a strong foundation in HTML and CSS and prepared me to move forward to more advanced technologies such as JavaScript and React.js.",
      imgDetail : [
      '/img/project3/img3-1.webp',
      '/img/project3/img3-2.webp',
      '/img/project3/img3-3.webp',
      '/img/project3/img3-4.webp',
      '/img/project3/img3-5.webp',
      '/img/project3/img3-6.webp',
    ],
      code : 'https://github.com/chetraemm-del/html-project',
      category : 'frontend',
      techStack : [{name : 'HTML', icon : SiHtml5},{name : 'CSS', icon : SiCss}]
  },
  {
    id: 4,
    title: "POS System",
    imgPoster: "img/project4/poster4.webp",
    description:
      "This project is a full-stack Point of Sale (POS) system designed to help manage sales, purchases, products, and business operations. It includes a dashboard for viewing sales-related data and provides management sections for customers, suppliers, categories, products, purchases, sales, users, sales reports, and stock reports. The system allows users to purchase products from suppliers, manage inventory, sell products to customers, and generate invoices for completed sales. It combines frontend and backend functionality to create a more complete and practical business management experience.",
    projectReflection:
      "This was my first full-stack project, and it helped me develop a stronger understanding of backend development and how different parts of an application work together. Through this project, I learned how to use Node.js and Express.js to build backend applications, organize routes and controllers, and connect the application to MongoDB. I also learned how to create models and schemas to structure data and manage database collections. In addition, I gained practical experience working with REST APIs and HTTP methods such as GET, POST, PUT, PATCH, and DELETE. I used Postman to test API endpoints, check request and response data, and identify problems during development. This project also helped me understand the relationship between the frontend, backend, and database in a full-stack application. Building features such as product management, purchasing, sales, inventory, and invoices gave me valuable experience in developing a system with real-world business functionality.",
      imgDetail : [
      '/img/project4/img4-1.webp',
      '/img/project4/img4-2.webp',
      '/img/project4/img4-3.webp',
      '/img/project4/img4-4.webp',
      '/img/project4/img4-5.webp',
      '/img/project4/img4-6.webp',
    ],
      code : 'https://github.com/chetraemm-del/html-project',
      category : 'fullStack',
      techStack : [{name : 'HTML', icon : SiHtml5},{name : 'CSS', icon : SiCss},{name : 'JavaScript', icon : SiJavascript},{name : 'React', icon : SiReact},{name : 'Tailwind', icon : SiTailwindcss},{name : 'Node.js', icon : SiNodedotjs},{name : 'Express.js', icon : SiExpress},{name : 'MongoDB', icon : SiMongodb}]
  },
  {
    id: 5,
    title: "BookHub POS System",
    imgPoster: "img/project5/poster5.webp",
    description:
      "BookHub POS is a full-stack point-of-sale and store management system built for a bookstore and stationery business. It brings book and stationery inventory together in one application, with tools for managing customers, suppliers, categories, products, purchases, sales, and users. The dashboard presents key business figures and recent customer activity, while the product management workflow supports different product types and book-cover image uploads. Staff can record purchases from suppliers, browse and filter products at the point of sale, add items to a shopping cart, complete sales, and generate customer receipts. The system also includes sales and purchase records and business reports to support day-to-day store operations.",
    projectReflection:
      "BookHub POS is my second full-stack project, and I built it to apply what I had learned from my first POS system in a more focused business domain: bookstore and stationery management. This project gave me an opportunity to deepen my understanding of how frontend interfaces, backend APIs, and database models work together to support real business workflows. I practiced designing features around different product types, handling product information and image uploads, managing purchases and stock, and connecting the point-of-sale interface with cart and sales operations. I also gained more experience building management dashboards, organizing customer and supplier records, and generating sales receipts. Compared with my first full-stack project, this experience helped me think more carefully about business requirements, data relationships, and how separate features should work together as one complete application. It strengthened my confidence in developing practical full-stack systems and gave me a clearer understanding of the challenges involved in building software for real-world businesses.",
    imgDetail: [
      "/img/project5/img5-1.webp",
      "/img/project5/img5-2.webp",
      "/img/project5/img5-3.webp",
      "/img/project5/img5-4.webp",
      "/img/project5/img5-5.webp",
      "/img/project5/img5-6.webp",
    ],
    code: "https://github.com/chetraemm-del/html-project",
    category: "fullStack",
    techStack: [
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: SiCss },
      { name: "JavaScript", icon: SiJavascript },
      { name: "React", icon: SiReact },
      { name: "Tailwind", icon: SiTailwindcss },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "MongoDB", icon: SiMongodb },
    ],
  },
  {
    id: 7,
    title: "Library Management System",
    imgPoster: "img/project7/poster7.webp",
    description:
      "Library Management System is a full-stack web application built to manage the daily operations of a library. It provides tools for managing books, categories, members, system users, borrowing and returning transactions, and library activity reports. The application includes authentication and role-based access control, a dashboard for viewing library statistics, and book image uploads. It connects a React frontend with a Node.js and Express backend, using MongoDB to store and manage library data. The system is deployed with the frontend hosted on Vercel and the backend on Render.",
    projectReflection:
      "This project helped me expand my full-stack development experience by building a system around real library workflows. I practiced designing and connecting RESTful APIs with a React frontend, structuring MongoDB data with Mongoose, and implementing authentication with JWT and role-based authorization. I also gained hands-on experience with secure HTTP-only cookies, password hashing, request validation and protection, and image uploads using Multer and Cloudinary. Working through book, member, borrowing, and return management helped me understand how related data and business rules need to work together. Deploying the frontend and backend separately also gave me practical experience configuring production environment variables, CORS, MongoDB Atlas, Vercel, and Render. Overall, this project strengthened my ability to build, secure, and deploy a complete MERN stack application.",
    imgDetail: [
      "/img/project7/img7-1.webp",
      "/img/project7/img7-2.webp",
      "/img/project7/img7-3.webp",
      "/img/project7/img7-4.webp",
      "/img/project7/img7-5.webp",
      "/img/project7/img7-6.webp",
    ],
    code: "https://github.com/chetraemm-del/Library-Management-System",
    category: "fullStack",
    techStack: [
      { name: "JavaScript", icon: SiJavascript },
      { name: "React", icon: SiReact },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Vite", icon: SiVite },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "MongoDB", icon: SiMongodb },
    ],
  },
  {
    id: 6,
    title: "Khmer Heritage",
    // Add your images to public/img/project6/ using these exact filenames.
    imgPoster: "img/project6/poster6.webp",
    description:
      "Khmer Heritage is a Khmer-language digital platform created to share knowledge about Cambodia's history, civilization, culture, traditional arts, and national heritage. It uses a clean Modern Editorial design to make cultural and historical content easy and enjoyable to explore. Visitors can browse featured and recent articles, discover ancient temples and Khmer culture, and read detailed stories about Cambodia's heritage.",
    projectReflection:
      "I built Khmer Heritage as a personal project to strengthen my frontend development skills with React.js and Tailwind CSS while exploring how thoughtful design can support cultural education. Through this project, I practiced building reusable components and page layouts, implementing client-side navigation with React Router DOM, and managing shared application state with the Context API. I also worked with LocalStorage to keep saved articles available between visits. Designing the site around Khmer history and culture helped me combine frontend development practice with a meaningful topic, while improving my ability to create an accessible, organized, and responsive editorial experience.",
    imgDetail: [
      "/img/project6/img6-1.webp",
      "/img/project6/img6-2.webp",
      "/img/project6/img6-3.webp",
      "/img/project6/img6-4.webp",
      "/img/project6/img6-5.webp",
      "/img/project6/img6-6.webp",
    ],
    code: "https://github.com/chetraemm-del/khmer-heritage",
    category: "frontend",
    techStack: [
      { name: "JavaScript", icon: SiJavascript },
      { name: "React", icon: SiReact },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Vite", icon: SiVite },
    ],
  },
];

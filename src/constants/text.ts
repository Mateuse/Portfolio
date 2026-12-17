import images from "./images";
const name = "Emanuel Mateus";
const description = "I’m a senior full stack software engineer in Montreal. I build products end to end, from Django and Node.js APIs to React web apps and React Native mobile apps, and I care most about the parts that have to hold up: authentication, integrations and data that stays in sync. Across CBC, Microsoft, John Hancock and now Billdr, my work has supported products used by millions of people.";
const aboutOneLiner = "I build <span>Products</span><br/>from <span>API to App</span>";
const workOneLiner = "My <span>Experience</span>";
const projectsOneLiner = "My <span>Projects</span>";
const skillsOneLiner = "My <span>Skills</span>";

const work = [
    {
        company: "Billdr",
        title: "Senior Software Engineer",
        start: "October 2025",
        end: "Present",
        responsibilities: [
            "Designed and built the React Native mobile app from the ground up for admins and field workers, with real-time updates over server-sent events, push notifications, a full photo editor for annotating site photos (drawing, shapes, arrows, text and cropping), and OCR for expense receipts.",
            "Built the construction scheduling suite in Django and React (Gantt chart, dependencies, critical path), now running 7,800+ schedules; virtualized rendering cut editor load on large schedules from 4.5 s to 0.25 s.",
            "Re-architected the QuickBooks Online integration for 340+ companies as an event-driven, two-way sync engine at the project level, with idempotent webhook processing, conflict resolution and an extensible mapping layer for new record types.",
            "Owned authentication and access control across the REST API, web and mobile apps: JWT-based accounts, plus admin and field-worker roles that limit field workers to their assigned projects and scope every write to the company's own data.",
            "Built Billdr's MCP server so users can work with their projects, quotes, invoices and schedules from Claude, with OAuth 2.0 sign-in.",
            "Built the Zapier app on a public OpenAPI schema (project, client, quote and invoice triggers and actions) and integrated Firecrawl and Statsig analytics."
        ],
        image: images.billdr
    },
    {
        company: "John Hancock",
        title: "Full Stack Software Engineer",
        start: "March 2023",
        end: "October 2025",
        responsibilities: [
            "Built a Time-based One-Time Password (TOTP) system using Node.js and React, enhancing authentication across login, registration, and account workflows and improving platform security.",
            "Developed scalable onboarding flows using React, .NET, Node.js, and SQL, enabling faster user registration for a new product line.",
            "Engineered a Node.js middleware integrating with LDAP/Active Directory to streamline user identity verification, improving reliability in enterprise authentication processes.",
            "Mentored junior engineers through code reviews and technical design feedback, increasing overall team velocity and technical depth.",
            "Rolled out a homegrown feature flag system using application settings in Node.js and React applications, reducing deployment risk and enabling controlled rollouts and A/B tests, decreasing time-to-release by 10%."
        ],
        image: images.manulife
    },
    {
        company: "Microsoft",
        title: "Software Engineer",
        start: "March 2022",
        end: "February 2023",
        responsibilities: [
            "Built a personalized Follow Topic feature using React and .NET, increasing user engagement on MSN by 27%.",
            "Developed and deployed the Topics for You page using .NET and React, delivering a tailored content experience and driving a 2.4% increase in topic-specific ad revenue.",
            "Extended .NET APIs to support new MSN content features, enabling faster delivery of editorial updates.",
            "Created interactive news carousels in React for category-specific content, enhancing content discoverability and visual appeal.",
            "Served on the Livesite Excellence Crew, producing training material and diagnostic queries that reduced incident resolution time and improved operational response."

        ],
        image: images.microsoftLogo
    },
    {
        company: "CBC",
        title: "Software Engineer",
        start: "April 2019",
        end: "March 2022",
        responsibilities: [
            "Built scalable microservices in Python using RabbitMQ and Celery to process thousands of media files daily, automating core media workflows.",
            "Developed an internal monitoring dashboard using Angular, Flask, and MongoDB to enable real-time tracking of media pipeline health, reducing response time to failures.",
            "Automated the deployment of broadcasting systems using Ansible, Jenkins, and Python, streamlining releases and reducing configuration errors.",
            "Implemented media transcoding pipelines using FFmpeg and Python, ensuring compatibility of video and audio content across multiple platforms."
        ],
        image: images.cbcLogo
    }
]

const projects = [
    {
        name: "Yahoo Fantasy Analyzer",
        description: "Analyzes Yahoo Fantasy Hockey data to provide users with insights on their team's performance.",
        technologies: ["React", "Golang", "SQL", "Redis"],
        github: "https://github.com/Mateuse/yahoo-fantasy-analyzer",
        finished: true
    },
    {
        name: "Wheel Snipe Celly",
        description: "A Hockey related blog analyzing plays made in the sport",
        technologies: ["Hugo", "HTML", "JavaScript", "Scss"],
        github: "https://github.com/Mateuse/wheelSnipeCelly",
        website: "https://wheelsnipecelly.info/",
        finished: true
    },
    {
        name: "Fantasy Hockey",
        description: "A fantasy hockey application allowing users to manage their fantasy hockey league",
        technologies: ["Angular", "NestJS", "MongoDB"],
        github: "https://github.com/Mateuse/hockey",
        finished: true
    },
    {
        name: "ShareMe",
        description: "Photo sharing application allowing users to add, comment, save, and view photos",
        technologies: ["React", "SanityCMS"],
        github: "https://github.com/Mateuse/share_me",
        finished: true
    }
]

const skills = [
    { name: "TypeScript", img: images.typescript },
    { name: "React", img: images.react },
    { name: "React Native", img: images.mobile },
    { name: "Python", img: images.python },
    { name: "Django", img: images.django },
    { name: "Node.js", img: images.node },
    { name: "C#", img: images.csharp },
    { name: "Golang", img: images.go },
    { name: "SQL", img: images.sql },
    { name: "MongoDB", img: images.mongodb },
    { name: "Celery", img: images.celery },
    { name: "RabbitMQ", img: images.rabbitmq },
    { name: "Angular", img: images.angular },
    { name: "Git", img: images.git }
]

const newOpportunities = "I am currently open to new opportunities and am excited to bring my skills and experience to a new role. If you have an opportunity that you think would be a good fit, please don't hesitate to contact me. I would love to hear from you and discuss how I can contribute to your team.";
const notLooking = "I’m always happy to chat about engineering, products or an interesting problem. Whether you have a question or just want to say hi, send me a message and I’ll get back to you.";

export default {
    name,
    description,
    aboutOneLiner,
    workOneLiner,
    work,
    skillsOneLiner,
    projectsOneLiner,
    projects,
    skills,
    newOpportunities,
    notLooking
}
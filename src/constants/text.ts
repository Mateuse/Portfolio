import images from "./images";
const name = "Emanuel Mateus";
const description = "Senior software engineer with seven years building and scaling production systems, from distributed services to cross-platform mobile. I own critical systems end to end, from security and data integrity to the integrations businesses run on, and I do my best work where product, platform and reliability meet.";
const aboutOneLiner = "Areas of <span>Expertise</span>";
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
            "Initiated and carried out a full redesign of the QuickBooks Online integration for 340+ companies after identifying recurring sync errors in the original implementation; the event-driven, two-way engine uses idempotent webhook processing and conflict resolution to keep both systems in sync without data loss.",
            "Built the construction scheduling suite in Django and React (Gantt chart, dependencies, critical path), now running 7,800+ schedules; identified its performance as a product priority and introduced virtualized rendering, cutting editor load on large schedules from 4.5 s to 0.25 s.",
            "Owned authentication and access control across the REST API, web and mobile apps: JWT-based accounts, with role permissions scoped to assigned projects and company data.",
            "Built Billdr's MCP server so users can work with their projects, quotes, invoices and schedules from Claude, with OAuth 2.0 sign-in.",
            "Developed core features of the React Native mobile app for admins and field workers: real-time updates over server-sent events, push notifications, a photo editor for annotating site photos, and OCR for expense receipts.",
            "Reduced CI run time from 20 minutes to 5 by eliminating unnecessary fixture reloads and caching shared test data; contributed to production logging and monitoring in Sentry and Logfire.",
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
            "Designed and built a complete TOTP multi-factor authentication system single-handedly, from the API to the login, registration and account-management flows, in React and Node.js. Migrated every user off email-based codes, strengthening account security and compliance.",
            "Built a feature-flag system and its control portal from scratch for all internal applications. Flags were defined through environment configuration and switched on or off per environment from the portal, so features shipped safely behind a flag without waiting for a full test review, and each feature could be tested on its own in staging. The system also supported controlled rollouts and A/B tests, and cut time to production by 10%.",
            "Engineered a Node.js middleware layer between LDAP / Active Directory and the company’s in-house applications, giving them one shared, secure way to verify identity and access directory data.",
            "Developed scalable onboarding flows for a new product line with React, .NET, Node.js and SQL, enabling faster user registration.",
            "Mentored interns and junior developers through code reviews and technical design feedback, reinforcing sound engineering practices and problem-solving."
        ],
        image: images.manulife
    },
    {
        company: "Microsoft",
        title: "Software Engineer",
        start: "March 2022",
        end: "February 2023",
        responsibilities: [
            "Built the follow-topic system for MSN in React and .NET, letting readers follow the subjects they care about; engagement on followed topics rose by up to 27%.",
            "Designed and shipped the ‘Topics for You’ page, a personalized feed built from each reader’s preferences. Sharper content targeting lifted ad revenue on topic pages by 2.4%.",
            "Extended MSN’s .NET APIs to support new content features, allowing editorial improvements to reach readers faster.",
            "Built React and .NET news carousels that present dynamic categories across MSN News."
        ],
        image: images.microsoftLogo
    },
    {
        company: "CBC",
        title: "Software Engineer",
        start: "April 2019",
        end: "March 2022",
        responsibilities: [
            "Joined full time in 2019 after two internships with the team.",
            "Implemented microservices to process high-volume media files (10K+ daily) using Python, RabbitMQ, and Celery.",
            "Built and maintained an internal monitoring tool for media pipelines using Flask, Angular, and MongoDB.",
            "Integrated continuous deployment for thousands of broadcasting devices using Ansible, Python, and Jenkins.",
            "Created Python workflows that modify and distribute large-scale media content to internal applications."
        ],
        image: images.cbcLogo
    },
    {
        company: "CBC",
        title: "DevOps Intern",
        start: "April 2018",
        end: "September 2018",
        responsibilities: [
            "Automated the deployment and configuration of broadcast network devices with Python, Jenkins and NetBox.",
            "Built Ansible and Jenkins jobs to reconfigure audio equipment in bulk, replacing manual device-by-device changes."
        ],
        image: images.cbcLogo
    },
    {
        company: "CBC",
        title: "Full Stack Developer Intern",
        start: "April 2017",
        end: "September 2017",
        responsibilities: [
            "Built an internal Angular and Flask application to monitor the status of media workflows.",
            "Refactored the Python microservices that process media files."
        ],
        image: images.cbcLogo
    },
    {
        company: "Rogers",
        title: "Software Developer Intern",
        start: "September 2016",
        end: "December 2016",
        responsibilities: [
            "Built an internal file-sharing and employee rewards application in PHP and JavaScript.",
            "Automated recurring debugging tasks for technicians with Python."
        ]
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
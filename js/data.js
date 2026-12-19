/**
 * Muhammad Maaz — Portfolio Data Store
 * Centralized content for personal details, skills, projects, and education.
 */

const portfolioData = {
    personal: {

        name: "Muhammad Maaz",
        firstName: "Muhammad",
        lastName: "Maaz",
        monogram: "MM",
        title: "Full Stack Web Developer",
        badge: "Open for Opportunities",
        email: "maaazz714@gmail.com",
        phone: "+92 313 8272258",
        phoneSecondary: "+92 335 0837884",
        location: "Karachi, Pakistan",
        languages: "English, Urdu",
        github: "https://github.com/maaz2008",
        linkedin: "https://www.linkedin.com/in/muhammad-maaz-283559367",
        introGreeting: "Hello, I'm",
        heroSubtitle: "Turning ideas into elegant, responsive, and functional digital experiences.",
        heroBio: "I build modern web applications by combining refined frontend interfaces with structured PHP & Laravel backends and relational MySQL databases. Passionate about clean code, thoughtful UI/UX, and practical problem-solving.",
        profileImage: "assets/images/1.Maaz-ivory.png",
        stats: [
            { value: "5+", label: "Projects Completed" },
            { value: "12+", label: "Technologies" },
            { value: "2+", label: "Years of Learning" }
        ]
    },

    contactForm: {
        provider: "jotform",
        formId: "263504821785058",
        submitUrl: "https://api.jotform.com/form-backend/submit",
        submissionKey: "fb2_primary.eyJ2ZXJzaW9uIjoxLCJmb3JtX2lkIjoiMjYzNTA0ODIxNzg1MDU4IiwidXNlcm5hbWUiOiJndWVzdF80NmVjOGRlNmI0YjMyNDUyIiwid2Vic2l0ZV9pZCI6Im11aGFtbWFkLW1hYXotcG9ydGZvbGlvLWNvbnRhY3QiLCJmaWVsZHMiOlt7Im5hbWUiOiJuYW1lIiwibGFiZWwiOiJOYW1lIiwicWlkIjoiMiIsInR5cGUiOiJ0ZXh0IiwicmVxdWlyZWQiOnRydWV9LHsibmFtZSI6ImVtYWlsIiwibGFiZWwiOiJFbWFpbCIsInFpZCI6IjMiLCJ0eXBlIjoiZW1haWwiLCJyZXF1aXJlZCI6dHJ1ZX0seyJuYW1lIjoic3ViamVjdCIsImxhYmVsIjoiU3ViamVjdCIsInFpZCI6IjQiLCJ0eXBlIjoidGV4dCIsInJlcXVpcmVkIjp0cnVlfSx7Im5hbWUiOiJtZXNzYWdlIiwibGFiZWwiOiJNZXNzYWdlIiwicWlkIjoiNSIsInR5cGUiOiJ0ZXh0YXJlYSIsInJlcXVpcmVkIjp0cnVlfV19.fd9a0340de1f5b2a44512da3abfde109fddc7bbc3cb2da3f5d747353bf982054",
        recipientEmail: "maaazz714@gmail.com"
    },

    about: {
        lead: "I am a dedicated Full Stack Web Developer based in Karachi, Pakistan, with hands-on experience building responsive websites and database-driven web applications using HTML5, CSS3, Bootstrap, Tailwind CSS, JavaScript, jQuery, PHP, Laravel, and MySQL.",
        body: "Currently pursuing my Intermediate (Pre-Engineering) alongside the ACCP AI program at Aptech Computer Education, my journey is driven by curiosity, systematic problem-solving, and a deep appreciation for clean design.",
        expanded: "Whether crafting accessible, mobile-first user interfaces or architecting MVC backends with normalized relational databases, I focus on maintainability, clarity, and reliable performance. My background in Graphic Designing also informs my attention to typography, spacing, and visual hierarchy.",
        highlights: [
            {
                icon: "code",
                title: "Frontend Craft",
                text: "Responsive, accessible interfaces built with HTML5, CSS3, Bootstrap, Tailwind CSS, JavaScript, and jQuery."
            },
            {
                icon: "server",
                title: "Backend Architecture",
                text: "Structured server-side logic, authentication, and MVC workflows using PHP and Laravel."
            },
            {
                icon: "database",
                title: "Database Design",
                text: "Normalized MySQL schemas, foreign-key relationships, and dependable CRUD operations."
            },
            {
                icon: "sparkles",
                title: "Problem Solving",
                text: "Methodical debugging, version control with Git & GitHub, and continuous learning in AI-assisted workflows."
            }
        ]
    },

    technologies: [
        // Frontend (6)
        {
            id: "html5",
            name: "HTML5",
            category: "frontend",
            categoryLabel: "Frontend",
            role: "Semantic markup, accessible document structure, and SEO-friendly page hierarchy.",
            svg: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M1.5 0h21l-1.9 21.2-8.6 2.8-8.6-2.8L1.5 0zm17.4 5.3H5.1l.4 4.5h12.9l-.5 5.6-5.9 1.6-5.9-1.6-.3-3.4H3.1l.6 5.8 8.3 2.3 8.3-2.3 1.1-12.5z"/></svg>`
        },
        {
            id: "css3",
            name: "CSS3",
            category: "frontend",
            categoryLabel: "Frontend",
            role: "Modern layouts with Flexbox & Grid, custom properties, responsive media queries, and refined transitions.",
            svg: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M1.5 0h21l-1.9 21.2-8.6 2.8-8.6-2.8L1.5 0zm16.9 8.2l.2-2.9H4.9l.7 8.2h11.7l-.4 4.5-4.9 1.3-4.9-1.3-.3-3.3H4.1l.5 5.8 7.4 2.1 7.4-2.1.8-8.9H7.8l-.3-2.9h10.9z"/></svg>`
        },
        {
            id: "bootstrap",
            name: "Bootstrap",
            category: "frontend",
            categoryLabel: "Frontend",
            role: "Mobile-first responsive grid systems, reusable UI components, and rapid interface prototyping.",
            svg: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm3.87 14.51c-.42.92-1.17 1.48-2.24 1.69v.03c1.23.23 2.05.86 2.45 1.88.42 1.03.36 2.31-.19 3.37-.58 1.11-1.52 1.89-2.83 2.34-1.29.43-2.88.54-4.76.54H3.8V6.64h4.48c1.78 0 3.28.1 4.49.52 1.2.42 2.08 1.14 2.62 2.16.53 1.02.58 2.22.15 3.19-.28.64-.69 1.17-1.23 1.57.19.14.38.28.56.43zm-4.32-4.99c0-.62-.21-1.05-.62-1.3-.4-.25-1.06-.38-1.97-.38H6.55v3.42h2.41c.88 0 1.54-.14 1.95-.41.42-.28.64-.73.64-1.33zm.45 6.43c0-.75-.24-1.28-.73-1.58-.49-.3-1.27-.45-2.33-.45H6.55v4.13h2.44c1.07 0 1.84-.15 2.32-.46.49-.32.69-.87.69-1.64z"/></svg>`
        },
        {
            id: "tailwind",
            name: "Tailwind CSS",
            category: "frontend",
            categoryLabel: "Frontend",
            role: "Utility-first styling for clean, consistent design systems and rapid responsive layouts.",
            svg: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"/></svg>`
        },
        {
            id: "javascript",
            name: "JavaScript",
            category: "frontend",
            categoryLabel: "Frontend",
            role: "Interactive DOM manipulation, asynchronous Fetch workflows, form validation, and dynamic UI state.",
            svg: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.221.24 1.02-.69 1.486-1.891 1.365-.96-.15-1.41-.6-1.936-1.455l-1.874 1.094c.345.75.765 1.26 1.305 1.62 1.336.9 3.511.87 4.757-.105 1.14-.855 1.502-2.31 1.107-3.69l-.017-.031zm-9.362-7.859h-2.31v6.78c0 1.545-.075 2.115-.555 2.595-.495.495-1.185.6-2.145.45-.63-.105-1.125-.39-1.5-.78l-1.335 1.485c.675.765 1.62 1.2 2.76 1.275 1.35.09 2.55-.315 3.39-1.125.96-.945 1.095-2.22 1.095-4.14v-6.54h-1.001z"/></svg>`
        },
        {
            id: "jquery",
            name: "jQuery",
            category: "frontend",
            categoryLabel: "Frontend",
            role: "Streamlined DOM traversal, event handling, AJAX requests, and cross-browser UI interactions.",
            svg: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.002 0c-4.48 0-8.2 2.766-9.878 6.644 2.24-1.218 4.79-1.42 7.07-.723 2.19.67 4.09 2.215 5.25 4.148 1.16 1.933 1.48 4.298.92 6.47-.56 2.172-1.97 4.032-3.84 5.178 3.5-.785 6.45-3.08 7.96-6.19 1.51-3.11 1.45-6.73-.18-9.8C17.67 2.66 15.01 0 12.002 0zm-2.8 9.355c-1.38.288-2.6.992-3.56 1.98-1.78 1.83-2.33 4.47-1.51 6.89 1.12-1.74 2.87-2.94 4.88-3.41 1.08-.25 2.2-.23 3.25.07-.46-.77-1.07-1.42-1.78-1.92-.68-.48-1.47-.79-2.28-.82z"/></svg>`
        },

        // Backend (2)
        {
            id: "php",
            name: "PHP",
            category: "backend",
            categoryLabel: "Backend",
            role: "Server-side web logic, session management, secure form handling, and dynamic page rendering.",
            svg: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-7.6 14.8h-1.6l1.7-8h2.6c1.1 0 1.9.2 2.4.7.5.5.7 1.2.5 2.1-.2.9-.6 1.7-1.3 2.2-.7.6-1.7.9-2.9.9h-.8l-.6 2.1zm2.3-3.8h.9c.6 0 1.1-.1 1.4-.4.3-.3.5-.7.6-1.2.1-.5.1-.8-.1-1.1-.2-.2-.6-.4-1.1-.4h-1.1l-.6 3.1zm6.7 3.8h-1.6l1.7-8h1.6l-.7 3.2h2.6c1.1 0 1.9.2 2.4.7.5.5.7 1.2.5 2.1-.2.9-.6 1.7-1.3 2.2-.7.6-1.7.9-2.9.9h-.8l-.6 2.1zm2.3-3.8h.9c.6 0 1.1-.1 1.4-.4.3-.3.5-.7.6-1.2.1-.5.1-.8-.1-1.1-.2-.2-.6-.4-1.1-.4h-1.1l-.6 3.1zm7.1 3.8h-1.6l.7-3.3h-2.1l-.3 1.5h-1.6l1.7-8h1.6l-.7 3.3h2.1l.7-3.3h1.6l-1.7 8z"/></svg>`
        },
        {
            id: "laravel",
            name: "Laravel",
            category: "backend",
            categoryLabel: "Backend",
            role: "MVC architecture, Eloquent ORM, Blade templating, authentication, routing, and database migrations.",
            svg: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.7 5.2l4.3-2.5 4.3 2.5v5l-4.3 2.5-4.3-2.5v-5zm0 8.6l4.3 2.5 4.3-2.5v-5l-4.3 2.5-4.3-2.5v5zm12.3-6.2l-3.3-1.9v2.5l2 1.1-6.7 3.9-6.7-3.9 2-1.1V5.7L4 7.6v8.8l8 4.6 8-4.6V7.6z"/></svg>`
        },

        // Database (1)
        {
            id: "mysql",
            name: "MySQL",
            category: "database",
            categoryLabel: "Database",
            role: "Relational schema design, normalized tables, foreign keys, indexed queries, and ACID data integrity.",
            svg: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 3.79 2 6v12c0 2.21 4.48 4 10 4s10-1.79 10-4V6c0-2.21-4.48-4-10-4zm0 2c4.42 0 8 1.34 8 2s-3.58 2-8 2-8-1.34-8-2 3.58-2 8-2zm0 16c-4.42 0-8-1.34-8-2v-3.23c1.82 1.07 4.71 1.73 8 1.73s6.18-.66 8-1.73V18c0 .66-3.58 2-8 2zm0-5.5c-4.42 0-8-1.34-8-2V9.27c1.82 1.07 4.71 1.73 8 1.73s6.18-.66 8-1.73V12.5c0 .66-3.58 2-8 2z"/></svg>`
        },

        // Tools (3)
        {
            id: "git",
            name: "Git",
            category: "tools",
            categoryLabel: "Tools",
            role: "Distributed version control, branching strategies, clean commit history, and collaborative merges.",
            svg: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.546 10.93L13.067.452a1.55 1.55 0 0 0-2.188 0L8.708 2.627l2.76 2.76a1.838 1.838 0 0 1 2.327 2.341l2.66 2.66a1.838 1.838 0 0 1 1.9 3.039 1.839 1.839 0 0 1-2.6 0 1.839 1.839 0 0 1-.401-2.002l-2.482-2.482v6.533a1.839 1.839 0 1 1-1.512-.072V8.815a1.839 1.839 0 0 1-.997-2.411L7.63 3.672.454 10.848a1.55 1.55 0 0 0 0 2.188l10.48 10.479a1.55 1.55 0 0 0 2.186 0l10.426-10.426a1.55 1.55 0 0 0 0-2.159z"/></svg>`
        },
        {
            id: "github",
            name: "GitHub",
            category: "tools",
            categoryLabel: "Tools",
            role: "Remote repository hosting, pull requests, issue tracking, and open-source project collaboration.",
            svg: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>`
        },
        {
            id: "xampp",
            name: "XAMPP",
            category: "tools",
            categoryLabel: "Tools",
            role: "Local Apache & MySQL server orchestration, phpMyAdmin database management, and offline testing.",
            svg: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.005 0C5.372 0 0 5.373 0 12c0 6.627 5.372 12 12.005 12 6.627 0 11.995-5.373 11.995-12 0-6.627-5.368-12-11.995-12zm-3.8 6.4h2.2l1.4 2.8 1.4-2.8h2.2l-2.5 4.4 2.6 4.8h-2.2l-1.5-3-1.5 3h-2.2l2.6-4.8-2.5-4.4zm7.6 9.2h-7.6v-1.6h7.6v1.6zm0-8.4h-7.6V5.6h7.6v1.6z"/></svg>`
        }
    ],

    projects: [
        {
            id: "lawyer-portal",
            title: "Lawyer Appointment Portal",
            category: "Full Stack Web Application",
            description: "A comprehensive legal consultation and appointment booking ecosystem built with Laravel, PHP, and MySQL. Features verified attorney profiles, practice area filtering, dynamic appointment scheduling, and client consultation management.",
            technologies: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "JavaScript", "HTML5"],
            image: "assets/images/lawyer-portal.png",
            githubUrl: "https://github.com/maaz2008/lawyers_website.git",
            liveUrl: ""
        },
        {
            id: "fanhub-portal",
            title: "Fan Hub Plus — Fandom Universe Portal",
            category: "Full Stack Web Application",
            description: "An end-to-end full stack web application uniting global fandom communities across 8 core categories including Anime, Gaming, Movies, and Comics. Features role-based access control, community publishing, and media archives.",
            technologies: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "JavaScript", "Blade"],
            image: "assets/images/fanhub.png",
            githubUrl: "https://github.com/khizarahmed2312/fanhub",
            liveUrl: ""
        },
        {
            id: "focus-flow",
            title: "FocusFlow — Deep Work & Productivity App",
            category: "Frontend Productivity Application",
            description: "A productivity and deep work application engineered to eliminate distractions and accelerate daily output. Features interactive Pomodoro timers, habit streak analytics, AI Focus coaching with FlowBot, and ambient soundscapes.",
            technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap 5", "jQuery", "Web Audio API"],
            image: "assets/images/focus-flow.png",
            githubUrl: "https://github.com/khizarahmed2312/Focus-Flow",
            liveUrl: ""
        },
        {
            id: "toyo-toys",
            title: "Toyo Toys — E-Commerce Store",
            category: "Frontend E-Commerce Experience",
            description: "An engaging e-commerce storefront for toys, action figures, RC cars, building blocks, and collectibles. Features dynamic category filtering, an interactive product comparison modal, promotional deals, and responsive layouts.",
            technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap 5", "JSON"],
            image: "assets/images/toyo-toys.png",
            githubUrl: "https://github.com/maaz2008/Toyo-Toys-Project.git",
            liveUrl: ""
        },
        {
            id: "calligraphy-art",
            title: "Calligraphy Art — Heritage & Modern Scripts",
            category: "Educational & Cultural Web Platform",
            description: "A cultural and educational platform celebrating traditional and modern calligraphy across Arabic, Greek, and Indic scripts. Features interactive script discovery, tailored learning tracks, stroke practice guides, and an artisan gallery.",
            technologies: ["HTML5", "CSS3", "JavaScript", "CSS Grid", "Responsive Design"],
            image: "assets/images/calligraphy-art.png",
            githubUrl: "https://github.com/maaz2008/CalligraphyArt-Project.git",
            liveUrl: ""
        }
    ],

    education: [
        {
            period: "2024 — 2026 (Expected)",
            status: "In Progress",
            title: "Intermediate (Pre-Engineering)",
            institution: "GDBC Gulistan-e-Johar No. 1 — Karachi Board",
            type: "Academic Education",
            description: "Focused on analytical thinking, mathematics, physics, and computational problem-solving."
        },
        {
            period: "Currently Enrolled",
            status: "Ongoing",
            title: "ACCP AI (Aptech Certified Computer Professional in AI)",
            institution: "Aptech Computer Education",
            type: "Professional Program",
            description: "Intensive professional training in full stack web development, software engineering, and modern AI application integration."
        },
        {
            period: "2022 — 2024",
            status: "Completed",
            title: "Matriculation (Science Group)",
            institution: "CAA Model School-2 — Karachi Board",
            type: "Academic Education",
            description: "Built strong foundations in science, computer science fundamentals, and mathematics."
        },
        {
            period: "Completed",
            status: "Certified",
            title: "Certification in Graphic Designing",
            institution: "Kent Institute of Information Technology",
            type: "Certification",
            description: "Trained in visual hierarchy, UI/UX aesthetics, color theory, typography, and digital design principles."
        }
    ]
};

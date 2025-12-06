/* Translations */
const translations = {
    fr: {
        nav: {
            about: "À propos",
            skills: "Compétences",
            projects: "Projets",
            contact: "Contact"
        },
        hero: {
            greeting: "Bonjour, je suis",
            role: "Étudiant en Ingénierie Informatique et Réseaux",
            desc: "Spécialisé en développement logiciel et architectures backend. Passionné par la création de solutions robustes avec Java, Spring Boot et les technologies modernes.",
            btn_projects: "Voir mes projets"
        },
        about: {
            title: "À Propos",
            p1: "Étudiant en cinquième année de génie informatique à l'EMSI, je suis passionné par l'informatique et les nouvelles technologies. Mon parcours m'a permis d'acquérir de solides compétences en <strong>Java</strong>, <strong>Spring Boot</strong>, et en conception <strong>UML</strong>.",
            p2: "Actuellement à la recherche d'un stage PFE en développement Java pour mettre en pratique mes compétences et contribuer à des projets techniques innovants.",
            school: "EMSI – École Marocaine des Sciences de l'Ingénieur",
            degree: "Cinquième année en génie informatique et réseaux",
            year: "Diplôme prévu : 2026 | Marrakech, Maroc",
            stats: {
                years: "Années d'études spécialisées",
                projects: "Projets Majeurs",
                langs: "Langues Parlées"
            }
        },
        skills: {
            title: "Compétences et Expertise",
            dev: "Développement",
            backend: "Backend & Frameworks",
            data: "Data & AI",
            devops: "DevOps & Outils"
        },
        projects: {
            title: "Projets Récents",
            p1: {
                title: "Application web de marché freelance",
                subtitle: "Hay2Agency | Full-Stack Dev",
                desc: "Création d'une plateforme full-stack reliant clients et freelances. Gestion des projets et utilisateurs. Backend solide avec Spring Boot et PostgreSQL."
            },
            p2: {
                title: "Système de présence par reconnaissance faciale",
                subtitle: "Desktop Application",
                desc: "Reconnaissance faciale pour l'enregistrement automatique des présences. Réduction des erreurs manuelles et amélioration du suivi."
            },
            p3: {
                title: "Système de gestion des patients",
                subtitle: "Desktop Application",
                desc: "Gestion efficace des dossiers patients, rendez-vous et historique médical. Opérations CRUD sécurisées."
            }
        },
        contact: {
            title: "Contactez-moi",
            text: "Intéressé par mon profil ? N'hésitez pas à me contacter pour discuter de nouvelles opportunités.",
            footer: "&copy; 2025 Anas El Malyari. Tous droits réservés."
        }
    },
    en: {
        nav: {
            about: "About",
            skills: "Skills",
            projects: "Projects",
            contact: "Contact"
        },
        hero: {
            greeting: "Hello, I am",
            role: "Computer & Network Engineering Student",
            desc: "Specialized in software development and backend architectures. Passionate about building robust solutions with Java, Spring Boot, and modern technologies.",
            btn_projects: "View My Projects"
        },
        about: {
            title: "About Me",
            p1: "Fifth-year Computer Engineering student at EMSI, I am passionate about IT and new technologies. My journey has allowed me to acquire solid skills in <strong>Java</strong>, <strong>Spring Boot</strong>, and <strong>UML</strong> design.",
            p2: "Currently looking for a PFE internship in Java development to put my skills into practice and contribute to innovative technical projects.",
            school: "EMSI – Moroccan School of Engineering Sciences",
            degree: "Fifth year in Computer Engineering and Networks",
            year: "Expected Graduation: 2026 | Marrakech, Morocco",
            stats: {
                years: "Years of Specialized Study",
                projects: "Major Projects",
                langs: "Spoken Languages"
            }
        },
        skills: {
            title: "Skills & Expertise",
            dev: "Development",
            backend: "Backend & Frameworks",
            data: "Data & AI",
            devops: "DevOps & Tools"
        },
        projects: {
            title: "Recent Projects",
            p1: {
                title: "Freelance Marketplace Web App",
                subtitle: "Hay2Agency | Full-Stack Dev",
                desc: "Created a full-stack platform connecting clients and freelancers. Project and user management. Solid backend with Spring Boot and PostgreSQL."
            },
            p2: {
                title: "Facial Recognition Attendance System",
                subtitle: "Desktop Application",
                desc: "Facial recognition for automatic attendance recording. Reduced manual errors and improved tracking."
            },
            p3: {
                title: "Patient Management System",
                subtitle: "Desktop Application",
                desc: "Efficient management of patient records, appointments, and medical history. Secure CRUD operations."
            }
        },
        contact: {
            title: "Contact Me",
            text: "Interested in my profile? Feel free to contact me to discuss new opportunities.",
            footer: "&copy; 2025 Anas El Malyari. All rights reserved."
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Navigation Toggle ---
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');

            // Toggle icon between bars and times
            const icon = menuToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    // --- Smooth Scroll ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Language Switcher ---
    const langBtns = document.querySelectorAll('.lang-btn');

    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            langBtns.forEach(b => b.classList.remove('active'));
            // Add active to clicked
            btn.classList.add('active');

            const lang = btn.getAttribute('data-lang');
            updateLanguage(lang);
        });
    });

    function updateLanguage(lang) {
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const keys = key.split('.');
            let text = translations[lang];

            keys.forEach(k => {
                if (text) text = text[k];
            });

            if (text) {
                // If the element has inner structures we want to preserve (like bold tags in about section), use innerHTML
                if (key === 'about.p1') {
                    element.innerHTML = text;
                } else {
                    element.textContent = text;
                }
            }
        });

        // Update document language attribute
        document.documentElement.lang = lang;
    }

});

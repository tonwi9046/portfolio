/* =========================================
   TONWI PORTFOLIO 
========================================= */

const careerRoles = ["Data Analyst", "ML Engineer", "Web Developer"];
const roleElement = document.querySelector("#typing-role");
let roleIndex = 0, charIndex = 0, deleting = false;

function typeCareerRole() {
  if (!roleElement) return;
  const currentRole = careerRoles[roleIndex];
  roleElement.textContent = currentRole.substring(0, charIndex);

  if (!deleting && charIndex < currentRole.length) {
    charIndex++;
    setTimeout(typeCareerRole, 105);
  } else if (!deleting) {
    deleting = true;
    setTimeout(typeCareerRole, 1200);
  } else if (charIndex > 0) {
    charIndex--;
    setTimeout(typeCareerRole, 55);
  } else {
    deleting = false;
    roleIndex = (roleIndex + 1) % careerRoles.length;
    setTimeout(typeCareerRole, 350);
  }
}
typeCareerRole();


const skillGroups = [
  { title: "FRONTEND DEVELOPMENT", icon: "💻", skills: ["🌐 HTML5", "🎨 CSS3", "⚡ JavaScript"] },
  { title: "BACKEND DEVELOPMENT", icon: "💻", skills: ["🐍 Python", "🚀 Django", "🔌 Django REST Framework"] },
  { title: "DATABASE SYSTEMS", icon: "🗄️", skills: ["🗃️ DBMS", "💾 SQLite", "🐬 MySQL"] },
  { title: "DATA ANALYTICS", icon: "📊", skills: ["🐼 Pandas · Learning", "🔢 NumPy · Learning", "📑 Excel · Learning"] },
  { title: "PROGRAMMING & TOOLS", icon: "🛠️", skills: ["⚙️ C", "💻 C++", "🔧 Git & GitHub", "🖥️ VS Code", "🔌 Arduino / ESP32"] }
];

const skillsContainer = document.querySelector("#skills-container");
if (skillsContainer) {
  skillsContainer.innerHTML = skillGroups.map(group => `
    <article class="tech-card">
      <h3><span>${group.icon}</span> ${group.title}</h3>
      <div class="tech-list">
        ${group.skills.map(skill => `<div class="tech-item">${skill}</div>`).join("")}
      </div>
    </article>
  `).join("");
}


const projects = [
  {
    title: "Volunteer and Community service platform",
    image: "images/VC.jpg",
    description: "A Django-based web platform that connects volunteers with community service opportunities posted by organizations.",
    technologies: ["Python", "Django", "HTML","CSS", "SQLite"],
    category: "WEB DEVELOPMENT",
    github: "https://github.com/tonwi9046/Volunteer-and-community-service-platform",
    demo: ""
  },
  {
    title: "Job Portal API",
    image: "images/job-portal.jpg",
    description: "A Django REST Framework project for job posting, user registration, applications and employer-side job management.",
    technologies: ["Python", "Django", "REST API", "SQLite"],
    category: "WEB DEVELOPMENT",
    github: "https://github.com/tonwi9046/Job-Portal-API",
    demo: ""
  },
  {
    title: "E-commerce Website",
    image: "images/ecommerce.png",
    description: "A Django-based online shopping application built to practise product management, cart, checkout and order workflows.",
    technologies: ["Python", "Django", "HTML", "CSS", "Bootstrap"],
    category: "WEB DEVELOPMENT",
    github: "",
    demo: ""
  },
  {
    title: "Smart Diabetic Foot Monitoring",
    image: "images/diabetic-foot.jpg",
    description: "An academic IoT concept exploring foot monitoring with sensors and alerts to support early awareness.",
    technologies: ["IoT", "ESP32", "Sensors"],
    category: "IOT CONCEPT",
    github: "https://github.com/tonwi9046/Smart-Diabetic-Foot-Monitoring",
    demo: ""
  },
  {
    title: "IoT Health Monitoring",
    image: "images/health-monitoring.jpg",
    description: "An IoT-based health monitoring concept for collecting patient readings and supporting emergency notifications.",
    technologies: ["ESP32", "Sensors", "IoT"],
    category: "IOT CONCEPT",
    github: "https://github.com/tonwi9046/Remote-health-monitoring-project",
    demo: ""
  }
];

const projectsContainer = document.querySelector("#projects-container");
if (projectsContainer) {
  projectsContainer.innerHTML = projects.map(project => `
    <article class="project-card">
      <div class="project-image-wrap">
        <img src="${project.image}" alt="${project.title}" loading="lazy"
             onerror="this.parentElement.classList.add('image-placeholder');this.style.display='none'">
        <span class="project-badge">${project.category}</span>
      </div>
      <div class="project-content">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="project-tags">${project.technologies.map(item => `<span>${item}</span>`).join("")}</div>
        <div class="project-links">
          ${project.github ? `<a href="${project.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>` : ""}
          ${project.demo ? `<a href="${project.demo}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>` : ""}
          ${!project.github && !project.demo ? `<span class="coming-soon">Project link will be added</span>` : ""}
        </div>
      </div>
    </article>
  `).join("");
}


const certificates = [
  { title: "Internship Appointment Letter", organization: "BAIUST Computer Club", image: "certificates/certificate 1.jpeg" },
  { title: "Prompt Engineering", organization: "BAIUST Computer Club",  image: "certificates/certificate 2.jpeg" },
  { title: "Python Basic workshop", organization: "BAIUST Computer Club",  image: "certificates/certificate 3.jpeg" }
];

const certificatesContainer = document.querySelector("#certificates-container");
if (certificatesContainer) {
  certificatesContainer.innerHTML = certificates.map((certificate, index) => `
    <article class="certificate-card">
      <a class="certificate-preview" href="${certificate.image}" target="_blank" rel="noopener noreferrer" aria-label="View ${certificate.title}">
        <img src="${certificate.image}" alt="${certificate.title}" loading="lazy"
             onerror="this.parentElement.classList.add('certificate-placeholder');this.style.display='none'">
        <span class="preview-hint">View certificate ↗</span>
      </a>
      <div class="certificate-info">
        <span class="certificate-number">CERTIFICATE 0${index + 1}</span>
        <h3>${certificate.title}</h3>
        <p>${certificate.organization}</p>
        <small>${certificate.date}</small>
      </div>
    </article>
  `).join("");
}


const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", event => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".section, .project-card, .tech-card, .certificate-card").forEach(item => {
    revealObserver.observe(item);
  });
} else {
  document.querySelectorAll(".section, .project-card, .tech-card, .certificate-card").forEach(item => item.classList.add("visible"));
}

const footerYear = document.querySelector("#footer-year");
if (footerYear) {
  footerYear.textContent = `© ${new Date().getFullYear()} Israt Jahan Tonwi. All rights reserved.`;
}

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.querySelector("#visitor-name").value.trim();
    const senderEmail = document.querySelector("#visitor-email").value.trim();
    const message = document.querySelector("#visitor-message").value.trim();

    if (!name || !senderEmail || !message) {
      alert("Please complete all fields.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`);
    window.location.href = `mailto:tonwi1234@gmail.com?subject=${subject}&body=${body}`;
  });
}

const backToTop = document.querySelector("#back-to-top");
if (backToTop) {
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("show", window.scrollY > 450);
  });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

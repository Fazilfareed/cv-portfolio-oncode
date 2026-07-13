document.addEventListener("DOMContentLoaded", () => {
  if (typeof portfolioData === "undefined") {
    console.error("portfolioData was not found. Check js/profile-data.js.");
    return;
  }

  applyTheme();
  renderPersonalInformation();
  renderAboutSection();
  renderEducation();
  renderSkills();
  renderExperience();
  renderProjects();
  renderContact();
  renderSocialLinks();
  initializeNavigation();
  initializeBackToTop();

  document.getElementById("current-year").textContent =
    new Date().getFullYear();
});

function applyTheme() {
  const root = document.documentElement;
  const theme = portfolioData.theme || {};

  if (theme.primaryColor) {
    root.style.setProperty("--primary-color", theme.primaryColor);
  }

  if (theme.primaryDark) {
    root.style.setProperty("--primary-dark", theme.primaryDark);
  }
}

function renderPersonalInformation() {
  const personal = portfolioData.personal || {};

  setText("logo-name", personal.name || "Portfolio");
  setText("hero-name", personal.name || "Your Name");
  setText("hero-profession", personal.profession || "Your Profession");
  setText(
    "hero-description",
    personal.introduction || "Add a short professional introduction here."
  );
  setText("footer-name", personal.name || "Your Name");

  document.title = `${personal.name || "Portfolio"} | ${
    personal.profession || "CV Website"
  }`;

  const profileImage = document.getElementById("profile-image");
  if (profileImage) {
    profileImage.src =
      personal.profileImage || "assets/profile-placeholder.svg";
    profileImage.alt = `${personal.name || "Profile"} profile photo`;

    profileImage.addEventListener("error", () => {
      profileImage.src = "assets/profile-placeholder.svg";
    });
  }

  const resumeButton = document.getElementById("resume-button");
  if (resumeButton) {
    resumeButton.href = personal.resumeFile || "assets/resume.pdf";
  }
}

function renderAboutSection() {
  const about = portfolioData.about || {};
  setText(
    "about-description",
    about.description || "Add an introduction in profile-data.js."
  );

  const detailsContainer = document.getElementById("about-details");
  if (!detailsContainer) return;

  detailsContainer.innerHTML = "";

  const details = Array.isArray(about.details) ? about.details : [];

  if (details.length === 0) {
    detailsContainer.innerHTML =
      '<p class="empty-message">No personal details added.</p>';
    return;
  }

  details.forEach((detail) => {
    const item = document.createElement("div");
    item.className = "detail-item";

    item.innerHTML = `
      <div class="detail-icon">
        <i class="${escapeHTML(detail.icon || "fa-solid fa-circle-info")}"></i>
      </div>
      <div>
        <small>${escapeHTML(detail.label || "")}</small>
        <strong>${escapeHTML(detail.value || "")}</strong>
      </div>
    `;

    detailsContainer.appendChild(item);
  });
}

function renderEducation() {
  const educationContainer = document.getElementById("education-list");
  if (!educationContainer) return;

  educationContainer.innerHTML = "";

  const education = Array.isArray(portfolioData.education)
    ? portfolioData.education
    : [];

  if (education.length === 0) {
    educationContainer.innerHTML =
      '<p class="empty-message">No education details added.</p>';
    return;
  }

  education.forEach((item) => {
    const timelineItem = document.createElement("article");
    timelineItem.className = "timeline-item";

    timelineItem.innerHTML = `
      <span class="timeline-dot"></span>
      <div class="timeline-content">
        <span class="timeline-period">${escapeHTML(item.period || "")}</span>
        <h3>${escapeHTML(item.qualification || "")}</h3>
        <h4>${escapeHTML(item.institution || "")}</h4>
        <p>${escapeHTML(item.description || "")}</p>
      </div>
    `;

    educationContainer.appendChild(timelineItem);
  });
}

function renderSkills() {
  const skillsContainer = document.getElementById("skills-list");
  if (!skillsContainer) return;

  skillsContainer.innerHTML = "";

  const skills = Array.isArray(portfolioData.skills)
    ? portfolioData.skills
    : [];

  if (skills.length === 0) {
    skillsContainer.innerHTML =
      '<p class="empty-message">No skills added.</p>';
    return;
  }

  skills.forEach((skill) => {
    const badge = document.createElement("span");
    badge.className = "skill-badge";
    badge.textContent = skill;
    skillsContainer.appendChild(badge);
  });
}

function renderExperience() {
  const experienceContainer = document.getElementById("experience-list");
  if (!experienceContainer) return;

  experienceContainer.innerHTML = "";

  const experience = Array.isArray(portfolioData.experience)
    ? portfolioData.experience
    : [];

  if (experience.length === 0) {
    experienceContainer.innerHTML =
      '<p class="empty-message">No experience details added.</p>';
    return;
  }

  experience.forEach((item) => {
    const card = document.createElement("article");
    card.className = "experience-card";

    card.innerHTML = `
      <div class="experience-header">
        <div>
          <h3>${escapeHTML(item.position || "")}</h3>
          <span class="company-name">${escapeHTML(item.company || "")}</span>
        </div>
        <span class="period-badge">${escapeHTML(item.period || "")}</span>
      </div>
      <p>${escapeHTML(item.description || "")}</p>
    `;

    experienceContainer.appendChild(card);
  });
}

function renderProjects() {
  const projectsContainer = document.getElementById("projects-list");
  if (!projectsContainer) return;

  projectsContainer.innerHTML = "";

  const projects = Array.isArray(portfolioData.projects)
    ? portfolioData.projects
    : [];

  if (projects.length === 0) {
    projectsContainer.innerHTML =
      '<p class="empty-message">No projects added.</p>';
    return;
  }

  projects.forEach((project, index) => {
    const technologies = Array.isArray(project.technologies)
      ? project.technologies
      : [];

    const technologyHTML = technologies
      .map(
        (technology) =>
          `<span class="technology-tag">${escapeHTML(technology)}</span>`
      )
      .join("");

    const projectLinks = [];

    if (isValidLink(project.github)) {
      projectLinks.push(`
        <a
          href="${escapeHTML(project.github)}"
          class="project-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i class="fa-brands fa-github"></i>
          GitHub
        </a>
      `);
    }

    if (isValidLink(project.demo)) {
      projectLinks.push(`
        <a
          href="${escapeHTML(project.demo)}"
          class="project-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i class="fa-solid fa-arrow-up-right-from-square"></i>
          Live Demo
        </a>
      `);
    }

    const card = document.createElement("article");
    card.className = "project-card";

    card.innerHTML = `
      <div class="project-header">
        <h3>${escapeHTML(project.name || "")}</h3>
        <span class="project-number">${String(index + 1).padStart(2, "0")}</span>
      </div>

      <p>${escapeHTML(project.description || "")}</p>

      <div class="technology-list">
        ${technologyHTML}
      </div>

      ${
        projectLinks.length > 0
          ? `<div class="project-links">${projectLinks.join("")}</div>`
          : ""
      }
    `;

    projectsContainer.appendChild(card);
  });
}

function renderContact() {
  setText(
    "contact-message",
    portfolioData.contactMessage ||
      "Feel free to contact me for opportunities and collaborations."
  );

  const contactContainer = document.getElementById("contact-list");
  if (!contactContainer) return;

  contactContainer.innerHTML = "";

  const personal = portfolioData.personal || {};

  const contactItems = [
    {
      label: "Email",
      value: personal.email,
      icon: "fa-solid fa-envelope",
      href: personal.email ? `mailto:${personal.email}` : ""
    },
    {
      label: "Phone",
      value: personal.phone,
      icon: "fa-solid fa-phone",
      href: personal.phone
        ? `tel:${personal.phone.replace(/\s+/g, "")}`
        : ""
    },
    {
      label: "Location",
      value: personal.location,
      icon: "fa-solid fa-location-dot",
      href: ""
    }
  ].filter((item) => item.value);

  contactItems.forEach((item) => {
    const content = `
      <i class="${item.icon}"></i>
      <div>
        <small>${escapeHTML(item.label)}</small>
        <strong>${escapeHTML(item.value)}</strong>
      </div>
    `;

    const element = document.createElement(item.href ? "a" : "div");
    element.className = "contact-item";

    if (item.href) {
      element.href = item.href;
    }

    element.innerHTML = content;
    contactContainer.appendChild(element);
  });
}

function renderSocialLinks() {
  const links = Array.isArray(portfolioData.socialLinks)
    ? portfolioData.socialLinks.filter((link) => isValidLink(link.url))
    : [];

  ["hero-social-links", "footer-social-links"].forEach((containerId) => {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = "";

    links.forEach((link) => {
      const anchor = document.createElement("a");
      anchor.className = "social-link";
      anchor.href = link.url;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.setAttribute("aria-label", link.name || "Social profile");
      anchor.title = link.name || "Social profile";

      const icon = document.createElement("i");
      icon.className = link.icon || "fa-solid fa-link";

      anchor.appendChild(icon);
      container.appendChild(anchor);
    });
  });
}

function initializeNavigation() {
  const menuToggle = document.getElementById("menu-toggle");
  const navLinksContainer = document.getElementById("nav-links");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  if (menuToggle && navLinksContainer) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinksContainer.classList.toggle("open");
      document.body.classList.toggle("menu-open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));

      menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      closeMobileMenu(menuToggle, navLinksContainer);
    });
  });

  document.addEventListener("click", (event) => {
    if (
      navLinksContainer &&
      menuToggle &&
      navLinksContainer.classList.contains("open") &&
      !navLinksContainer.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMobileMenu(menuToggle, navLinksContainer);
    }
  });

  const observerOptions = {
    root: null,
    threshold: 0.45
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      navLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${entry.target.id}`
        );
      });
    });
  }, observerOptions);

  sections.forEach((section) => sectionObserver.observe(section));
}

function closeMobileMenu(menuToggle, navLinksContainer) {
  if (!menuToggle || !navLinksContainer) return;

  navLinksContainer.classList.remove("open");
  document.body.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
}

function initializeBackToTop() {
  const button = document.getElementById("back-to-top");
  if (!button) return;

  window.addEventListener("scroll", () => {
    button.classList.toggle("show", window.scrollY > 500);
  });

  button.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

function setText(elementId, value) {
  const element = document.getElementById(elementId);
  if (element) {
    element.textContent = value;
  }
}

function isValidLink(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function escapeHTML(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

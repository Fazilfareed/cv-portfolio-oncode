/*
  ==============================================================
  EDIT ONLY THIS FILE TO CREATE A PORTFOLIO FOR A DIFFERENT PERSON
  ==============================================================

  Steps:
  1. Change the information below.
  2. Replace assets/profile-placeholder.svg with a profile photo.
  3. Place the person's CV at assets/resume.pdf.
  4. Open index.html in a browser.
*/

const portfolioData = {
  theme: {
    primaryColor: "#2563eb",
    primaryDark: "#1d4ed8"
  },

  personal: {
    name: "Mohomad Fazil",
    profession: "Full Stack Developer & AI Automation Enthusiast",

    introduction:
      "Computer Science undergraduate interested in full-stack development, artificial intelligence, voice agents, and business process automation.",

    profileImage: "assets/profile_photo.png",
    resumeFile: "assets/mohomad fazil cv.pdf",

    email: "mohomadfazil01@gmail.com",
    phone: "+94 72 975 5982",
    location: "Sri Lanka"
  },

  about: {
    description:
      "I am a motivated Computer Science undergraduate with experience in full-stack development, AI automation, and workflow integration. I enjoy building practical applications that solve real-world problems and improve business processes.",

    details: [
      {
        label: "Name",
        value: "Mohomad Fazil",
        icon: "fa-solid fa-user"
      },
      {
        label: "Email",
        value: "mohomadfazil01@gmail.com",
        icon: "fa-solid fa-envelope"
      },
      {
        label: "Location",
        value: "Sri Lanka",
        icon: "fa-solid fa-location-dot"
      },
      {
        label: "Availability",
        value: "Open to opportunities",
        icon: "fa-solid fa-briefcase"
      }
    ]
  },

  education: [
    {
      qualification: "BSc (Hons) in Computer Science",
      institution: "University of Jaffna",
      period: "2022 - Present",
      description:
        "Studying software engineering, databases, networking, artificial intelligence, machine learning, and web application development."
    },
    {
      qualification: "Advanced Level",
      institution: "B/Central College, Badulla",
      period: "2011 - 2020",
      description:
        "Combined Maths - A   |   Physics - C    |    Chemistry - C   |     Z-Score - 1.0644"
    }
  ],

  skills: [
    "HTML5",
    "CSS3",
    "JavaScript",
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Python",
    "Git",
    "GitHub",
    "n8n",
    "Vapi",
    "REST APIs",
    "Responsive Design"
  ],

  experience: [
    {
      position: "Full Stack Developer Intern",
      company: "ONCODE TECH SOLUTION (PVT) LTD",
      period: "2026 - Present",
      description:
        "Assist with developing, testing, and maintaining responsive web applications while collaborating with the development team."
    },
    {
      position: "Python Practical Assistant",
      company: "Department of Computer Science",
      period: "2026 FEB - 2026 MAY",
      description:
        "Support practical sessions, explain programming concepts, assist students with debugging, and evaluate exercises."
    }
  ],

  projects: [
    {
      name: "AI Voice Scheduling System",
      description:
        "A voice-based scheduling assistant that collects meeting details, checks Google Calendar availability, books events, logs records, and sends confirmation emails.",
      technologies: [
        "Vapi",
        "n8n",
        "Google Calendar",
        "Gmail",
        "Webhooks"
      ],
      github: "https://github.com/Fazilfareed/End-to-End-AI-Voice-Calendar-Automation.git",
      demo: ""
    },
    {
      name: "Voice Lead Calling Automation",
      description:
        "An automated workflow that calls new leads after a form submission, validates phone numbers, collects information, and stores call results.",
      technologies: [
        "Vapi",
        "n8n",
        "Twilio",
        "Google Sheets"
      ],
      github: "https://github.com/Fazilfareed/Voice-Agent-That-Calls-Every-New-Lead--n8n-Vapi-.git",
      demo: ""
    },
    {
      name: "Multiple PDF Chat Application",
      description:
        "A document question-answering application that allows users to upload multiple PDF files and receive answers based on their content.",
      technologies: [
        "Python",
        "Streamlit",
        "LangChain",
        "FAISS"
      ],
      github: "https://github.com/Fazilfareed/MULTIPLE-PDF-CHAT.git",
      demo: ""
    }
  ],

  socialLinks: [
    {
      name: "GitHub",
      url: "https://github.com/Fazilfareed",
      icon: "fa-brands fa-github"
    },
    {
      name: "LinkedIn",
      url: "www.linkedin.com/in/mohomad-fazil",
      icon: "fa-brands fa-linkedin-in"
    },
  ],

  contactMessage:
    "Feel free to contact me for internship opportunities, freelance projects, collaborations, or technical discussions."
};

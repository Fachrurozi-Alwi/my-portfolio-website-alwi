// Edit this file to customize your portfolio.
const PORTFOLIO_DATA = {
  visual: {
    navbar: {
      links: [
        {
          label: "Experience",
          path: "#experience",
        },
        {
          label: "Projects",
          path: "#projects",
        },
        {
          label: "Education",
          path: "#education",
        },
        {
          label: "Skills",
          path: "#skills",
        },
        {
          label: "QA Documentation",
          path: "#documentation",
        },
        {
          label: "Contact",
          path: "#contact",
        },
      ],
    },
    home: {
      sections: {
        banner: true,
        experience: true,
        project: true,
        education: true,
        skill: true,
        documentation: true,
      },
    },
  },
  personalInfo: {
    name: "Alwi",
    title: "QA Engineer",
    location: "Bekasi, Indonesia",
    cvUrl:
      "https://drive.google.com/file/d/1RTe5xTwaTgju5cp2BsIESfoUE-F5kMWX/view?usp=sharing",
    bio: "I'm a junior QA Engineer with hands-on experience in manual testing, API testing with Postman, and test automation with Katalon Studio. I design test cases, track defects in Jira, manage test cycles in TestRail, and work with Trello and Google Sheets to keep testing organized and transparent. I'm eager to grow and help teams ship reliable software.",
  },
  contactInfo: {
    email: "alwicls00@gmail.com",
    phone: "+6285183338635",
    linkedin: "https://www.linkedin.com/in/fachrurozi-alwi-716198301/",
    github: "https://github.com/Fachrurozi-Alwi",
    twitter: "#!",
    website: "#!",
  },
  skills: {
    manualTesting: [
      "Requirement Analysis",
      "Test Plan",
      "Test Scenario",
      "Test Case",
      "Test Execution",
      "Functional Testing",
      "Positive Testing",
      "Negative Testing",
      "Regression Testing",
      "Bug Reporting",
    ],
    apiTesting: [
      "Postman",
      "REST API",
      "JSON",
      "HTTP Status Codes",
      "Request & Response Validation",
    ],
    automation: [
      "Katalon Studio",
      "Playwright",
      "TypeScript",
      "Groovy",
      "Selenium WebDriver",
      "Page Object Model",
      "Git & GitHub",
    ],
    supportingTools: [
      "Trello",
      "Jira",
      "TestRail",
      "Excel / Google Sheets",
      "SQL",
      "Requirement Analysis",
      "Agile / Scrum",
    ],
  },
  projects: [
    {
      id: "1",
      title: "Manual Testing - OrangeHRM",
      description:
        "Performed end-to-end manual testing on OrangeHRM across the Login, Employee, and PIM modules. Designed test cases, executed positive and negative scenarios, and logged defects with clear reproduction steps, evidence, and severity ratings. Maintained structured, traceable test documentation that enabled developers to resolve issues faster.",
      technologies: [
        "Manual Testing",
        "Test Scenario",
        "Test Case",
        "Bug Reporting",
      ],
      links: [
        {
          github: "Open Repository",
          url: "https://github.com/Fachrurozi-Alwi",
        },
        {
          label: "See Projects",
          url: "https://drive.google.com/drive/folders/1CdhJylaDm5yDCB2PDorciT6593G7Y-jI?usp=sharing",
        },
      ],
      cover: "assets/image-1.png",
    },
    {
      id: "2",
      title: "Manual Testing - ELogistic Javas",
      description:
        "Tested the quote-to-delivery workflow of a logistics ERP (Login, Quotation, Sales Order, Delivery Order, Purchase Order Customer). Designed positive and negative test cases, validated approvals and cross-module status consistency, and reported defects with reproduction steps, evidence, and severity, accelerating bug resolution for the dev team.",
      technologies: [
        "Manual Testing",
        "Test Scenario",
        "Test Case",
        "Test Execution",
        "Bug Reporting",
        "API Testing",
      ],
      links: [
        {
          github: "Open Repository",
          url: "https://github.com/Fachrurozi-Alwi",
        },
        {
          label: "See Projects",
          url: "#",
        },
      ],
      cover: "assets/image-2.png",
    },
    {
      id: "3",
      title: "Automation Testing - ELogistic Javas",
      description:
        "After working as a manual tester during my project based a internship, I wanted to go further and automate what I had been testing by hand. So I built a Katalon Studio suite for a logistics ERP in staging, starting with Login, Quotation, Delivery Order, Sales Order, and Purchase Orders. For me, QA automation is not just about getting a script to run. It is about making sure every test gives results you can trust.",
      technologies: [
        "Katalon Studio",
        "Groovy",
        "Selenium WebDriver",
        "Git & GitHub",
      ],
      links: [
        {
          github: "Open Repository",
          url: "https://github.com/Fachrurozi-Alwi",
        },
        {
          label: "See Projects",
          url: "#",
        },
      ],
      cover: "assets/image-5.png",
    },
    {
      id: "4",
      title: "Automation Testing - Cura Healthcare",
      description:
        "Built an automated end-to-end test suite for the CURA Healthcare web app with Katalon Studio (Groovy, Selenium WebDriver), covering login positive/negative scenarios, appointment booking, and a full Login → Booking → Confirmation → Logout flow. Version-controlled on GitHub.",
      technologies: [
        "Katalon Studio",
        "Groovy",
        "Selenium WebDriver",
        "Git & GitHub",
      ],
      links: [
        {
          github: "Open Repository",
          url: "https://github.com/Fachrurozi-Alwi",
        },
        {
          label: "See Projects",
          url: "https://github.com/Fachrurozi-Alwi/Katalon-CURA-Healthcare-Automation",
        },
      ],
      cover: "assets/image-3.png",
    },
    {
      id: "5",
      title: "Automation Testing - SauceDemo",
      description:
        "Designed a maintainable Playwright framework in TypeScript for SauceDemo using the Page Object Model, reusable test methods, and JSON-driven test data. The suite validates login, product browsing, cart, and checkout behavior, with HTML reports generated after each run.",
      technologies: [
        "Playwright",
        "TypeScript",
        "Page Object Model",
        "JSON-driven Testing",
      ],
      links: [
        {
          github: "Open Repository",
          url: "https://github.com/Fachrurozi-Alwi",
        },
        {
          label: "See Projects",
          url: "https://github.com/Fachrurozi-Alwi/Playwright-Automation-Testing-SauceDemo-App",
        },
      ],
      cover: "assets/image-4.png",
    },
  ],
  workExperience: [
    {
      id: "1",
      company: "PT Global Media Visual",
      companyWebsite: "https://tv.comofootball.com/",
      role: "Software Quality Assurance Manual Tester | Como TV",
      startDate: "21 Des 2026",
      endDate: "Present",
      startDate: "21 Des 2026",
      endDate: "Present",
      technologies: [
        "Trello",
        "Google Sheets",
        "Spreadsheet",
        "Android TV",
        "Apple TV",
        "MAC Desktop",
        "Windows Desktop",
        "IOS Mobile",
        "Android Mobile",
        "WEB Browser",
        "Screen Recording",
        "Bug Reporting",
      ],
      keyResponsibilities: [
        "Test new features on websites in development and staging environments before release.",
        "Test live websites in production to catch issues that affect user experience.",
        "Identify, document, and report bugs and Ul/ functional inconsistencies following established procedures.",
        "Execute monitoring test cases prepared by the team lead.",
        "Perform exploratory testing to find issues beyond predefined scenarios.",
        "Collaborate with team members to ensure comprehensive website monitoring coverage.",
      ],
    },
    {
      id: "2",
      company: "PT Javas Karya Tungga",
      companyWebsite: "#!",
      role: "QA Manual Engineer - Project Based",
      startDate: "04 May 2026",
      endDate: "30 Oct 2026",
      startDate: "04 May 2026",
      endDate: "30 Oct 2026",
      technologies: ["Postman", "Trello", "Spreadsheet"],
      keyResponsibilities: [
        "Analyzed requirements and created test plans, test scenarios, and test cases for web application features.",
        "Executed functional, negative, and regression testing to identify defects and verify application functionality.",
        "Performed API testing using Postman to validate endpoints, HTTP status codes, response bodies, and error handling.",
        "Documented, reported, and tracked defects with clear steps to reproduce, expected results, and actual results.",
        "Managed testing activities and monitored testing progress using Trello and spreadsheets.",
      ],
    },
    {
      id: "3",
      company: "PT GYN Makmur Abadi",
      companyWebsite: "#!",
      role: "IT Support",
      startDate: "15 Jul 2024",
      endDate: "15 Jul 2025",
      startDate: "15 Jul 2024",
      endDate: "15 Jul 2025",
      keyResponsibilities: [
        "Diagnosed and resolved hardware and software issues through systematic troubleshooting and root cause analysis.",
        "Investigated Windows operating system issues, performed recovery procedures, and verified system functionality after troubleshooting.",
        "Documented technical issues, troubleshooting procedures, and resolutions to support issue tracking and future reference.",
        "Maintained technical documentation and spare-part inventory to ensure accurate records and efficient issue management.",
        "Performed regular data backups and verified data availability to help maintain data integrity and minimize the risk of data loss.",
      ],
    },
  ],
  education: [
    {
      id: "1",
      institution: "Nusacodes",
      degree: "Bootcamp QA Engineer",
      description:
        "In April 2026, I participated in the QA Engineer Bootcamp at Nusacodes, a program that covered QA fundamentals, test case and test scenario design, test execution and bug reporting, API testing with Postman, and mobile app testing. Beyond technical skills, the bootcamp also guided me through building a QA career path and portfolio, and ended with a project showcase where I practiced presenting my testing work. This experience gave me a solid foundation to start my career as a QA engineer.",
      startDate: "Apr 2026",
      endDate: "Jun 2026",
    },
    {
      id: "2",
      institution: "MySkill Academy",
      degree: "Bootcamp UI-UX Research and Design Fullstack Intensive",
      description:
        "Completed a MySkill UI/UX Design Specialization Program, gaining foundational knowledge and practical skills in designing user-centered digital experiences using Figma. Covered key topics including UI/UX Fundamentals, UX Design Process, UI/UX Research, Wireframing, User Interface Design, UX Writing, and Usability Testing.",
      startDate: "May 2025",
      endDate: "Jul 2025",
    },
    {
      id: "3",
      institution: "Bina Insani University",
      degree: "Informatics Engineering",
      description:
        "Graduated with a Bachelor's degree in Informatics Engineering, with a strong foundation in software development, information systems, and technology. Developed analytical thinking, problem-solving, and technical skills through academic projects and hands-on experience. Eager to apply my technical knowledge and attention to detail to software quality assurance, UI/UX design, and the development of user-centered digital solutions.",
      startDate: "Oct 2018",
      endDate: "Mar 2023",
    },
  ],
  contact: {
    text: "Open to opportunities as a QA Engineer. Feel free to contact me.",
    links: [
      {
        label: "Email",
        url: "mailto:alwicls00@gmail.com",
      },
      {
        label: "LinkedIn",
        url: "https://linkedin.com/in/fachrurozi-alwi-716198301",
      },
      {
        label: "GitHub",
        url: "https://github.com/Fachrurozi-Alwi",
      },
    ],
  },
  qaDocumentation: {
    testCases: [
      {
        id: "TC-LOG-001",
        testCase: "Verify user can log in with valid credentials",
        steps: [
          "Open E-logistic Javas",
          "Input Username",
          "Input Password",
          "Click Login",
        ],
        expected: "User successfully logged in and redirected to dashboard",
        actual: "User successfully logged in and was redirected to dashboard",
        status: "Pass",
      },
      {
        id: "TC-LOG-002",
        testCase: "Verify user cannot log in using a invalid username",
        steps: [
          "Open E-Logistic Javas",
          "Input Username",
          "Input Password",
          "Click Login",
        ],
        expected:
          "Login is rejected and the message 'Login failed, the credentials do not match our records' is displayed",
        actual:
          "Login was rejected and the message 'Login failed, the credentials do not match our records' was displayed",
        status: "Pass",
      },
      {
        id: "TC-QUO-003",
        testCase:
          "Verify User Can Click Button Information Header in the Quotation Header",
        steps: [
          "Login with valid Account",
          "Go to Quotation Menu",
          "Click Information Header Button",
          "Verify the Information Header is displayed",
        ],
        expected:
          "Information Header button can be clicked and the Information Header is displayed",
        actual:
          "Information Header button cannot be clicked, so the Information Header is not displayed",
        status: "Fail",
      },
      {
        id: "TC-QUO-004",
        testCase: "Verify User Can Create New Quotation with Valid Data",
        steps: [
          "Go to Quotation Menu",
          "Click Create New Quotation",
          "Fill in all required fields with valid data",
          "Click Save",
        ],
        expected:
          "Quotation is created successfully and the message 'Quotation successfully saved' is displayed",
        actual:
          "Quotation was created successfully and the message 'Quotation successfully saved' was displayed",
        status: "Pass",
      },
      {
        id: "TC-SO-005",
        testCase: "Verify User Can Create New Sales Order with Valid Data",
        steps: [
          "Go to Sales Order Menu",
          "Click Create New Sales Order",
          "Fill in all required fields with valid data",
          "Click Save",
        ],
        expected:
          "Sales order is created successfully and the message 'Sales orders successfully saved' is displayed",
        actual:
          "Sales order was created successfully and the message 'Sales orders successfully saved' was displayed",
        status: "Pass",
      },
    ],
    bugReport: {
      id: "BUG-006",
      severity: "Low",
      priority: "Medium",
      title: "Incorrect Field Label Displayed in Quotation Information",
      environment: "Firefox 158.0, Windows 11, build staging v1.2.0",
      steps: [
        "Open E-Logistic Web",
        "Login with valid credentials",
        "Navigate to Quotation Menu",
        "Click Create New Quotation",
        "Observe the field label for 'Location' is incorrectly displayed as 'Franco'",
      ],
      actual: "Field label is displayed as 'Franco' instead of 'Location'.",
      expected: "Field label should be displayed as 'Location'.",
      attachment: {
        label: "View Attachments",
        url: "https://drive.google.com/file/d/1hvYspsLSX6aGuWiI63_zsqjWblER2bO1/view?usp=sharing",
      },
      attachment2: {
        label: "View My Report",
        url: "https://docs.google.com/spreadsheets/d/1MPtWel42gLF5OGMDdHw2ES9cF30IYq4y/edit?usp=sharing&ouid=117614277775435915915&rtpof=true&sd=true",
      },
    },
    apiTesting: {
      testCases: [
        {
          id: "TC-001",
          scenario: "Login with valid credentials functionally",
          request:
            '{\n  "username": "superadmin",\n  "password": "********"\n}',
          expected:
            "Login successfully; API returns status code 200 and a valid authentication token",
          status: "Passed",
        },
        {
          id: "TC-002",
          scenario: "Login with Invalid username functionally",
          request:
            '{\n  "username": "suakaadmin",\n  "password": "********"\n}',
          expected:
            "Login failed; API returns status code 422 with a validation error message",
          status: "Passed",
        },
      ],
    },
  },
};

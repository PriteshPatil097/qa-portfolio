// ─────────────────────────────────────────────────────────────
//  PROFILE: edit this file to personalise the site.
//  Anything left empty ("" / null / []) is hidden or shown as a
//  friendly placeholder. Nothing here is invented.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Pritesh Patil',
  title: 'QA Engineer | Test Automation & Release Quality',
  tagline: 'Automation-focused QA engineer with 6+ years in test strategy, framework design, API validation, and release regression.',
  about: [
    'I am a QA Engineer with 6+ years of experience across functional, regression, exploratory, compatibility, and API testing for web and mobile applications. I have established QA processes and designed end-to-end automation with Playwright, TypeScript, and JavaScript, alongside Cypress, Mocha, and Selenium WebDriver.',
    'I have integrated automated suites into CI/CD pipelines and supported release qualification through pre-production regression testing and defect retesting. My server-side troubleshooting experience includes Linux and Unix commands, SSH/PuTTY, application logs, process monitoring, service-status checks, and environment health checks.',
    'I also use SQL for backend data verification and have explored AI/LLM-based QA with OpenAI and Claude APIs, including test-data generation and response evaluation. My strengths include analytical thinking, communication, quality ownership, mentoring, and cross-functional collaboration.',
  ],
  email: 'priteshpatil097@gmail.com',
  phone: '+91-8770500627',
  linkedin: 'https://www.linkedin.com/in/pritesh-patil-052394184/',
  github: 'https://github.com/PriteshPatil097',
  resumeUrl: `${import.meta.env.BASE_URL}QA_Pritesh_Patil_.pdf`,
  profileImage: `${import.meta.env.BASE_URL}profile.jpg`,
  location: '',
  siteUrl: '',
  education: {
    institution: 'BIST Bhopal',
    location: 'Bhopal, India',
    degree: 'Bachelor of Technology – Computer Science Engineering',
    duration: '2015 – 2019',
  },
}

/**
 * Stats shown in the About section. A stat with value `null` is hidden.
 * "Projects Completed" and "Skills & Tools" are computed automatically from your data.
 */
export const statsConfig = {
  careerStartYear: 2020 as number | null,
  automationFrameworksBuilt: null as number | null,
  // Set to a number to override the auto-count of projects listed below.
  projectsCompletedOverride: null as number | null,
}

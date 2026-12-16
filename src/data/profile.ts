// ─────────────────────────────────────────────────────────────
//  PROFILE: edit this file to personalise the site.
//  Anything left empty ("" / null / []) is hidden or shown as a
//  friendly placeholder. Nothing here is invented.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Pritesh Patil',
  title: 'QA Engineer | Test Automation',
  tagline: 'Automation-focused QA Engineer with 6+ years of experience in test strategy, automation framework development, API testing, end-to-end validation, and release quality assurance. Skilled in building scalable test automation frameworks and ensuring reliable, high-quality software releases.',
  about: [
    'I am a QA Engineer with 6+ years of experience in software quality assurance, specializing in test automation, API testing, and end-to-end quality engineering across web and mobile applications.',
    'I have hands-on experience in functional, regression, exploratory, compatibility, and API testing, along with establishing QA processes and building scalable automation frameworks using Playwright, TypeScript, JavaScript, Cypress, Mocha, and Selenium WebDriver.',
    'I have integrated automated test suites into CI/CD pipelines to streamline regression testing and improve release confidence. My technical experience also includes server-side troubleshooting using Linux/Unix commands, SSH/PuTTY, application log analysis, process monitoring, service-status verification, and environment health checks.',
    'Additionally, I use SQL for backend data validation and explore AI-driven QA solutions using OpenAI and Claude APIs, including automated test-case generation, dynamic test-data creation, and AI response evaluation.',
    'I believe quality goes beyond finding bugs. It is about understanding business requirements, preventing production issues, improving testing efficiency, and delivering reliable software. I bring strong analytical thinking, ownership, communication, mentoring, and cross-functional collaboration to every project.',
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

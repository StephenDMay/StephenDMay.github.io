// All site copy lives here. Edit this file to change what the desktop says.
window.CONTENT = {
  name: "Stephen May",
  title: "Senior Software Engineer",
  location: "Raleigh, NC",
  email: "StephenDouglasM@gmail.com",
  github: "https://github.com/StephenDMay",
  linkedin: "https://linkedin.com/in/stephendmay",

  about: {
    lede: "I build the systems behind Dell.com, and lately the AI sales agent that's now taking real customer calls.",
    paragraphs: [
      "I started at Dell in 2020 through a bootcamp-to-contract program and spent my first years on the backend behind Dell.com. This year I was picked to build the data foundation for the AI voice agent, which means the pipeline that feeds it Dell's product information and the connections that let it work with Dell's systems.",
      "Along the way I created an agentic development workflow and taught it across Dell. It spread to 30+ engineers on 5+ teams with no mandate and cut delivery cycles from two weeks to two or three days. Dell has since rolled out its own company-wide platform, and I've kept developing my version in the open as Northstar.",
      "Outside work I'm building Riffle TCG with two friends, a coaching platform for competitive Pokemon players that opens to a public beta in January.",
    ],
  },

  experience: [
    {
      when: "2026 to now",
      role: "Agentic Platform & AI Infrastructure",
      org: "Dell Technologies · Senior Software Engineer",
      points: [
        "Selected to build the data foundation for an AI sales voice agent that's now live and taking real customer calls. I built the pipeline that gathers Dell product information and turns it into something the agent can answer from, plus the connections that let it work with Dell's systems.",
        "Created an agentic development workflow that spread to 30+ engineers across 5+ teams with no mandate, taking delivery cycles from two weeks to two or three days.",
        "Ran a 9-session recorded curriculum that grew from team demos to 30+ attendees across global offices.",
      ],
      tags: ["AI voice agent", "Python", "Neo4j", "MCP", "Claude Code"],
    },
    {
      when: "2020 to now",
      role: "Production Backend, Dell.com",
      org: "Dell Technologies · Software Engineer 2, promoted to Senior in 2026",
      points: [
        "Led the API v2 migration to a GraphQL-backed architecture and folded five Kafka handlers into one.",
        "Team point of contact for the MyAccount launch on Dell.com, running the cross-org war room through release.",
        "Shipped AI micro moments on the tech specs comparison table and took them global across locales.",
        "Brought the team's accessibility compliance (WCAG 2.1) from 80% to 100%.",
        "Mentored two interns who went on to full-time roles.",
      ],
      tags: [".NET / C#", "Cassandra", "Kafka", "GraphQL", "PCF"],
    },
    {
      when: "2020",
      role: "Full-Stack Developer",
      org: "Talent Path · bootcamp to contract at Dell",
      points: ["Twelve weeks of full-stack training, then a contract at Dell that turned into a full-time offer."],
      tags: [],
      past: true,
    },
    {
      when: "2014 to 2020",
      role: "B.S. Computer Science",
      org: "Kennesaw State University · President's List",
      points: [],
      tags: [],
      past: true,
    },
  ],

  projects: [
    {
      name: "Dell AI Voice Agent",
      status: "live at Dell",
      statusColor: "green",
      blurb: "An AI sales agent that answers real customer calls for Dell. I was selected to build its data foundation: a pipeline that gathers Dell product information and organizes it so the agent can answer accurately, plus the connections to Dell's systems. The team is now expanding the catalog and what the agent can do.",
      tags: ["Python", "Neo4j", "MCP", "LLM enrichment"],
      links: [],
    },
    {
      name: "Riffle TCG",
      status: "shipping · public beta Jan 2027",
      statusColor: "green",
      blurb: "An AI coaching platform for competitive Pokemon TCG, built with two friends. I'm the architect and product lead. 320+ merged PRs in about ten months, all written by agents under my direction.",
      tags: ["Go", "PostgreSQL", "React / TS", "Gemini"],
      links: [{ label: "riffletcg.app", href: "https://riffletcg.app" }],
    },
    {
      name: "Northstar",
      status: "open source",
      statusColor: "aqua",
      blurb: "A set of reusable steps for building software with an AI coding assistant. A feature moves from an idea to a written plan, a small spec, the code, a review, tests and a pull request, and I approve each step before the next one starts. Every important choice gets logged in a short decisions file that the AI reads before it touches anything, so it stays consistent as the project grows. It's how three of us build Riffle together, with about half the work coming from my two friends.",
      pipeline: true,
      tags: ["Claude Code", "Agent skills", "Codex"],
      links: [{ label: "github", href: "https://github.com/StephenDMay/northstar" }],
    },
    {
      name: "This site",
      status: "you're in it",
      statusColor: "purple",
      blurb: "A tiny tiling window manager in plain HTML, CSS and JS, themed after my Omarchy desktop. No framework, no build step.",
      tags: ["Vanilla JS", "Everforest"],
      links: [{ label: "source", href: "https://github.com/StephenDMay" }],
    },
  ],

  // Off the clock. "new" shows a small badge on the card. Edit the lines freely.
  interests: [
    { name: "Linux", line: "Daily driver on Omarchy and Hyprland, configured the way I like it.", color: "green" },
    { name: "Hardware", line: "Building and tuning my own machines.", color: "orange" },
    { name: "Networking", line: "My newest rabbit hole, mostly through my home lab.", color: "aqua", isNew: true },
    { name: "Tinkering", line: "If it can be taken apart or scripted, I'm in.", color: "yellow" },
    { name: "Practical software", line: "I like tools that do one useful thing well.", color: "blue" },
    { name: "Practical AI", line: "AI that does real work for real people, not demos.", color: "purple" },
    { name: "Self-sustainability", line: "Growing, fixing and making things myself when I can.", color: "green" },
    { name: "Reading", line: "Always partway through a book or two.", color: "orange" },
    { name: "Gaming", line: "PC rigs, Pokemon TCG, and the occasional ARPG grind.", color: "red" },
  ],

  // btop-style process list. status: run | learn | sleep
  skills: [
    { name: "csharp-dotnet", area: "backend", since: 2020, status: "run", load: 90 },
    { name: "kafka", area: "backend", since: 2020, status: "run", load: 70 },
    { name: "cassandra", area: "backend", since: 2020, status: "run", load: 65 },
    { name: "graphql", area: "backend", since: 2022, status: "run", load: 55 },
    { name: "python", area: "ai / data", since: 2025, status: "run", load: 85 },
    { name: "claude-code", area: "ai / agents", since: 2025, status: "run", load: 95 },
    { name: "mcp", area: "ai / agents", since: 2025, status: "run", load: 75 },
    { name: "neo4j", area: "ai / data", since: 2026, status: "run", load: 45 },
    { name: "go", area: "backend", since: 2025, status: "learn", load: 35 },
    { name: "typescript", area: "frontend", since: 2020, status: "run", load: 40 },
    { name: "angular", area: "frontend", since: 2020, status: "sleep", load: 10 },
    { name: "neovim", area: "tools", since: 2023, status: "run", load: 80 },
    { name: "linux", area: "tools", since: 2019, status: "run", load: 70 },
  ],
};

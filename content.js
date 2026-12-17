// All site copy lives here. Edit this file to change what the desktop says.
window.CONTENT = {
  name: "Stephen May",
  title: "Senior Software Engineer",
  location: "Raleigh, NC",
  email: "StephenDouglasM@gmail.com",
  github: "https://github.com/StephenDMay",
  linkedin: "https://linkedin.com/in/stephendmay",

  about: {
    lede: "I'm a senior software engineer at Dell, building across the stack from customer-facing Dell.com apps to internal sales and subscription tools, and lately the AI sales agent that's now taking real customer calls.",
    paragraphs: [
      "Six years in, I've worked on the backend and the front end, and I was promoted to Senior in 2026. This year I was picked to build the data foundation for the AI voice agent, which means the pipeline that feeds it Dell's product information and the connections that let it work with Dell's systems.",
      "Along the way I created an agentic development platform, and leadership asked me to be an AI Champion. I ran a self-led curriculum teaching developers how to build and work with AI, and it spread to 30+ engineers on 5+ teams and cut delivery cycles from two weeks to two or three days. It influenced Dell's company-wide Spec-Driven Development initiative, and I took what I learned and built Northstar, an open source harness for professional-grade software.",
      "Outside work I'm building Riffle TCG with two friends. It's an agentic analytics and test partner for competitive Pokemon players, and it opens to a public beta in January.",
    ],
  },

  experience: [
    {
      when: "2026 to now",
      role: "Agentic Platform & AI Infrastructure",
      org: "Dell Technologies · Senior Software Engineer",
      points: [
        "Selected to build the data foundation for an AI sales voice agent that's now live and taking real customer calls. I built the pipeline that gathers Dell product information and turns it into something the agent can answer from, plus the connections that let it work with Dell's systems.",
        "Created an agentic development platform and was asked by leadership to be an AI Champion. It spread to 30+ engineers across 5+ teams, taking delivery cycles from two weeks to two or three days.",
        "Ran a self-led curriculum of 9 recorded, hour-long sessions teaching developers to build and work with AI, reaching 30+ weekly attendees across global offices. The department I trained scored 88 on an internal survey asking whether AI makes people more productive, against 81 for the organization and 74 for the company.",
      ],
      tags: ["AI voice agent", "Python", "Neo4j", "MCP", "Claude Code"],
    },
    {
      when: "2020 to now",
      role: "Production Engineering, Dell.com and internal tools",
      org: "Dell Technologies · Software Engineer 2, promoted to Senior in 2026",
      points: [
        "Led the API v2 migration to a GraphQL-backed architecture and folded five Kafka handlers into one.",
        "Team point of contact for the MyAccount launch on Dell.com, running the cross-org war room through release.",
        "Shipped AI micro moments on the tech specs comparison table and took them global across locales.",
        "Brought the team's accessibility compliance (WCAG 2.1) from 80% to 100%.",
        "Built the customer-facing applications that help people buy servers on Dell.com, plus internal subscription management and sales tools, working across the stack from the backend services to the front end.",
        "Mentored two interns who went on to full-time roles.",
      ],
      tags: [".NET / C#", "Cassandra", "Kafka", "GraphQL", "Front end", "PCF"],
    },
    {
      when: "2020",
      role: "Full-Stack Developer",
      org: "Talent Path · bootcamp to contract at Dell",
      points: ["Two bootcamp-to-contract courses on separate stacks, Java and Angular and then .NET and React, followed by six months contracting at Dell before being chosen from the cohort to convert to full time."],
      tags: [],
      past: true,
    },
    {
      when: "2014 to 2020",
      role: "B.S. Computer Science",
      org: "Kennesaw State University · Dean's List and President's List",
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
      blurb: "An agentic analytics and test partner for competitive Pokemon TCG players. You ask questions in plain English, like what to play this weekend, and Riffle answers with real tournament data, pulling up deck lists, meta breakdowns and results right next to the chat. A deck builder and a saved deck box give it your list to reason about and test against the field, and there is a phone layout for the same app. Reviewing your own games from Pokemon TCG Live logs and what-if simulation are next. I'm the architect and product lead, building it with two friends: 320+ merged PRs in about ten months, all written by agents under my direction.",
      tags: ["Go", "PostgreSQL", "React / TS", "Gemini"],
      links: [{ label: "riffletcg.app", href: "https://riffletcg.app" }],
    },
    {
      name: "Northstar",
      status: "open source",
      statusColor: "aqua",
      blurb: "An open source harness for building software with AI coding agents. It is a set of Claude Code skills and a few document habits that take a feature from product vision to a merged pull request, with a human approving each step. Everything points back to the northstar, the product vision doc, so every plan and spec stays tied to what you are actually building. Decisions, roadmaps and bugs live in documents instead of chats, so a team can work asynchronously, with skills for developers, product managers and bug tracking. It also adapts: when the team or the app's plan changes, the harness checks the documents against each other and flags what no longer fits, so it changes with you.",
      pipeline: true,
      tags: ["Claude Code", "Agent skills", "Codex"],
      links: [{ label: "github", href: "https://github.com/StephenDMay/northstar" }],
    },
    {
      name: "This site",
      status: "you're in it",
      statusColor: "purple",
      blurb: "A trading card binder on a desk: open a pack and each card slides into the binder. Plain HTML, CSS and JavaScript with no framework and no build step.",
      tags: ["Vanilla JS", "CSS animation"],
      links: [{ label: "source", href: "https://github.com/StephenDMay" }],
    },
  ],

  // Persona. "new" shows a small badge on the card. Edit the lines freely.
  interests: [
    { name: "Linux", flavor: "You own the software.", line: "My daily driver is Omarchy, and Linux feels like the OS built for the agentic era.", color: "green",
      story: [
        "Working with AI early on in 2025, it was clear to me that a shift was happening and the barrier to technology was lowering. My initial love for Claude Code in the terminal led me to Linux, which feels like the OS that was built for the agentic era.",
        "Behind Linux is the philosophy that you own the software, and it has shaped my relationship with tech as a whole. I use Omarchy as my daily driver, and it has amplified my productivity and creativity. You can see that philosophy in a lot of the other cards in this section too.",
      ] },
    { name: "Hardware", flavor: "Deeper, not further away.", line: "AI pulled me deeper into how computers work, not further away from it.", color: "orange",
      story: [
        "Many people say AI abstracts us away from the inner workings of technology. I found the opposite to be true. AI has revived my interest in hardware and is pushing me deeper into understanding how computers actually work. Hardware, tinkering and building a home network so I can use AI in my own personal way are all starting to converge.",
        "Linux let me work with hardware more directly, and now I have a growing appetite to choose and use new and old hardware alike. The possibilities are endless when you pair an agent with something like a Raspberry Pi.",
      ],
      points: [
        "Choosing and using new and old hardware, from my main rig to laptops and a Steam Deck.",
        "Running Linux across my machines so I can work with the hardware directly.",
      ] },
    { name: "Networking", line: "Every Linux device I own is reachable by Claude over SSH.", color: "aqua", isNew: true,
      story: [
        "Networking is my newest rabbit hole. I've connected all of my Linux devices so Claude can reach them over SSH, which means I can diagnose any of them straight from my main rig.",
      ],
      points: [
        "Diagnosing every Linux device I own from my main rig, over SSH.",
        "Getting games running on my Steam Deck and gaming laptop, with a Steam troubleshooting skill that handles Proton and launcher problems.",
        "Sharing my Omarchy customizations across all of my systems with Syncthing.",
        "Upgrading my personal home network gear for better control.",
      ] },
    { name: "Tinkering", flavor: "Make it mine.", line: "If it can be taken apart or scripted, I'm in.", color: "yellow",
      story: [
        "Tinkering is where hardware, Linux and AI come together. I like building small things that make my setup mine, and now an agent can help me build them faster. It also helps to be handy with a tool or two, so I'm just as happy fixing something with my hands.",
      ],
      points: [
        "deckctl, a script I wrote that switches my monitor's inputs from a Stream Deck.",
        "A Raspberry Pi running Pi-hole to block ads and trackers across my whole network.",
        "Hearth, a custom UI addon I'm building for World of Warcraft.",
        "Omarchy customizations tuned and synced across my machines.",
      ] },
    { name: "AI Sidekick", flavor: "It starts out knowing my context.", line: "Home buying, AC repair, fantasy drafts and used books, with my own knowledge base as context.", color: "purple",
      story: [
        "I keep a personal knowledge base of notes on my house, my homelab, my games and more, so AI starts every conversation already knowing my context. That's what makes it useful for real life and not only for code.",
      ],
      points: [
        "Negotiating a home purchase.",
        "Dissecting and fixing issues with my AC.",
        "Automating the draft for a fantasy football team.",
        "Building a World of Warcraft addon to customize the UI.",
        "Finding and browsing targeted used books on Vinted.",
      ] },
    { name: "Augmentation vs Automation", flavor: "Make people more capable.", line: "Augment, not automate. AI should make people feel more powerful and capable.", color: "yellow",
      story: [
        "I believe strongly that AI can make us better at the things we strive to do, but only when it's used with the right intent. Working with an agent like a coworker can propel what one person is capable of, remove barriers that once felt insurmountable, and unlock potential in a lot of people. They just need to know how to use it right.",
        "Northstar and the other systems I build are made with this philosophy in mind: augment, not automate. If a system I built makes you feel more powerful and capable, that's a win in my book.",
      ] },
    { name: "Always Learning", flavor: "Fundamentals don't fade.", line: "Practicing C# and Go in structured sessions, with AI as the tutor.", color: "aqua",
      story: [
        "Working alongside AI-assisted development, I don't want my fundamentals to fade, so I keep practicing them on purpose. I run my own sessions with Claude inside my knowledge base, and I track progress there like a curriculum.",
        "Sessions rotate between new material, deep dives, recaps, applied problems and code review, so it never turns into passive reading.",
      ],
      points: [
        "C#: collections and LINQ, with timed mock-interview style problems.",
        "Go: the Tour of Go through basics, types and interfaces, with generics and concurrency next.",
        "A session rotation and progress log that lives in my knowledge base.",
      ] },
    { name: "Farming", flavor: "Patience pays off.", line: "A garden with my family, growing sustainable food and flowers.", color: "green",
      story: [
        "My wife and kids and I are working on a garden to start growing sustainable food and flowers. Farming takes planning and patience, and the payoff is long term, so it rewards perseverance in a way that not much else does.",
      ] },
    { name: "Hobbyist", flavor: "Respect my time, work my brain.", line: "Fiction, games that respect my time, and anything that works the brain.", color: "red",
      story: [
        "I read a lot of fiction, from literary classics to sci-fi and fantasy. Current favorites are Siddhartha, The Metamorphosis and the Red Rising trilogy.",
        "I'm a long-time gamer with a lot of titles under my belt, and these days I look for games that respect my time. I love competitive card games, which you can see in Riffle, and really any game that gives my brain a workout.",
      ],
      points: ["Favorite reads: Siddhartha, The Metamorphosis and the Red Rising trilogy.", "Competitive card games and puzzly games that make me think."] },  ],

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

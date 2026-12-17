import type { Callout, Course, ExtraCourse, Phase, Reading } from "../types";

// Researched December 2026 from the course pages on academy.claude.com.
// Course times and lesson counts come from Claude Academy.

const ACADEMY = "https://academy.claude.com/courses/";

const courses = {
  claudeCode101: {
    id: "cc101",
    title: "Claude Code 101",
    minutes: 90,
    lessons: "12 LESSONS + QUIZ",
    description:
      "How the agentic loop, context window, tools and permissions fit together. Installing in the terminal, VS Code or JetBrains, Plan Mode, the Explore → Plan → Code → Commit workflow, and CLAUDE.md, hooks and MCP.",
    note: "Assumes no prior experience with AI tools. Needs a paid Claude plan or an API key.",
    url: `${ACADEMY}claude-code-101`,
  },
  claudeCodeInAction: {
    id: "ccia",
    title: "Claude Code in action",
    minutes: 60,
    lessons: "9 LESSONS + QUIZ",
    description:
      "Longer, less supervised sessions: steering with plan mode and rewind, a lean CLAUDE.md, permission modes, hooks, headless runs, the GitHub Action for code review, checking unsupervised work and team plugins.",
    url: `${ACADEMY}claude-code-in-action`,
  },
  agentSkills: {
    id: "skills",
    title: "Introduction to agent skills",
    minutes: 60,
    lessons: "6 LESSONS",
    description:
      "Write a SKILL.md, make Claude pick it up with a good description, organize bigger skills, and share them. Also when to use a skill instead of CLAUDE.md, a subagent, a hook or MCP.",
    url: `${ACADEMY}introduction-to-agent-skills`,
  },
  subagents: {
    id: "sub",
    title: "Introduction to subagents",
    minutes: 45,
    lessons: "4 LESSONS",
    description:
      "Subagents run in their own context window and return a summary. Build custom ones, like a code reviewer, with limited tools and structured output, and avoid the common mistakes.",
    url: `${ACADEMY}introduction-to-subagents`,
  },
  capabilities: {
    id: "cap",
    title: "AI capabilities and limitations",
    minutes: 210,
    lessons: "13 LESSONS + QUIZ",
    description:
      "A mental model built on four properties: next-token prediction, what the model knows and why it can be confidently wrong, the context window as working memory, and how much instructions really steer it.",
    url: `${ACADEMY}ai-capabilities-and-limitations`,
  },
  fluency: {
    id: "flu",
    title: "AI Fluency: Framework and foundations",
    minutes: 240,
    lessons: "14 LESSONS + QUIZ",
    description:
      "The 4D framework for working with AI: Delegation, Description, Discernment and Diligence. The base for every other AI Fluency course.",
    url: `${ACADEMY}ai-fluency-framework-foundations`,
  },
  platform101: {
    id: "p101",
    title: "Claude Platform 101",
    minutes: 90,
    lessons: "13 LESSONS + QUIZ",
    language: "PYTHON + TS",
    description:
      "Your first API call, choosing a model by cost and speed, building the agent loop by hand and then with the SDK, thinking, built-in tools, Skills, MCP, context management and managed agents.",
    note: "Needs no AI experience, just coding. You need a Console account, an API key and some credit.",
    url: `${ACADEMY}claude-platform-101`,
  },
  claudeApi: {
    id: "api",
    title: "Building with the Claude API",
    minutes: 540,
    lessons: "67 LESSONS + 8 QUIZZES",
    language: "PYTHON",
    isKey: true,
    description:
      "The deep dive: prompting and prompt evals, tool use, RAG and agentic search, thinking, images, PDFs, citations, prompt caching, MCP, and agent workflows like chaining, routing and parallel runs.",
    note: "Lists Python and JSON as prerequisites. Split it over two weeks.",
    url: `${ACADEMY}building-with-the-claude-api`,
  },
  toolUse: {
    id: "tools",
    title: "Tool use with the Messages API",
    minutes: 90,
    lessons: "9 LESSONS + QUIZ",
    language: "PYTHON",
    isNew: true,
    description:
      "Tool descriptions that make Claude pick the right tool, strict schemas, parallel and streamed tool calls, code execution, web search, computer use, and cutting cost with prompt caching.",
    note: "Assumes you have written a tool loop by hand once, which you did in Phase 3.",
    url: `${ACADEMY}tool-use-with-the-messages-api`,
  },
  mcpIntro: {
    id: "mcp1",
    title: "Introduction to Model Context Protocol",
    minutes: 60,
    lessons: "10 LESSONS + QUIZ",
    language: "PYTHON",
    description:
      "MCP architecture, then building servers with tools, resources and prompts, and clients that use them. Ends with a document-management project.",
    note: "Needs basic Python and async/await. Already built an MCP server? Skim the basics.",
    url: `${ACADEMY}introduction-to-model-context-protocol`,
  },
  mcpAdvanced: {
    id: "mcp2",
    title: "Model Context Protocol: Advanced topics",
    minutes: 90,
    lessons: "11 LESSONS + QUIZ",
    description:
      "Sampling, progress and log notifications, roots, and the STDIO vs StreamableHTTP transports, with their state and scaling trade-offs.",
    url: `${ACADEMY}model-context-protocol-advanced-topics`,
  },
  evals: {
    id: "evals",
    title: "Introduction to evals",
    minutes: 60,
    lessons: "4 LESSONS + QUIZ",
    language: "PYTHON",
    isNew: true,
    description:
      "Set an accuracy floor, pick the cheapest model that meets it, build a test set from your own data, grade with code and an LLM judge, gate merges in CI and catch drift in production.",
    url: `${ACADEMY}introduction-to-evals`,
  },
  sdlcPlaybook: {
    id: "sdlc",
    title: "The AI-native SDLC playbook",
    minutes: 90,
    lessons: "14 LESSONS",
    isNew: true,
    description:
      "AI across the whole lifecycle: plan, design, build, test, deploy and maintain. Covers intent files, parallel sessions, evals in CI, AI pull-request review and hooks as approval gates.",
    note: "Written for engineering leads. Needs daily Claude Code use and a repo with CI you can change.",
    url: `${ACADEMY}ai-native-sdlc-playbook`,
  },
} satisfies Record<string, Course>;

export const PHASES: Phase[] = [
  {
    number: "01",
    title: "Code with Claude Code",
    pace: "WEEKS 1–2",
    goal: "Get productive right away. Learn how a coding agent works, then set it up so it follows your rules.",
    build:
      "On a real repo (your portfolio site works), write a CLAUDE.md, ship one feature using Plan Mode, then add a Skill for your code conventions and a reviewer subagent.",
    courses: [courses.claudeCode101, courses.claudeCodeInAction, courses.agentSkills, courses.subagents],
  },
  {
    number: "02",
    title: "Understand how AI behaves",
    pace: "WEEK 3",
    goal: "Learn why models get things wrong, so you can debug prompts instead of guessing.",
    build:
      "Take one bad answer Claude gave you in Phase 1. Work out which of the four properties caused it (prediction, knowledge, working memory, steerability) and fix the prompt.",
    courses: [courses.capabilities, courses.fluency],
  },
  {
    number: "03",
    title: "Build on the Claude API",
    pace: "WEEKS 4–5",
    goal: "Go from using AI to building with it: call models from your own code.",
    build:
      "Build a chat feature in a React app with a small Node route on the TypeScript SDK. Stream the reply, then give the model one tool it can call.",
    courses: [courses.platform101, courses.claudeApi],
  },
  {
    number: "04",
    title: "Tools, agents and MCP",
    pace: "WEEK 6",
    goal: "Give AI access to your tools, data and APIs, and make tool calls reliable.",
    build:
      "Wrap an API you use every day in an MCP server with the TypeScript SDK and connect it to Claude Code. Then add strict tool use to your Phase 3 app.",
    courses: [courses.toolUse, courses.mcpIntro, courses.mcpAdvanced],
  },
  {
    number: "05",
    title: "Ship it properly",
    pace: "WEEK 7",
    goal: "Measure quality before you ship, and bring AI into the whole team workflow.",
    build:
      "Write about 20 test cases for your Phase 3 feature, grade them with code plus an LLM judge, and block merges in CI when the score drops.",
    courses: [courses.evals, courses.sdlcPlaybook],
  },
];

export const CALLOUTS: Callout[] = [
  {
    label: "WHY THIS ORDER",
    text: "Claude Academy’s “Build with Claude” collection marks Claude Code 101, Claude Code in action and Claude Platform 101 as “Start here”. So you start by coding with AI, then learn why it behaves the way it does, then build with it.",
  },
  {
    label: "HEADS-UP FOR JS / TS DEVS",
    text: "The API, tool use, MCP and evals courses teach in Python. Claude Platform 101 has some TypeScript lessons. Port each example to the TypeScript SDK as you go. It’s great practice.",
  },
  {
    label: "BEFORE PHASE 3",
    text: "Set up a Claude Console account at platform.claude.com, create an API key, and add some credit. The API courses need it. Claude Code works with a paid Claude plan or an API key.",
  },
];

export const EXTRAS: ExtraCourse[] = [
  {
    title: "AI Fluency for builders",
    meta: "~3 HR · 9 LESSONS + QUIZ",
    description:
      "For engineers and product people: breaking down problems, writing acceptance tests before coding, and judging AI-written code before you ship it. Take after Phase 2.",
    url: `${ACADEMY}ai-fluency-for-builders`,
  },
  {
    title: "Building effective human-agent teams",
    meta: "45 MIN · BETA",
    description: "A short course on working alongside agents as a team. Good after Phase 4.",
    url: `${ACADEMY}building-effective-human-agent-teams`,
  },
  {
    title: "Claude on Google Cloud · Claude with Amazon Bedrock",
    meta: "8.5 HR · 8 HR",
    description: "Only if a job or client runs Claude through Vertex AI or Bedrock.",
    url: "https://academy.claude.com/courses",
  },
  {
    title: "AI Fluency for creative work",
    meta: "8 LESSONS + QUIZ",
    description: "Deliberate, well-reasoned choices about AI in creative practice. Useful for game art and animation.",
    url: `${ACADEMY}ai-fluency-for-creative-work`,
  },
];

export const READINGS: Reading[] = [
  {
    title: "Choosing the right effort level in Claude Code",
    meta: "Claude Academy tutorial · 15 min",
    url: "https://academy.claude.com/tutorials/choosing-the-right-effort-level-in-claude-code",
  },
  {
    title: "What is Claude Managed Agents?",
    meta: "Claude Academy tutorial · 4 min",
    url: "https://academy.claude.com/tutorials/what-is-claude-managed-agents",
  },
  {
    title: "Building effective agents",
    meta: "Anthropic engineering",
    url: "https://www.anthropic.com/engineering/building-effective-agents",
  },
  {
    title: "Effective context engineering for AI agents",
    meta: "Anthropic engineering",
    url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents",
  },
  {
    title: "Prompt engineering best practices",
    meta: "Claude docs",
    url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
  },
  {
    title: "Interactive prompt engineering tutorial",
    meta: "GitHub",
    url: "https://github.com/anthropics/prompt-eng-interactive-tutorial",
  },
  {
    title: "Claude Agent SDK overview",
    meta: "Claude Code docs",
    url: "https://code.claude.com/docs/en/agent-sdk/overview",
  },
];

export const SKIPPABLE: string[] = [
  "AI Fluency for educators",
  "AI Fluency for students",
  "AI Fluency for pK–12 educators",
  "pK–12 Train the Trainer",
  "AI Fluency for facilitators",
  "AI Fluency for nonprofits",
  "AI Fluency for small businesses",
  "AI Fluency for Scientists (beta)",
  "Deploying Claude Enterprise with confidence",
  "Introduction to Claude Tag (unless your team uses it in Slack)",
];

export const ACADEMY_COURSES_URL = "https://academy.claude.com/courses";

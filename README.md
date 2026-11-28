# personal-assistant

A personal assistant that brings structure to one person's life: what they want to achieve, what they are working on, when things happen, and every area of life they care about, from books and hobbies to career, finances and the house.

## The idea

Most tools organize one slice of life: a to-do list, a calendar, a budgeting app, a reading list, a home maintenance spreadsheet. Each works on its own, so the connections between them live only in the person's head. Is my savings rate on track for buying a house? Which of this year's goals did my reading move forward? What does the house cost to keep up?

This assistant is built as **a common core with modules**:

- **The core** holds the concepts every part of life shares: goals, projects, tasks, the calendar, routines, notes and reviews.
- **Modules** add the dimensions of a specific area: books for reading, accounts and net worth for finance, appliances and maintenance schedules for the house. Each module has the structure its area needs.
- **Links tie them together.** A module's data plugs into the core: finance feeds the metrics of a goal like *buy a house*, the house module schedules its maintenance as routines, and reading feeds a goal like *read 24 books this year*.

Modules are configurable: the person turns on the ones that matter to them, and only those appear.

```
  ┌────────────────────────── core ──────────────────────────┐
  │  goals ──→ projects ──→ tasks ──→ calendar ←── routines  │
  │    ↑                                                     │
  │  metrics                                                 │
  │                                                          │
  │  notes · reviews · links                                 │
  └──────────────────────────────────────────────────────────┘
     ↑           ↑           ↑           ↑           ↑
  reading     finance     career     house       …      ← modules
```

## The core

| Concept | What it is |
|---|---|
| **Goal** | Something to achieve or become, over months or years. A goal can have **metrics** with targets that show its progress. |
| **Metric** | A measured value over time, with a target and a deadline, such as *net worth: €500k by 2040*. A metric is recorded by hand or fed by a module. |
| **Project** | A finite piece of work with an outcome, usually serving a goal. It is done when its outcome is reached. |
| **Task** | A single next action. It may belong to a project, or stand alone, and can have a due date and a scheduled time. |
| **Calendar** | Where time is committed: events, scheduled tasks and routine occurrences, by day and week. |
| **Routine** | Something that repeats: a habit, a chore, a recurring check. Each occurrence is done or skipped, which shows consistency over time. |
| **Note** | Free text captured at any moment, standing alone or attached to anything, core or module. |
| **Review** | A guided weekly or monthly look back over goals, metrics, projects and every enabled module, ending with what to focus on next. |
| **Link** | A connection between any two items, in the core or in modules, so every item can show what it relates to. |

## Modules

A module covers one area of life with its own concepts, and connects to the core through a fixed set of **extension points**:

| Extension point | What the module can do | Example |
|---|---|---|
| **Metrics** | Feed a goal's metric with values it computes | Finance feeds *net worth* to *financial independence at 50* |
| **Tasks and projects** | Create tasks and projects, or attach to existing ones | A house repair becomes a project with tasks |
| **Routines and calendar** | Schedule recurring items and put events on the calendar | Filter replacement every 3 months |
| **Reviews** | Add a section to the weekly and monthly reviews | Books finished this month; spending against budget |
| **Links** | Let its items link to anything, including other modules' items | A repair links to its expense in finance |

Modules can also use each other when both are enabled: the house module records a repair's cost as a finance expense, and the career module can read finance's income history. A module never requires another one; it works on its own and does more when the other is there.

### Planned modules

| Module | What it tracks | Ties to the core |
|---|---|---|
| **Reading** | Books to read, reading, read; progress, ratings, notes and quotes | *Books read this year* metric; reading sessions as routines; book notes |
| **Hobbies** | Each hobby, practice sessions, skills, gear and costs | Practice routines; skill-level metrics; hobby projects |
| **Career** | Roles, skills, achievements, learning, contacts and income | Career goals and their metrics; learning projects; achievements in reviews |
| **Finance** | Accounts, transactions, budgets, savings, investments, net worth | Net worth, savings rate and budget metrics for goals like *buy a house* or *financial independence at 50* |
| **House maintenance** | The home's systems and appliances, maintenance schedules, repairs, warranties and costs | Maintenance as routines; repairs as projects; costs into finance |
| **House automation** | Devices, rooms, automations and their state | Automation projects; device maintenance routines; links to house items |

More modules come later, as the person needs them: health and fitness, travel, relationships, learning and others.

## Principles

- **Structure without ceremony.** Capturing a task, a book or an expense takes one step; organizing it can happen later.
- **Everything connects.** Any item, in the core or a module, can show what it belongs to and what it relates to.
- **Modules are optional.** The core works on its own; each enabled module adds a dimension, and turning one off hides it without deleting its data.
- **The person decides.** The app suggests nothing and changes nothing on its own. It shows the structure clearly, so the person can decide.
- **Their data, in one file.** All data, core and modules, lives in a single SQLite database that the person owns and can back up by copying it.

## Scope

- **Single user.** No accounts, no sharing, no multi-tenancy. It runs for one person.
- **A web app.** It works on desktop and phone browsers.
- **Modules are code.** Each module is part of this repository and is turned on or off in the app's settings. The person does not define new modules or fields in the app.
- **No AI, for now.** The first versions get the structure right. AI can come later, on top of that structure.

## Roadmap

The core comes first, then the module system, then the modules one by one:

1. **Foundation:** project setup, database, test setup, an empty app shell with navigation.
2. **Tasks and projects.**
3. **Calendar and routines.**
4. **Goals and metrics,** with metrics recorded by hand.
5. **Notes and links.**
6. **Reviews.**
7. **Module system:** the extension points, module settings, and a module's place in navigation, reviews and links.
8. **Reading,** the simplest module, to prove the module system end to end.
9. **Finance,** the module that feeds goal metrics the most.
10. **House maintenance,** using routines, projects and finance.
11. **Career, hobbies and house automation.**

## Stack

| Part | Choice | Why |
|---|---|---|
| Language | TypeScript | One language from server to tests |
| Server | [Hono](https://hono.dev) on Node.js, rendering HTML with JSX | Small, fast, standards-based |
| Interactivity | [htmx](https://htmx.org) | Pages stay server-rendered; the browser runs very little JavaScript |
| Database | SQLite through [Drizzle ORM](https://orm.drizzle.team) | One file, no database server, typed queries and migrations |
| Tests | [Vitest](https://vitest.dev) for unit and integration, [Playwright](https://playwright.dev) for end-to-end | Fast feedback, plus real-browser checks of every feature |

## Development

Prerequisites: Node.js 22 or later, and pnpm, enabled through Corepack (`corepack enable`) or installed on its own. The pnpm version is pinned in `package.json`.

```sh
pnpm install        # install dependencies
pnpm test:e2e:setup # download Chromium and its system libraries for end-to-end tests
```

`pnpm test:e2e:setup` installs system packages with the system package manager, so it needs root or sudo.

Run the app:

```sh
pnpm dev                 # start on http://localhost:3000 and reload on change
pnpm build && pnpm start # compile to dist/ and run the compiled server
```

Both listen on port 3000 by default; set `PORT` to use another one, for example `PORT=8080 pnpm start`.

Test:

```sh
pnpm test      # unit and integration tests, then end-to-end tests
pnpm test:unit # Vitest only: src/**/*.test.ts(x) and test/**/*.test.ts(x)
pnpm test:e2e  # Playwright only, in Chromium; starts the app on port 3100 itself
pnpm typecheck # type-check without emitting
```

## Built by a factory

This app is built by an [agentic software factory](https://github.com/assisrafael/claude-code-agentic-software-factory-plugin): each roadmap step is a job that the factory plans, implements, tests and delivers as a pull request for human review.

## License

[MIT](LICENSE)

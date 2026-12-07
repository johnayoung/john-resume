---
title: "The Agentic SDLC: Where the Bottleneck Moves When Agents Code"
date: 2026-12-07
draft: false
pillar: team-process
author: "John Young"
description: "Agents lifted commits 240%, releases 30%. The agentic SDLC is the old lifecycle with an elastic build phase: find the rung that absorbs the gain, then fix its gate."
keywords: ["agentic SDLC", "AI software development lifecycle", "code review bottleneck", "spec-driven development", "AI coding agents"]
tldr:
  - "The agentic SDLC is the old lifecycle with an elastic build phase, and agent gains leak at a downstream rung: across 500,000+ GitHub developers, agents raised commits by a cumulative 240% but releases only 30% (a working paper, not yet peer-reviewed), so find the rung that absorbs the gain and fix its gate."
  - "Review is now the rate limit, so treat reviewer hours as a budget: cap agent PRs in flight per reviewer, and plan capacity in merge-ready task length from your own merge log, not benchmark time horizons. That planning unit is the author's inference, not a sourced claim."
  - "Harden the release gate instead of relaxing it with rollback paths, batch caps, and tests the agent cannot edit, and budget maintenance for the complexity agents leave behind, because the velocity spike fades within months while the warnings and complexity persist."
---
{{< eli5 hint="no background needed · 10 min" audience="for readers outside AI engineering" >}}
AI helpers can now write software much faster, and this post is about where that extra speed ends up.

## The big idea

Picture a restaurant kitchen where the cooks suddenly work far faster. Plates pile up at the pass, where one person checks each dish before it goes out. If that person can't keep up, the diners don't get fed any faster. The extra speed just collects in a different spot.

Software teams using AI coding agents are in that kitchen. In a large study of more than 500,000 developers on GitHub, developers who moved up to the most autonomous AI agents made 240% more code changes, counting all the AI tools they had used along the way. The amount of finished software actually released to users rose only 30%. The gap did not disappear. It built up in three places: the line of work waiting to be checked, software that breaks more often once it is out, and a growing mess that slows the team down later. So the useful question is not which step the AI can do. It is which step is quietly soaking up what the AI already produces.

The authors of that study say this is a working paper that other experts have not yet reviewed. Treat it as strong evidence, not a settled fact.

## Find where your gains are leaking

Writing software goes through steps: decide what to build, plan, write, check, release, maintain. The AI made one step, writing, stretch like elastic. The first job is to find the step downstream that is absorbing the stretch.

The study followed the work down the chain: code written, then projects, then actual releases. Each step down lost a lot of the gain. The researchers' reading is that the hard part is shifting from writing code to checking it, fitting it together, and getting it out the door. They call that consistent with their data so far, not proof.

A second company's data on whole organizations found the same thing: people on teams that used AI heavily finished more individual pieces of work, yet there was no clear improvement for the company overall.

You can measure this yourself. Count each step for a few months around when your team started using AI, then divide each count by the one before it. The step where the ratio drops the most is your leak.

## Match the amount of planning to the size of the change

Cheap code makes vague instructions expensive. When the AI can produce code instantly, a fuzzy idea turns into piles of work that never ships. In the study, developers who adopted these tools made 79% more side branches of work, many of them later abandoned. One group of researchers calls the pattern a paradox: the better the AI gets at writing, the more it depends on people writing clear instructions.

Some tool makers answer with full paperwork for everything: write requirements, then a design, then a task list, with a human approving each stage. That is a lot for a small job. One reviewer who tried it on a small bug got four user stories and sixteen acceptance criteria. In interviews, working developers commonly skipped the paperwork for small tasks, bugs, and one-off scripts, and each person drew the line in a different place.

The post's advice is to set the line as a team rule instead of leaving it to each person. Big changes that touch many parts of the product get the full process. A well-understood change in one place gets a lighter version. A small bug gets a short task description with a clear way to tell when it is done. And anything touching logins, billing, or moving data gets the full process however small it is, because the damage if it goes wrong sets the care needed, not the number of lines.

Planning is also moving toward the AI, but not away from people. People in one company's survey still reported the smallest productivity gains on planning and design work.

## Plan by what actually gets accepted, not by what passes a test

The post flags this section as the author's own inference. No single source says it outright; it follows from several research results.

Code that passes an automatic check is not the same as code a human maintainer would accept. A research group had real maintainers review AI-written fixes that had passed the automated tests. Roughly half would not have been accepted. For one model, the tests suggested it could handle tasks of about 50 minutes, while the maintainers' judgment suggested about 8, around seven times lower. The post says to hold that number loosely: it is one model, one attempt per task with no chance to improve, and the researchers do not call it a limit on what the AI can do.

Two other things do not make good planning numbers either. Benchmark scores keep climbing, and someone will bring one to your planning meeting, but they measure something different from what you ship. And people's feeling of being faster is unreliable: in one experiment, experienced developers believed AI had sped them up about 20% while they were measured to be 19% slower. That experiment used early-2025 tools on big codebases the developers knew well, so don't read it as "AI always slows people down." The durable lesson is that the feeling and the reality can point in opposite directions.

So the post suggests planning from your own history. For example: of the small tasks the AI did last month, what share was accepted the first time without rework? Plan that slice as AI work and put the rest on the review budget.

## Treat the people who check the work as the limited resource

Checking the work is now the thing that sets the pace. Reports from two separate companies agree on the direction. On teams using AI heavily, people merged more pieces of work, those pieces were bigger, and they waited much longer for someone to look at them. One report found work being approved with no review at all going up. One engineer at an AI company estimated that their job had shifted to mostly reviewing and fixing, not writing new code.

The post is careful here: that data comes from companies that sell tools, and it shows things moving together, not proof of cause. Read it as showing which way things lean, not how big the effect is.

The danger is skipping the check. When the pile of work grows faster than the checkers can clear it, the easiest thing to give up is the checking itself. The post suggests protecting reviewers' time like a budget: limit how much AI work can be waiting on each reviewer, make reviews required, cap how big a change can be, and give AI-written work its own reviewers with their own time. Do this math before adding more AI helpers, not after.

## Make the final safety gate stronger, not looser

The post flags the specific gates in this section as the author's inference, built from the research. The research itself names the general safety nets, but not these exact ones.

The research behind this section says AI speeds up work, but that can expose weak spots later in the process. Without strong safety nets such as automatic testing, good records of every change, and quick feedback, more change leads to more breakage. These are survey results that show a link, not proof of cause. Company data lines up with them, showing more breakdowns relative to the amount of work as AI use rises.

So keep the gate, and make it tougher. Every change should say in advance how to undo it. Keep changes small. Keep the tests out of the AI's reach, so it cannot quietly edit the very test that is judging its work. Track how often things break per piece of work next to how often you release. And scan AI-written code for security problems like any other code. One benchmark found only 55% of the AI's code was secure, but that was a test on small, context-free tasks from a company that sells security scanners. It is not a measure of real-world failure, though it is reason enough to scan.

## Set aside time for the mess AI leaves behind

The speed boost fades; the mess it leaves does not. Researchers studying open-source projects that adopted one AI coding tool found the speed gain lasted only about two months. Meanwhile, warnings from automatic code checkers rose about 30% and the code became about 42% more tangled, and stayed that way. Their model suggests the tangle then slows the team down, though the post says that causal reading depends on the model's assumptions and one alternative method did not reproduce the quality effects. A follow-up on autonomous AI agents saw a similar pattern.

So cleanup needs its own scheduled time and budget. Time left over is not a budget. The post gives a small script that measures, for each part of the code, how much more tangled each new change makes it, so cleanup can be scheduled before the slowdown shows up. Both studies looked at open-source projects, so set your limits from your own numbers.

## The basics still matter most

None of this is a new method. It is the old good habits applied harder. In one year's survey, more AI use came with slightly lower delivery speed and noticeably lower stability. The conclusion was that a better process does not help unless the basics are there: small changes and solid testing. A year later, speed had turned positive but stability was still negative. As that survey puts it: "AI doesn't fix a team; it amplifies what's already there."

What stays human is judgment: deciding what a change means and whether to accept its risk. One paper argues this, but its authors say their ideas are still hypotheses to be tested, not laws. The post's reading is that every step where the gain leaked was a step where a person had to decide, check, fit things together, or accept a risk.

AI makes the writing step stretchy. It does not make the judgment around it stretchy.

## What this means for you

If you or your team use AI to write code, do not assume faster writing means faster delivery. Measure each step against the one before it, find the step where the gain drops off, and fix that step first. Most likely that means protecting the time of the people who check the work, keeping changes small, making sure every change can be undone, and scheduling cleanup. These are old habits, now applied more strictly.

---

**The technical terms, in plain words**
- SDLC (software development lifecycle) = the usual steps of making software: decide, plan, write, check, release, maintain
- Agentic / coding agent = an AI that carries out coding tasks on its own, not just suggesting a line at a time
- Commit = one saved set of code changes
- Pull request (PR) = a proposal to add a set of changes to the main code, waiting for someone to look at it
- Merge = accepting a proposal into the main code
- Release = software actually delivered to users
- Review = a person reading proposed changes before they are accepted
- Review queue = the line of changes waiting to be read
- Spec / spec-driven development = writing down clearly what a change should do before the AI builds it
- Acceptance criteria = the list of things that must be true for the work to count as done
- Benchmark / time horizon = a standard test of how long a task the AI can handle
- Maintainer = a person who looks after a software project and decides what gets accepted into it
- Rollback = undoing a change after it has gone out
- Batch size = how much change is bundled into one go
- Feature flag = a switch that turns a new feature on or off without redoing the code
- SAST = automatic scanning of code for security problems
- Static analysis warnings = flags raised by automatic code checkers about likely problems
- Cognitive complexity = a score for how hard code is for a person to follow
- Working paper = a research paper shared before other experts have reviewed it
- DORA = a long-running research program that surveys software teams on what makes delivery fast and stable

**Keep reading:** <a class="leaf-exit" href="#essay">the full version, with the research and sources &darr;</a>
{{< /eli5 >}}

Across more than 500,000 GitHub developers, autonomous coding agents raised commits by a cumulative 240% and releases by 30% ([NBER: Writing Code vs. Shipping Code](https://www.nber.org/papers/w35275)).

The gap between those two numbers did not vanish. It piled up in three places: review queues, release instability, and complexity that slows next quarter's commits.

So the useful question for an engineering leader is not which phase agents can automate. It is which phase is quietly absorbing what they already produce.

---

## Find Where Your Agent Gains Leak Out

The agentic SDLC is the old lifecycle with one phase that suddenly stretches. Before you redesign anything, find the downstream rung that absorbs the stretch.

Most lifecycle diagrams skip that step. Addy Osmani's essay says requirements, architecture and verification "stay slow, because they're judgment work" ([Addy Osmani: The New Software Lifecycle](https://addyosmani.com/blog/new-sdlc-vibe-coding/)). That is probably right. But it asserts where the slowness lives without measuring it.

The measurement exists. Demirer, Musolff and Yang matched public GitHub activity to AI usage telemetry. Then they followed each tool generation's effect up what they call the production hierarchy:

> These gains, however, attenuate sharply across the production hierarchy: the 240% cumulative effect falls to 80% for the number of projects, and to 30% for actual releases.
> — [NBER: Writing Code vs. Shipping Code](https://www.nber.org/papers/w35275)

Here it is laid out as a chain. The cumulative figures sit beside the paper's single-tool Claude Code row:

| Rung | Autonomous agents, cumulative (abstract) | Claude Code, one generation (Table 6, weeks 21-30) |
|------|------------------------------------------|----------------------------------------------------|
| Commits | +240% | +295.5% |
| Pull requests | not reported | +178.9% |
| Projects (repos) | +80% | +87.5% |
| Releases | +30% | +39.4% |

Read it top to bottom. The Claude Code row loses roughly seven-eighths of its commit effect before it reaches a release.

The authors' reading: "the binding constraint appears to be shifting from writing code to reviewing, integrating, and distributing it" ([NBER: Writing Code vs. Shipping Code](https://www.nber.org/papers/w35275)). They hold that reading as consistent with the data so far. This is a working paper, and it has not been peer-reviewed.

The same leak shows up at company scale. Faros AI found developers on high-adoption teams merge 98% more pull requests. Yet the report adds: "we observed no significant correlation between AI adoption and improvements at the company level" ([Faros AI: The AI Productivity Paradox](https://www.faros.ai/blog/ai-software-engineering)).

**The redesign question is therefore: which rung of your own chain falls hardest when agent output rises?**

You can chart the GitHub half of the chain in a few minutes. The script below pulls one month. Run it for the six months around your agent rollout, then divide each rung by the one above it.

```bash {title="One month of the chain"}
REPO=your-org/your-repo; SINCE=2026-11-01; UNTIL=2026-11-30

# commits on the default branch
gh api "repos/$REPO/commits?since=${SINCE}T00:00:00Z&until=${UNTIL}T23:59:59Z&per_page=100" \
  --paginate --jq '.[].sha' | wc -l
# PRs opened, PRs merged, PRs merged with no review
gh pr list -R "$REPO" --state all    --search "created:$SINCE..$UNTIL" --limit 1000 --json number --jq length
gh pr list -R "$REPO" --state merged --search "merged:$SINCE..$UNTIL" --limit 1000 --json number --jq length
gh pr list -R "$REPO" --state merged --search "merged:$SINCE..$UNTIL review:none" --limit 1000 --json number --jq length
# releases published in the window
gh release list -R "$REPO" --limit 500 --json publishedAt \
  --jq "[.[] | select(.publishedAt >= \"$SINCE\" and .publishedAt <= \"${UNTIL}T23:59:59Z\")] | length"
```

Incidents come from your paging tool, not GitHub. Add them as the last rung.

The ratio that drops most month over month is your leak. To run the whole chain at once with review time, PR size and reverts added, and have it name the ratio that fell hardest, use [sdlc-leak-audit](https://github.com/johnayoung/agent-engineering-toolkit). The sections below walk the chain in delivery order.

---

## Size the Spec to the Change

Spec-driven development is right about where intent now lives. It is wrong about how much of it every change needs.

When generation gets cheap, underspecified intent turns into commits that never become a release. After adopting sync agents, developers in the NBER data "create 79% more branches, exploring features that are often later abandoned" ([NBER: Writing Code vs. Shipping Code](https://www.nber.org/papers/w35275)). Sirqueira and Faciroli name the mechanism:

> This relationship leads to what we call the Specification Paradox: the more capable AI systems become at generating code, tests, and documentation, the greater the dependence on high-quality human-produced specifications.
> — [Sirqueira & Faciroli: The Specification Paradox](https://arxiv.org/abs/2608.16618)

The vendor answer is full ceremony on everything. GitHub's Spec Kit runs four phases: Specify, Plan, Tasks and Implement. And "you don't move to the next one until the current task is fully validated" ([GitHub: Spec-driven development with AI](https://blog.github.com/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/)). Kiro's default workflow makes the design wait on you: "Once you confirm the requirements, Kiro generates a `design.md` document that describes how to implement them" ([Kiro: Requirements-First Feature Specs](https://kiro.dev/docs/specs/feature-specs/requirements-first/)).

On small work, that ceremony is overhead, not control. Birgitta Böckeler ran Kiro on a small bug and got "4 'user stories' with a total of 16 acceptance criteria." Spec-kit also felt like overkill to her, for what would have been a 3-5 point story on a past team ([Böckeler: Understanding Spec-Driven-Development](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html)).

Practitioners already sort by size. Agarwal and colleagues found tool users "commonly skipped SDD for small tasks, bugs, and one-off scripts," and urgent hotfixes skipped it too. Some chose rigor by the cost of failure, not by size ([Agarwal et al.: SDD as Prescribed and as Practiced](https://arxiv.org/abs/2608.25202)).

Kiro concedes the point in its own docs: "For well-understood features, you can also use Quick Spec to auto-generate all three artifacts without approval gates" ([Kiro: Specs](https://kiro.dev/docs/specs/)).

Turn that into a rule the whole team applies:

| When you see | Do |
|--------------|----|
| A new feature that crosses several modules or changes a public contract | Requirements, then design, each confirmed by a human, then a reviewed task list before code is generated |
| A well-understood feature inside one module | Quick spec with no approval gates; one human read of the task list before the agent starts |
| A bug, a hotfix, or a 3-5 point story | A task spec plus [executable done-criteria](/blog/agent-done-criteria-predicates/), shaped like [a single well-scoped agent task](/blog/anatomy-of-a-perfect-ai-agent-task/) |
| Any change touching auth, billing, or data migrations, at any size | Full ceremony anyway: the blast radius sets the rigor, not the line count |

Write the table down as a team agreement. The Agarwal paper found every participant set their own threshold. Its recommendation: teams should "agree as a team on what warrants a spec, instead of leaving these decisions to each developer" ([Agarwal et al.: SDD as Prescribed and as Practiced](https://arxiv.org/abs/2608.25202)).

Planning is moving toward the agent, but not away from people. At Anthropic, design or planning rose from 1.0% to 9.9% of Claude Code transcripts. Yet survey respondents still reported the least productivity gains on design and planning tasks ([Anthropic: How AI is transforming work at Anthropic](https://www.anthropic.com/research/how-ai-is-transforming-work-at-anthropic)).

---

## Plan in Merge-Ready Task Length

> **Author's judgment.** Re-denominating planning capacity in measured merge-ready task length is my inference, not a claim any source makes. It follows from four METR premises: grader-passing work is not merge-ready, test-passing agent PRs still needed human fixing, benchmark time horizons are long and growing, and developers' own sense of their speedup had the wrong sign.

The commit rung counts work that passed a grader. The release rung counts work a maintainer accepted. A plan built on the first number will overbook the second.

METR measured the gap. It had maintainers from three SWE-bench Verified repositories review agent PRs. They found "roughly half of test-passing SWE-bench Verified PRs written by mid-2024 to mid/late-2025 agents would not be merged into main by repo maintainers." For Claude Sonnet 4.5, that is about a 50-minute time horizon by the automated grader and about 8 minutes by maintainers, "roughly a 7× overstatement" ([METR: Many SWE-bench-Passing PRs Would Not Be Merged](https://metr.org/notes/2026-03-10-many-swe-bench-passing-prs-would-not-be-merged-into-main/)).

Hold that figure loosely. It covers one model, extrapolated in an appendix. The agents got one attempt with no chance to iterate. METR does not call it a capability limit. What matters here is the planning gap, not the ceiling.

An earlier METR study points the same way. Claude 3.7 Sonnet passed maintainer-written tests 38% of the time on real issues from two large repositories. Yet on manual review of a subset, "none of them are mergeable as-is." Reviewers estimated about 42 minutes of fixing per PR ([METR: Algorithmic vs. Holistic Evaluation](https://metr.org/blog/2025-08-12-research-update-towards-reconciling-slowdown-with-time-horizons/)).

Meanwhile, the headline number keeps climbing. Time Horizon 1.1 puts Claude Opus 4.5 at a 320-minute 50% horizon, with the doubling time since 2024 down to 89 days ([METR: Time Horizon 1.1](https://metr.org/blog/2026-01-29-time-horizon-1-1/)). That number will show up in your planning meeting. It measures something other than your release rung.

Felt speedup is no better as a planning unit. In METR's randomized trial, experienced developers forecast that AI would cut completion time by 24%. Afterward, they believed it had cut 20%. In fact, they were 19% slower ([Becker et al.: Early-2025 AI and Developer Productivity](https://arxiv.org/abs/2507.09089)). The trial used early-2025 tools on large repositories the developers knew well, so don't generalize the slowdown. The perception gap is the durable lesson.

**Bad:** "Agents handle five-hour tasks now. Double the sprint commitment."

**Good:** "Last month, 40% of our agent PRs that took under 30 human-minutes merged on the first try without rework. Plan that slice as agent work and put the rest on the review budget."

The 40% is whatever your own merge log says. The point is that it comes from your repository, not a benchmark.

Some teams are already loosening the old unit. In an Easy Agile survey, "A quarter say story points matter less or they dropped them" ([Easy Agile: The State of Agentic Engineering 2026](https://www.easyagile.com/blog/state-of-agentic-engineering-2026)). A vendor survey of 52 teams is a weak signal at best.

The replacement unit is bounded, verifiable work your agents have already proven they can land. Size it with the decomposition rules in [how to size tasks for AI coding agents](/blog/how-to-size-tasks-for-ai-coding-agents/).

---

## Staff Review as the Binding Constraint

Review is the lifecycle's rate limit now. Treat reviewer hours as a budget you protect, not a queue you hope drains.

On the commit-to-merge rung, vendor telemetry agrees on the direction. The same Faros report that counted 98% more merged pull requests found "PR review time increases 91%," alongside "a 154% increase in average PR size" ([Faros AI: The AI Productivity Paradox](https://www.faros.ai/blog/ai-software-engineering)). Its 2026 follow-up is worse: "Median time in review is up 441.5%," and "Pull requests merged without any review, human or agentic, are up 31.3%" ([Faros AI: The AI Acceleration Whiplash](https://www.faros.ai/blog/ai-acceleration-whiplash-takeaways)).

A second, independent vendor sees the same queue. DX reports that "Organizations with high AI code generation wait 105% longer for a first review" than low-generation ones. Review capacity, it says, hasn't kept pace with authoring capacity ([DX: State of AI Impact in Engineering, Q3](https://getdx.com/report/state-of-ai-impact-in-engineering-q3-report/)).

Both datasets are correlational and vendor-collected. Read them as direction, not effect size.

The shift is visible at the individual level too. One Anthropic engineer estimates their work has shifted "70%+ to being a code reviewer/reviser rather than a net-new code writer" ([Anthropic: How AI is transforming work at Anthropic](https://www.anthropic.com/research/how-ai-is-transforming-work-at-anthropic)).

The footgun is the unreviewed merge. When the queue grows faster than reviewers can clear it, the cheapest thing to give up is [the review itself](/blog/evaluating-ai-coding-agent-output/). Watch for these signals on the chain you charted:

| Signal | What it means | Move |
|--------|---------------|------|
| Median review time and merge count both rising month over month | The queue is absorbing agent output, and reviewers are skimming to keep up | Cap agent PRs in flight per reviewer; new agent work starts only when one merges |
| Share of PRs merged with `review:none` rising | The review gate is being bypassed, not scaled | Turn on required reviews in branch protection for every branch agents push to |
| Median PR size rising alongside time to first review | Agents are handing reviewers batches too large to read | Set a hard diff-size limit and split above it before the PR is opened |
| Agent PRs waiting longer for first review than human PRs | Reviewers are triaging agent work last | Give agent PRs a named reviewer rotation with its own time budget |

Do the capacity math before you add more agents, not after. Reviewer-hours set the ceiling on agent PRs a team can absorb. The table only tells you when you have hit that ceiling. [The sizing math for that ceiling](/blog/review-capacity-agent-throughput/) is worked out separately.

---

## Harden the Release Gate, Do Not Relax It

> **Author's judgment.** The five gates below are my inference. DORA names strong version control, rollback, small batches and automated testing as the safety nets that separate AI-driven throughput from AI-driven instability; it does not prescribe these specific gates.

Throughput gains turn into instability when more change runs through a gate built for human-paced change. For the merge-to-release rung, DORA's 2025 report states the mechanism directly:

> This confirms our central theory - AI accelerates software development, but that acceleration can expose weaknesses downstream. Without robust control systems, like strong automated testing, mature version control practices, and fast feedback loops, an increase in change volume leads to instability.
> — [DORA: Announcing the 2025 DORA Report](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report)

DORA's AI Capabilities Model names the safety nets. "Strong version control practices are the essential safety net that allows teams to experiment with AI-generated code confidently." It also finds that "in the presence of more frequent rollbacks, AI's positive influence on team performance is amplified" ([DORA: 2025 AI Capabilities Model](https://services.google.com/fh/files/misc/2025_dora_ai_capabilities_model.pdf)).

These are survey associations, not causal effects. Vendor telemetry lines up anyway: "The incidents-to-PR ratio is up 242.7% as teams move from low to high AI adoption" ([Faros AI: The AI Acceleration Whiplash](https://www.faros.ai/blog/ai-acceleration-whiplash-takeaways)).

So keep the gate and harden it:

- **Write the rollback path into every change.** Each agent PR names its revert before it merges: a feature flag, a reversible migration, or a `git revert` known to apply cleanly. If nobody can say how to undo it, it does not ship.
- **Cap the batch.** DORA calls working in small batches "a critical countermeasure to the risks of AI-assisted development" ([DORA: 2025 AI Capabilities Model](https://services.google.com/fh/files/misc/2025_dora_ai_capabilities_model.pdf)). Enforce a diff-size limit in CI. Agent PRs over the limit fail before a human spends time on them.
- **Put the tests outside the agent's reach.** Add a `CODEOWNERS` line such as `/tests/ @your-org/release-owners` and require code-owner review in branch protection. Then an agent PR that edits the test gate cannot merge without the humans who own it.
- **Put instability per merged PR on the release dashboard.** Track incidents per merged PR and rework rate next to deployment frequency. If more volume buys more incidents, both show up in the same chart.
- **Scan agent output like any other code.** In Veracode's benchmark of 80 coding tasks, "only 55% of AI-generated code was secure" ([Veracode: AI-Generated Code: A Double-Edged Sword](https://www.veracode.com/blog/ai-generated-code-security-risks/)). That is a benchmark rate on context-free functions, from a vendor that sells the scanner. It is not a production defect rate. It is still reason enough to run SAST on every agent PR.

---

## Budget Maintenance for Persistent Complexity

The velocity spike fades within months. The complexity it leaves behind does not. So maintenance needs a scheduled phase with its own budget. Whatever time is left over is not a budget.

He et al. studied open-source repositories that adopted Cursor. The speed gain was short-lived: "The only significant development velocity gain is in the first two months post Cursor adoption," the authors write. The quality cost was not: "static analysis warnings increase significantly by 30.3%, and code complexity increases by 41.6%" and stay elevated ([He et al.: Speed at the Cost of Quality](https://arxiv.org/abs/2511.04427)).

Their time-series model goes further: "A 100% increase in code complexity and static analysis warnings causes a 64.5% and 50.3% decrease in development velocity as measured by lines added, respectively." That causal reading rests on the model's assumptions. One alternative estimator in the appendix does not reproduce the quality effects. Treat it as strong evidence, not settled fact.

The agent-specific follow-up shows the same shape, even where velocity gains are weak. Across repositories adopting autonomous agents, Agarwal, He and Vasilescu found "static-analysis warnings rise by about 18% and cognitive complexity by roughly 39%." Their conclusion: "agents accelerate the introduction of code that raises long-term cognitive and maintenance load" ([Agarwal, He & Vasilescu: AI IDEs or Autonomous Agents?](https://arxiv.org/abs/2601.13597)).

This is where the chain closes into a loop. Complexity added at the bottom rung this quarter shrinks the commit rung next quarter. He and colleagues suggest "refactoring sprints triggered by code quality metrics," and that trigger needs a measurement that runs on every agent PR.

```bash {title="scripts/complexity-budget.sh"}
#!/usr/bin/env bash
# Per-module lint warnings and cognitive complexity, PR base vs head.
# Needs eslint-plugin-sonarjs loaded in the repo's ESLint config, plus jq.
# CI (on pull_request): bash scripts/complexity-budget.sh "$BASE_SHA"
set -euo pipefail
BASE="${1:?usage: complexity-budget.sh <base-sha>}"
MAX_WARN_DELTA="${MAX_WARN_DELTA:-5}"   # new warnings allowed per module
MAX_CC_DELTA="${MAX_CC_DELTA:-15}"      # added cognitive complexity per module

measure() {  # prints "<module> <warnings> <cognitive-complexity>"
  { npx eslint src --format json \
      --rule '{"sonarjs/cognitive-complexity": ["warn", 0]}' || true; } \
  | jq -r '[ .[] as $f
             | ($f.filePath | capture("/src/(?<m>[^/]+)/").m // "src") as $mod
             | $f.messages[]
             | if .ruleId == "sonarjs/cognitive-complexity"
               then {mod: $mod, warn: 0,
                     cc: (.message | capture("from (?<n>[0-9]+)").n | tonumber)}
               else {mod: $mod, warn: 1, cc: 0} end ]
           | group_by(.mod)[]
           | "\(.[0].mod) \(map(.warn) | add) \(map(.cc) | add)"' | sort
}

measure > head.txt
git worktree add --quiet --detach /tmp/base "$BASE"
ln -s "$PWD/node_modules" /tmp/base/node_modules
(cd /tmp/base && measure) > base.txt

join -a1 -a2 -e 0 -o 0,1.2,1.3,2.2,2.3 base.txt head.txt \
| awk -v mw="$MAX_WARN_DELTA" -v mc="$MAX_CC_DELTA" '
    { dw = $4 - $2; dc = $5 - $3
      printf "%-24s warnings %+4d  cognitive %+5d\n", $1, dw, dc
      if (dw > mw || dc > mc) fail = 1 }
    END { exit fail }' | tee complexity-delta.txt
```

On each PR, the script prints every module's change in warnings and summed cognitive complexity. It fails the check when either delta crosses the module budget.

Archive `complexity-delta.txt` per merge and you have a trend line. That trend line schedules the refactoring sprint before the slowdown announces itself.

Both papers are scoped to open-source projects, so set thresholds from your own baseline.

The ownership side of the same debt, who gets paged for code nobody on the team wrote, is covered in [comprehension debt and on-call ownership](/blog/comprehension-debt-on-call-ownership/).

---

## Keep What Does Not Change

None of the above is a new methodology. The fundamentals are what made agents useful in the first place.

DORA's data points the same way. In the 2024 report, rising AI adoption came with an estimated 1.5% decrease in delivery throughput and a 7.2% reduction in delivery stability. DORA's conclusion: a better development process does not improve delivery without "the basics of successful software delivery, like small batch sizes and robust testing mechanisms" ([DORA: Highlights from the 10th DORA report](https://cloud.google.com/blog/products/devops-sre/announcing-the-2024-dora-report)).

A year later, throughput had turned positive. Stability stayed negative. DORA's summary was blunt: "AI doesn't fix a team; it amplifies what's already there" ([DORA: Announcing the 2025 DORA Report](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report)).

What stays human is the judgment: deciding what a change means, and whether to accept its risk. Wang and Liu put the boundary this way:

> Problem framing, semantic commitment, verification, integration, attention, and residual-risk acceptance remain bounded by human cognition, organizational authority, and economic capacity.
> — [Wang & Liu: Software Engineering in the Agent Era](https://arxiv.org/abs/2609.04630)

That is a theory paper. Its authors say Progressive Specification and bounded-capacity analysis "remain hypotheses to be tested rather than laws." The empirical sections above are its test so far. Every rung of the chain leaked where a human had to frame, verify, integrate or accept something.

Every fix above is an old practice applied harder. Small batches. Tests the author cannot edit. A rollback path. Review that actually happens.

AI makes the implementation phase elastic. It does not make the judgment around it elastic.

---

## The Agentic SDLC on One Page

Find the row whose metric moved worst on your chain. Fix that row's gate first.

| Phase | What agents changed | Where the gain leaks | Gate to redesign | Metric to watch | Go deeper |
|-------|---------------------|----------------------|------------------|-----------------|-----------|
| **Measure the chain** | Commits up 240% cumulative | Only 30% reaches releases | None yet: chart before you change anything | Each rung divided by the rung above it, monthly | NBER production chain |
| **Spec** | Generation is cheap, so intent is the scarce input | Abandoned branches; commits that never ship | Spec ceremony scaled to size and blast radius, agreed as a team | Share of agent branches that never merge | [Done-criteria predicates](/blog/agent-done-criteria-predicates/) |
| **Plan** | Benchmark horizons in hours | Grader-passing work that is not merge-ready | Capacity in measured merge-ready task length | Share of agent PRs merged without rework | [Task sizing](/blog/how-to-size-tasks-for-ai-coding-agents/) |
| **Review** | Merged PRs and PR size way up | Review time, unreviewed merges | WIP cap per reviewer; required reviews | Median review time, `review:none` share | [Review capacity](/blog/review-capacity-agent-throughput/) |
| **Release** | Change volume up | Instability, incidents per PR | Rollback path, batch cap, protected tests, SAST | Incidents per merged PR, rework rate | DORA AI Capabilities Model |
| **Maintain** | A velocity spike that fades in months | Warnings and complexity that persist | Complexity budget per module in CI | Per-module warning and cognitive complexity delta | [Comprehension debt](/blog/comprehension-debt-on-call-ownership/) |
| **Constants** | Nothing | Teams that drop the basics | Small batches, robust tests, human risk acceptance | Stability alongside throughput | DORA 2024 and 2025 |

---
## References

### Research and Data

1. [NBER: Writing Code vs. Shipping Code](https://www.nber.org/papers/w35275) — Across 500,000+ GitHub developers, autonomous agents raised commits 240% cumulatively but projects only 80% and releases 30%. Demirer, Musolff and Yang, NBER Working Paper 35275 (not peer-reviewed); Table 6 supplies the single-tool Claude Code row and the conclusion names review, integration and distribution as the shifting constraint.
2. [Faros AI: The AI Productivity Paradox](https://www.faros.ai/blog/ai-software-engineering) — High-adoption teams merge 98% more PRs while review time rises 91% and PR size 154%, with no significant company-level improvement. Faros Research team telemetry, correlational.
3. [Faros AI: The AI Acceleration Whiplash](https://www.faros.ai/blog/ai-acceleration-whiplash-takeaways) — Median time in review up 441.5%, PRs merged with no review up 31.3%, incidents-to-PR ratio up 242.7%. Faros Research 2026 follow-up, vendor telemetry.
4. [DX: State of AI Impact in Engineering, Q3](https://getdx.com/report/state-of-ai-impact-in-engineering-q3-report/) — Organizations with high AI code generation wait 105% longer for a first review. Independent second vendor confirming the review queue.
5. [METR: Many SWE-bench-Passing PRs Would Not Be Merged](https://metr.org/notes/2026-03-10-many-swe-bench-passing-prs-would-not-be-merged-into-main/) — Roughly half of grader-passing agent PRs would not be merged by maintainers; Sonnet 4.5's horizon is about 50 minutes by grader versus 8 by maintainers. Whitfill, Wu, Becker and Rush; one-shot runs, three repos, appendix extrapolation.
6. [METR: Algorithmic vs. Holistic Evaluation](https://metr.org/blog/2025-08-12-research-update-towards-reconciling-slowdown-with-time-horizons/) — Claude 3.7 Sonnet passed maintainer tests 38% of the time, yet none of the reviewed PRs were mergeable as-is. David Rein; small sample, early-2025 model.
7. [METR: Time Horizon 1.1](https://metr.org/blog/2026-01-29-time-horizon-1-1/) — Claude Opus 4.5 reaches a 320-minute 50% time horizon, and the doubling time since 2024 is 89 days. The benchmark number planning conversations cite.
8. [Becker et al.: Early-2025 AI and Developer Productivity](https://arxiv.org/abs/2507.09089) — Developers forecast a 24% speedup, believed they got 20%, and were measured 19% slower. METR randomized trial, early-2025 tools on familiar large repositories.
9. [Anthropic: How AI is transforming work at Anthropic](https://www.anthropic.com/research/how-ai-is-transforming-work-at-anthropic) — Design and planning rose from 1.0% to 9.9% of Claude Code transcripts while showing the least productivity gains; one engineer reports a 70%+ shift to reviewing. Relative transcript shares, first-party data.
10. [Easy Agile: The State of Agentic Engineering 2026](https://www.easyagile.com/blog/state-of-agentic-engineering-2026) — A quarter of 52 surveyed teams say story points matter less or were dropped. Vendor survey, weak signal.
11. [Agarwal et al.: SDD as Prescribed and as Practiced](https://arxiv.org/abs/2608.25202) — Practitioners skip spec-driven development for small tasks, bugs and one-off scripts, and set their own thresholds. Interviews plus a 470,795-file spec corpus; recommends a team-level rule.
12. [DORA: Announcing the 2025 DORA Report](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report) — AI adoption now tracks with higher throughput but lower stability, and amplifies what a team already is. Harvey and DeBellis; survey of nearly 5,000 professionals, correlational.
13. [DORA: 2025 AI Capabilities Model](https://services.google.com/fh/files/misc/2025_dora_ai_capabilities_model.pdf) — Strong version control is the essential safety net for AI-generated code, and frequent rollbacks amplify AI's benefit. Also names small batches as a critical countermeasure.
14. [DORA: Highlights from the 10th DORA report](https://cloud.google.com/blog/products/devops-sre/announcing-the-2024-dora-report) — As AI adoption rose, delivery throughput fell an estimated 1.5% and stability 7.2%, absent small batches and robust testing. Harvey and DeBellis, 2024 baseline.
15. [Veracode: AI-Generated Code: A Double-Edged Sword](https://www.veracode.com/blog/ai-generated-code-security-risks/) — Across 80 coding tasks, only 55% of AI-generated code was secure. Benchmark on context-free functions; the vendor sells the scanner.
16. [He et al.: Speed at the Cost of Quality](https://arxiv.org/abs/2511.04427) — Cursor's velocity gain lasts two months while warnings rise 30.3% and complexity 41.6% and persist, and that complexity later slows velocity. MSR '26; open-source scope, estimator-dependent quality effects.
17. [Agarwal, He & Vasilescu: AI IDEs or Autonomous Agents?](https://arxiv.org/abs/2601.13597) — Autonomous agent adoption raises warnings about 18% and cognitive complexity about 39%, even where velocity gains are weak. MSR '26 difference-in-differences on open-source repos.
18. [Sirqueira & Faciroli: The Specification Paradox](https://arxiv.org/abs/2608.16618) — The more capable AI becomes at generating code, the more quality depends on human-produced specifications. Position paper; no original data.
19. [Wang & Liu: Software Engineering in the Agent Era](https://arxiv.org/abs/2609.04630) — Execution becomes elastic while framing, verification, integration and risk acceptance stay human-bounded. Theory paper; the authors label it hypotheses, not laws.

### Practitioner Guidance

20. [Addy Osmani: The New Software Lifecycle](https://addyosmani.com/blog/new-sdlc-vibe-coding/) — Requirements, architecture and verification stay slow because they are judgment work. The commodity phase map, asserted rather than measured.
21. [GitHub: Spec-driven development with AI](https://blog.github.com/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/) — Spec Kit's four phases, each validated before the next begins. Den Delimarsky; the full-ceremony prescribed model, no outcome data.
22. [Kiro: Requirements-First Feature Specs](https://kiro.dev/docs/specs/feature-specs/requirements-first/) — Kiro generates the design only after the human confirms the requirements. First-party docs for the gated default workflow.
23. [Kiro: Specs](https://kiro.dev/docs/specs/) — Quick Spec generates all three artifacts without approval gates for well-understood features. The vendor's own concession that ceremony should scale.
24. [Böckeler: Understanding Spec-Driven-Development](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html) — Kiro turned a small bug into 4 user stories and 16 acceptance criteria; spec-kit was overkill for a 3-5 point story. Birgitta Böckeler, hands-on trials from September 2025.
25. [agent-engineering-toolkit: sdlc-leak-audit](https://github.com/johnayoung/agent-engineering-toolkit) — A gh and jq script that charts a repo's monthly chain from commits to releases and names the rung whose ratio dropped most. Adds unreviewed-merge share, time to first human review, PR size and reverts; incidents are passed in from your paging tool.

### Author's Judgment (not directly sourced)

The following claims are my own synthesis. They follow logically from the sourced material above, but no source states them directly:

- **"Plan in measured merge-ready task length"**: Follows from METR's grader-versus-maintainer gap, the holistic-evaluation mergeability finding, Time Horizon 1.1's benchmark horizons, and the RCT's perception gap.
- **"The five release gates"** (rollback path, batch cap, protected tests, instability per merged PR, SAST on agent output): Inferred from DORA's safety-net language on version control, rollback, small batches and automated testing, plus the Faros incidents-to-PR and Veracode security findings.

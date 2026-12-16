// Home page: HTML by default, markdown for "Accept: text/markdown".
// The markdown below is written by hand. Keep it in step with index.html when the copy changes.
import { negotiate } from "./_lib/negotiate.js";

const markdown = String.raw`---
title: Greg Biggers · Coaching Winning Product Strategy and Execution
url: https://gregbiggers.com/
description: Private, frank coaching for founders and product leaders on strategy and execution.
---

# You’re in the hot seat. I’ve been there.

Together we pressure-test the hard decisions before they reach your board and team. Private, frank, and on your side.

[Book a 25-minute call](https://cal.com/continuous-book/25min). No charge. No pitch. You’ll get a few questions to think about first.

> “A great leader who helps other leaders deliver. I would follow Greg into the darkness.” — VC Coach

## Why Greg: I’ve been exactly where you are

I know the pressure: a big deal that needs to close, a runway that keeps getting shorter, and a hundred decisions that all feel urgent. I’ve lived it as an operator. I’ve pushed through friction nobody could explain, created breakthrough user growth, made hard calls about revenue, and seen the results show up in company value.

Today I spend my energy helping founders, product leaders, and teams create explicit strategy and the execution to win.

### Who I work with

- A founder who suspects the plan is wrong and can’t say so to the board.
- A new VP of Product who isn’t being taken seriously.
- A CEO deciding what to cut before the quarter ends.

### Track record

- **27 years of growth:** product success, revenue growth and company value.
- **Three-time founder:** Experts Exchange, Genomera and Akimbo.
- **Hands-on with AI:** CPO at BlueLightAI. AI and ML at Airship and AdRoll.

## Flagship: Strategy & Execution Intensives

Get the strategy right, then ship it. For leaders whose company has some traction and funding but needs a real strategy, not just more effort.

1. **Strategy Intensive** (about a quarter): where you win, for whom, and why they choose you, written down.
2. **Execution Intensive** (one to two quarters): every function aligned to deliver, with a cadence and metrics that keep everyone honest.
3. **Continuous Coaching** (ongoing): keeps the execution relentless and the strategy current as markets move.

**Honest expectations:** a full reset takes six months at minimum. Twelve is the sweet spot. You’ll see results well before that.

[Book a 25-minute call about the Strategy and Execution Intensives](https://cal.com/continuous-book/25-min-discovery-call-intensives)

> “A joy to work with. Greg helped the team really prioritize market needs and securing new sales. Highly respected by my entire team.” — Chief Revenue Officer

## More ways to work together: Continuous Coaching & Advisory

### Product Leadership: Taste Is Not Enough

For product leaders whose team ships but isn’t moving the numbers.

> “Greg helps us collaborate with executive stakeholders better than anyone I’ve seen.” — Chief Product Officer

What we work on:

- Sharpening the fundamentals: Judgment, Clarity, and Speed
- New ways of collaborating with Design and Engineering
- Outputs to outcomes: changing how the organization measures success
- Execution: empowering and activating the teams

[Book a 25-minute call about Product Leadership](https://cal.com/continuous-book/25-min-discovery-call-product-coaching)

### Career Jumpstart: Ready for the Next Chair

For senior PMs, EMs, and directors who can see the next role but not yet how to earn it.

> “Greg is the best coach I’ve ever seen. Totally upgraded my personal firmware. You want him on your side.” — VP Product

What we work on:

- Leading through other leaders, not around them
- Owning product strategy, not just the roadmap
- Partnering with the CEO, the board, and peers in sales, marketing, and engineering
- Your first 90 days in the new role

[Book a 25-minute call about Career Jumpstart](https://cal.com/continuous-book/25-min-discovery-call-career-jumpstart)

### Incorruptible Corp: Build a Company That Stays True

You’re building something you believe in. You want to be sure no investor, successor, or exit can hollow it out.

> “It’s not enough to be a great person with good intentions—you need to consciously build incorruptible governance.” — Kim Scott, author of *Radical Candor*

What we work on, inspired by *Incorruptible*, the book by my friend Eric Ries. For most companies, it includes:

- Mission-Lock: the purpose of the endeavor, and codifying the mission
- Organization Constellation: the multiple, interlocking legal entities necessary to encode mission-lock
- Spiritual Holding Company: the heart of the constellation
- Mission Guardians and Governance Fortress: the torchbearers, and how the purpose is enforced

[Book a 25-minute call about Incorruptible Corporations](https://cal.com/continuous-book/25-min-discovery-call-incorruptible)

## How we start: let’s grow your product, your business, and yourself

No pitch deck, no pressure. Just an honest conversation about where you are and where you want to go.

1. **Book:** pick any open slot on my calendar.
2. **Prepare:** you’ll get a short page with a few questions to think through.
3. **Talk:** 25 minutes on where you are, where you want to go, and what’s in the way.
4. **Decide:** if there’s a fit, I’ll send you a written proposal with clear options.

[Pick a time](https://cal.com/continuous-book/25min)

## Elsewhere

- [LinkedIn](https://www.linkedin.com/in/gregbiggers/)
- [Twitter / X](https://twitter.com/bigs)
`;

export const onRequest = (context) => negotiate(context, markdown);

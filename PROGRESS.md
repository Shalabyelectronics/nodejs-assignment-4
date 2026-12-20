# Progress — Assignment 4: MySQL

**Course:** Route Academy Node JS BootCamp (C50)
**Deadline:** 21 Dec 2026, 00:59 Riyadh (20 Dec 2026, 21:59 UTC)
**Submit at:** [MySQL assignment on Route](https://routeeg.com/assignments/6b1ebb60801711c255fc4449)
**Time available:** not agreed yet. The ETA assumes about 2 hours a day.
**Estimated finish (ETA):** 19 Dec 2026
**Estimated work:** about 9.5 h of objectives plus about 2.5 h of lessons not yet watched.
**Overall:** 3 / 13 objectives done (23%)
**AI help and disclosure:** course policy unconfirmed.

Hint levels: 0 understand · 1 resources · 2 hint · 3 strong hint · 4 answer revealed

## Objectives & checkpoints

| # | Objective | Done when… | Maps to | Marks | Est. (min) | Actual (min) | Hint level | Status | Date |
|---|---|---|---|---|---:|---:|---|---|---|
| 1 | Musicana ERD | The diagram is exported into this folder and you can justify each entity and each cardinality from a sentence in the brief. | Part 1 | 3 | 60 | not timed | 3 | ✅ | 2026-12-14 |
| 2 | Map the User/Product ERD to a schema | The schema is exported into this folder and you can explain where each attribute went and why. | Part 2 | 2 | 40 | not timed | 2 | ✅ | 2026-12-16 |
| 3 | Database server, project, and connection pool | XAMPP's database is running and your Express app starts and reports a successful connection. | Q1 | | 40 | | | ✅ | 2026-12-20 |
| 4 | Create the database and three tables | Starting from no database, one run creates it with the three tables and their keys, and a second run does not fail. | Q1 | 0.5 | 35 | | | ⬜ | |
| 5 | Supplier endpoints | All four work in Postman, including a missing ID. | Q3 | 2 | 50 | | | ⬜ | |
| 6 | Product endpoints | All five work in Postman, including a missing ID and a supplier that does not exist. | Q2 | 2.5 | 50 | | | ⬜ | |
| 7 | Sales endpoints | Record a sale, list all sales, and list the sales of one product. | Q4 | 1.5 | 35 | | | ⬜ | |
| 8 | Seed data, update Bread, delete Eggs | The rows in the database match the brief after each request. | Q6–Q8 | 2.5 | 45 | | | ⬜ | |
| 9 | Schema changes | Each of the four changes shows up in the table structure. | Q5 | 2 | 40 | | | ⬜ | |
| 10 | Five reports | Each report returns the rows you predicted from the seed data. | Q9–Q13 | 2.5 | 60 | | | ⬜ | |
| 11 | User and permissions | `SHOW GRANTS` proves each of the three steps, and no real password is in Git. | Q14–Q16 | 1.5 | 35 | | | ⬜ | |
| 12 | Bonus: LeetCode | Accepted submission, the same code in `bonus.txt`, and you can explain it. | Bonus | +2 | 30 | | | ⬜ | |
| 13 | README and pre-submission review | Runs from a clean clone, every question checked against QUESTIONS.md. | All | Required | 40 | | | ⬜ | |

Core marks: **20** (ERD 3, mapping 2, API 15). Bonus: **2**. Watch first for each objective in [RESOURCES.md](RESOURCES.md).

Status: ⬜ not started · 🟡 in progress · ✅ done (shown + explained back)

## What I learned (one line per checkpoint)

- Obj 1: cardinality is "at most how many"; participation is "must it be connected at all".
- Obj 2: a composite attribute is stored as its parts; a multi-valued attribute becomes its own table; the FK of a 1:n relationship goes on the n side (otherwise the "1" row would repeat for each "n"); map the ERD as drawn, so a single line means partial participation and a nullable FK.

## Hint log

| Date | Obj # | Rung | What was given (resource / hint topic) |
|---|---|---|---|
| 2026-12-14 | 1 | 2 | Reviewed first entity list; guiding question on the producer cardinality |
| 2026-12-14 | 1 | 3 | Simpler notation example and a counting table for cardinality; cardinality vs. participation table |
| 2026-12-16 | 2 | 2 | Review pointers on PK/FK marking and the nullable FK; follow-up question on where the FK goes |

## Revisit queue (solved with rung 4 or shaky)

- Cardinality vs. participation (shaky in Obj 1, and again in Obj 2: wanted NOT NULL from business sense, not from the ERD): quiz again before Obj 4.

## Notes / blockers

- 2026-12-20: Objective 3 done (pool in `src/db.js`, startup `SELECT 1`). Uses CommonJS. **Next:** Objective 4. One single action per message.
- 2026-12-19: Study block started 11:29 (+03:00), Objective 3.
- 2026-12-16: Objective 2 done (`part2-user-product-schema.png`). **Next:** Objective 3 (database server, project, connection pool). Learner asked for strictly one step at a time.
- 2026-12-14: Stopped after Objective 1. **Next:** Objective 2 (schema mapping). The GitHub repo is created and pushed.
- 2026-12-13: XAMPP is installed with MariaDB 10.4, not Oracle MySQL. It was not running when checked. The course uses the same kind of setup.
- 2026-12-13: The brief does not ask for a Postman collection. Postman is used here to test.

## Pre-submission review

- [ ] Every requirement in QUESTIONS.md met
- [ ] Runs from a clean clone using README instructions
- [ ] No secrets or debug leftovers
- [ ] README accurate
- [ ] Last commit pushed
- [ ] Submission format matches the brief (including `bonus.txt`)

## Estimated grade (an estimate; the mentor's grade is the real one)

| Item | Marks | Given | Why (pointer, not a fix) |
|---|---|---|---|
| | | | |

## Submitted

- [ ] Pushed to GitHub
- [ ] Submitted on Route — date:

## Retrospective (fill at the end)

- What was hard:
- Topics to revise:
- Total time vs. ETA:

# Resources

Watch the course's own lesson first (Apex Academy, opens at the minute), then read the docs.
Doc links checked on 2026-12-13. The docs are MariaDB's because XAMPP runs MariaDB.
A lesson shows where the idea is taught, never the answer.
Lessons marked † were picked from the title and search match and not checked in the transcript.

## Objective 1 — Musicana ERD

**Watch first**
- [09_Attributes_Type](http://apex:8100/#/lesson/af8d7db99d5df4ae?t=540) at **9:00** † — composite and multivalued attributes. Watched; rewatch if stuck.
- [11_What_Is_Relation](http://apex:8100/#/lesson/124496f5d1cabeb0?t=144) at **2:24** † — relationships between entities. Watched; rewatch if stuck.

**Read**
- [diagrams.net](https://app.diagrams.net/) — a free drawing tool with ER shapes.

## Objective 2 — Mapping

**Watch first**
- [04_Recap](http://apex:8100/#/lesson/3dcf3831a82656fb?t=70) at **1:10** † — a short recap of the mapping rules. Watched.
- [03_Multi_Value](http://apex:8100/#/lesson/8266c83714046a9f?t=741) at **12:21** † — when an attribute needs its own table. Watched.

## Objective 3 — Server, project, connection pool

**Watch first**
- [09_Start_DB_Engine](http://apex:8100/#/lesson/4351390a6d69c5b6?t=294) at **4:54** — starting Apache and MySQL in XAMPP and opening phpMyAdmin. Not watched yet.
- [07_Refactor_Connection_Code](http://apex:8100/#/lesson/2efbb279d79c80c2?t=167) at **2:47** — a connection pool and why it is preferred. Not watched yet.

**Read**
- [mysql2 documentation](https://sidorares.github.io/node-mysql2/docs) — installation and first query.
- [mysql2: create a pool](https://sidorares.github.io/node-mysql2/docs/examples/connections/create-pool) — the pool options.

## Objective 4 — Database and tables

**Watch first**
- [11_Create_Table](http://apex:8100/#/lesson/8e0b854128af6b01) † — creating a table. Not watched yet.

**Read**
- [CREATE DATABASE](https://mariadb.com/docs/server/reference/sql-statements/data-definition/create/create-database) — the `IF NOT EXISTS` part.
- [CREATE TABLE](https://mariadb.com/docs/server/reference/sql-statements/data-definition/create/create-table) — column types and keys.
- [Foreign keys](https://mariadb.com/docs/server/ha-and-performance/optimization-and-tuning/optimization-and-indexes/foreign-keys) — what the references mean and what happens on delete.

## Objective 5 — Supplier endpoints

**Watch first**
- [14_Signup](http://apex:8100/#/lesson/8ee8df6f9851dbfb?t=639) at **10:39** † — inserting from an Express route. Not watched yet.
- [09_Placeholder](http://apex:8100/#/lesson/e4e689f75e44e637) † — passing user values into a query safely. Not watched yet.

**Read**
- [mysql2: prepared statements](https://sidorares.github.io/node-mysql2/docs/documentation/prepared-statements)
- [Express routing](https://expressjs.com/en/guide/routing/)

## Objective 6 — Product endpoints

**Watch first**
- [08_SQL_Injection](http://apex:8100/#/lesson/f4935ed94eb6e47c?t=94) at **1:34** † — `query` vs `execute`. Not watched yet.
- [19_Delete_And_Update_And_Session_Summary](http://apex:8100/#/lesson/ab4afcd0ac8fc399) † — update and delete from the API. Not watched yet.

**Read**
- [Express error handling](https://expressjs.com/en/guide/error-handling/) — errors from async routes.

## Objective 7 — Sales endpoints

**Watch first**
- No new lesson. Reuse the lessons from objectives 5 and 6.

**Read**
- [SELECT](https://mariadb.com/docs/server/reference/sql-statements/data-manipulation/selecting-data/select) — filtering with `WHERE`.

## Objective 8 — Seed data, update, delete

**Watch first**
- [14_Insert](http://apex:8100/#/lesson/dc2e6a374276127f?t=35) at **0:35** † — `INSERT`. Not watched yet.

**Read**
- [INSERT](https://mariadb.com/docs/server/reference/sql-statements/data-manipulation/inserting-loading-data/insert) — inserting several rows.

## Objective 9 — Schema changes

**Watch first**
- [12_Alter](http://apex:8100/#/lesson/40ebeb375641acf2?t=74) at **1:14** — adding, dropping and changing a column. Not watched yet.

**Read**
- [ALTER TABLE](https://mariadb.com/docs/server/reference/sql-statements/data-definition/alter/alter-table)

## Objective 10 — Reports

**Watch first**
- [18_Select](http://apex:8100/#/lesson/58ad2f1e53d604a7?t=26) at **0:26** † — `SELECT` with conditions. Not watched yet.
- Searches found no recorded lesson on JOIN or aggregate functions. Use the docs.

**Read**
- [JOIN syntax](https://mariadb.com/docs/server/reference/sql-statements/data-manipulation/selecting-data/joins/join-syntax)
- [Aggregate functions](https://mariadb.com/docs/server/reference/sql-functions/aggregate-functions) and [GROUP BY](https://mariadb.com/docs/server/reference/sql-statements/data-manipulation/selecting-data/group-by)
- [LIKE](https://mariadb.com/docs/server/reference/sql-functions/string-functions/like)
- [LIMIT](https://mariadb.com/docs/server/reference/sql-statements/data-manipulation/selecting-data/limit)

## Objective 11 — User and permissions

**Watch first**
- [12_Alter](http://apex:8100/#/lesson/40ebeb375641acf2?t=395) at **6:35** — a short introduction to `GRANT` and `REVOKE`, the idea only.

**Read**
- [CREATE USER](https://mariadb.com/docs/server/reference/sql-statements/account-management-sql-statements/create-user)
- [GRANT](https://mariadb.com/docs/server/reference/sql-statements/account-management-sql-statements/grant) — the difference between database-level and table-level privileges.
- [REVOKE](https://mariadb.com/docs/server/reference/sql-statements/account-management-sql-statements/revoke)

## Objective 12 — Bonus

**Watch first**
- No recorded lesson found.

**Read**
- [The LeetCode problem](https://leetcode.com/problems/customer-who-visited-but-did-not-make-any-transactions/) — link not checked (the site blocks automated checks). The brief also links it.
- [JOIN syntax](https://mariadb.com/docs/server/reference/sql-statements/data-manipulation/selecting-data/joins/join-syntax)

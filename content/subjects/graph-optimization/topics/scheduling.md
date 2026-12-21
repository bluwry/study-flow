---
id: scheduling
title: Scheduling a project (MPM, critical path)
lang: en
minutes: 30
tags: [graphs, scheduling, critical-path, longest-path]
prereqs: [graph-traversal]
---

## Learn

**Not on the January 2027 exam.** The list announced in class on 19 December leaves out scheduling. The course plan names it in Part II, chapter 3, but those slides were not among the course files used for this app. This lesson uses the standard potentials method (MPM), so check the notation with your class notes.

A project is a set of **tasks**. Each task has a duration, and some tasks can only start when others are finished. Scheduling answers three questions. When can the project end at the earliest? When must each task start? Which tasks may slip without delaying the end?

The answer is a longest path in a graph without circuit. This lesson builds that graph, computes the earliest and latest dates, the margins, and the critical path.

### Tasks, durations and prerequisites

The data is a table. Each row gives a task, its duration, and the tasks that must be finished before it starts, its **prerequisites**.

| Task | Duration (days) | Prerequisites |
| --- | --- | --- |
| A | 4 | none |
| B | 3 | none |
| C | 2 | A |
| D | 5 | A, B |
| E | 3 | C |
| F | 2 | D |
| G | 4 | E, F |

Tasks with no prerequisite can start on day 0. Here A and B start together. D must wait for both A and B.

### The graph of the potentials method (MPM)

In the **MPM graph**, each task is a vertex. An arc $X \to Y$ means "X must be finished before Y starts", and it carries the duration of $X$. Two extra vertices close the graph: a start $\alpha$ before the tasks without prerequisite, and an end $\omega$ after the tasks that no one waits for.

The graph has **no circuit**: a circuit would mean a task waits for itself. So a topological order exists, the one from the traversal lesson, and the dates are computed in that order.

```graph
al as "α" at 0 1
A at 1 0.3
B at 1 1.7
C at 2 0
D at 2 1.4
E at 3 0
F at 3 1.4
G at 4 0.7
om as "ω" at 5 0.7
al -> A 0
al -> B 0
A -> C 4
A -> D 4
B -> D 3
C -> E 2
D -> F 5
E -> G 3
F -> G 2
G -> om 4
step: The MPM graph. Each arc carries the duration of the task it leaves.
step: **Earliest dates, forward.** $t(\alpha) = 0$, so $t(A) = t(B) = 0$. Then $t(C) = 0 + 4 = 4$ and $t(D) = \max(0 + 4, 0 + 3) = 4$.
note al 0
note A 0
note B 0
note C 4
note D 4
focus C D
step: $t(E) = 4 + 2 = 6$, $t(F) = 4 + 5 = 9$, $t(G) = \max(6 + 3, 9 + 2) = 11$. The end: $t(\omega) = 11 + 4 = 15$ days.
plain C D
note E 6
note F 9
note G 11
note om 15
focus G om
step: **Latest dates, backward.** $T(\omega) = 15$. $T(G) = 15 - 4 = 11$, $T(F) = 11 - 2 = 9$, $T(E) = 11 - 3 = 8$, $T(D) = 9 - 5 = 4$, $T(C) = 8 - 2 = 6$.
plain G om
note G 11/11
note F 9/9
note E 6/8
note D 4/4
note C 4/6
step: $T(A) = \min(6 - 4, 4 - 4) = 0$ and $T(B) = 4 - 3 = 1$. Each note reads earliest/latest.
note A 0/0
note B 0/1
note al 0/0
note om 15/15
step: **Critical path**: the tasks with earliest = latest. $\alpha, A, D, F, G, \omega$, of length $4 + 5 + 2 + 4 = 15$.
good al A D F G om al-A A-D D-F F-G G-om
seen B C E
```
<p class="caption">Green: the critical path. Grey: tasks with a margin (B, C, E). Each note reads earliest/latest start.</p>

### Earliest dates: a longest path

The **earliest start** $t(X)$ is the first day $X$ can start. Every prerequisite must be done, so take the latest of them:

$$
t(X) = \max_{Y \to X} \big(t(Y) + d(Y)\big), \qquad t(\alpha) = 0
$$

Here $d(Y)$ is the duration of $Y$. Go through the vertices in topological order, so each $t(Y)$ is known before you need it. $t(\omega)$ is the shortest possible length of the whole project.

Why a max and not a min? A task waits for its **slowest** prerequisite. So $t(X)$ is the length of the **longest** path from $\alpha$ to $X$, the opposite of Dijkstra.

<details><summary>Check yourself: D needs A (4 days) and B (3 days), both started on day 0. When can D start?</summary>

On day 4. B is done on day 3, but A only on day 4, and D needs both: $\max(0 + 4, 0 + 3) = 4$.

</details>

### Latest dates: going backward

The **latest start** $T(X)$ is the last day $X$ can start without delaying the end. Fix $T(\omega) = t(\omega)$, then go through the vertices in reverse order:

$$
T(X) = \min_{X \to Y} T(Y) - d(X)
$$

$X$ must be finished before each successor starts, so the tightest successor decides. Here $T(A) = \min(T(C), T(D)) - 4 = \min(6, 4) - 4 = 0$.

### Margins

The **total margin** of a task is $T(X) - t(X)$: how many days it can slip without moving the end of the project. Here B has 1 day, C and E have 2 days.

The **free margin** is the delay that disturbs **no other task**: $\min_{X \to Y} t(Y) - t(X) - d(X)$. C has a total margin of 2 but a free margin of 0. A one-day delay on C pushes E later, though the project still ends on day 15.

| Task | $d$ | $t$ (earliest) | $T$ (latest) | Total margin | Free margin |
| --- | --- | --- | --- | --- | --- |
| A | 4 | 0 | 0 | 0 | 0 |
| B | 3 | 0 | 1 | 1 | 1 |
| C | 2 | 4 | 6 | 2 | 0 |
| D | 5 | 4 | 4 | 0 | 0 |
| E | 3 | 6 | 8 | 2 | 2 |
| F | 2 | 9 | 9 | 0 | 0 |
| G | 4 | 11 | 11 | 0 | 0 |

<details><summary>Check yourself: C takes 5 days instead of 2. When does the project end?</summary>

On day 16. C slips by 3 days but has only 2 days of total margin, so the end moves by $3 - 2 = 1$ day.

</details>

### Critical tasks and critical path

A task with total margin 0 is **critical**: any delay on it delays the whole project. The critical tasks form at least one path from $\alpha$ to $\omega$, the **critical path**. Its length is $t(\omega)$.

Here the critical path is A, D, F, G, with $4 + 5 + 2 + 4 = 15$ days. There can be several critical paths. Shortening the project means shortening a critical task: speeding up B, C or E changes nothing.

### The other drawing: PERT

The PERT method draws the same project the other way round. Each task is an **arc**, and the vertices are events such as "A and B are finished". It sometimes needs dummy arcs of duration 0 to express prerequisites.

The dates, margins and critical path come out the same. MPM is easier to draw by hand, which is why this lesson uses it.

### Worked example: a room to renovate

**Task.** P buy paint (1 day), Q remove the furniture (2), R sand the walls (3, after Q), T lay the floor (2, after Q), S paint (4, after P and R), U put the furniture back (1, after S and T). Draw the MPM graph, give the earliest and latest dates, the margins and the critical path.

**Step 1: the graph.** Start $\alpha \to P$ and $\alpha \to Q$, both with 0. Then $Q \to R$ (2), $Q \to T$ (2), $P \to S$ (1), $R \to S$ (3), $S \to U$ (4), $T \to U$ (2), $U \to \omega$ (1).

```graph
al as "α" at 0 0.8
P at 1 0
Q at 1 1.6
R at 2 0.8
T at 2 2.2
S at 3 0
U at 4 1
om as "ω" at 5 1
al -> P 0
al -> Q 0
Q -> R 2
Q -> T 2
P -> S 1
R -> S 3
S -> U 4
T -> U 2
U -> om 1
note al 0/0
note P 0/4
note Q 0/0
note R 2/2
note T 2/7
note S 5/5
note U 9/9
note om 10/10
good al Q R S U om al-Q Q-R R-S S-U U-om
seen P T
```
<p class="caption">Each note reads earliest/latest start. The critical path Q, R, S, U is in green; P and T, in grey, have a margin.</p>

**Step 2: earliest dates**, in the order P, Q, R, T, S, U. $t(P) = t(Q) = 0$. $t(R) = t(T) = 0 + 2 = 2$. $t(S) = \max(0 + 1, 2 + 3) = 5$. $t(U) = \max(5 + 4, 2 + 2) = 9$. $t(\omega) = 9 + 1 = 10$ days.

**Step 3: latest dates**, in reverse order. $T(U) = 10 - 1 = 9$. $T(S) = 9 - 4 = 5$. $T(T) = 9 - 2 = 7$. $T(R) = 5 - 3 = 2$. $T(P) = 5 - 1 = 4$. $T(Q) = \min(2, 7) - 2 = 0$.

**Step 4: margins.** Total margins: P 4, T 5, all the others 0. Free margins: P $5 - 0 - 1 = 4$, T $9 - 2 - 2 = 5$.

**Step 5: answer.** The project lasts 10 days. The critical path is Q, R, S, U, with $2 + 3 + 4 + 1 = 10$.

**Check the result.** The critical path has the same length as $t(\omega)$, and every critical task has $t = T$. The other route, Q, T, U, takes only $2 + 2 + 1 = 5$ days, which leaves T its 5 days.

### Common mistakes

- **Taking the min for the earliest date.** A task waits for its slowest prerequisite: forward you take the **max**, backward the **min**.
- **Putting the duration of the arrival task on an arc.** In MPM, the arc $X \to Y$ carries $d(X)$, the task that must finish.
- **Forgetting $\alpha$ or $\omega$.** Without them, several tasks start or end with nothing to tie them together.
- **Calling every long task critical.** Critical means total margin 0. A long task off the critical path can still have a margin.
- **Mixing up total and free margin.** Total margin protects the end of the project. Free margin protects the next tasks too.

### In one sentence

A forward max gives the earliest dates, a backward min the latest ones, and the tasks with no margin form the critical path.

## Learn (beginner)

### What you will be able to do

- Draw the MPM graph of a project from its table of tasks.
- Compute the earliest start of every task and the shortest length of the project.
- Compute the latest start of every task.
- Give the total and free margins, and the critical path.

### Step 1: a project is a list of tasks with an order

Think of cooking a meal. You cannot fry the onions before you cut them, but you can boil water while you cut. A **task** is one job with a **duration**. A **prerequisite** of a task is a task that must be finished before it starts.

Example: Q "remove the furniture" takes 2 days. R "sand the walls" takes 3 days and needs Q. So R cannot start before day 2.

<details><summary>Try it: P (1 day) has no prerequisite, and S (4 days) needs P. When can S start at the earliest?</summary>

On day 1. P starts on day 0 and lasts 1 day, so it is finished at the start of day 1.

</details>

### Step 2: draw the graph

Draw one circle per task. For each prerequisite, draw an arrow from the prerequisite to the task, and write the duration of the **first** task on it.

Then add a start circle $\alpha$, with an arrow of 0 to each task that has no prerequisite. Add an end circle $\omega$, with an arrow from each task that nobody waits for, carrying its duration.

So the arrow $Q \to R$ carries 2, the duration of Q. It means "R can start 2 days after Q starts".

<details><summary>Try it: S needs P (1 day) and R (3 days). Which arrows go into S, and what do they carry?</summary>

$P \to S$ with 1, and $R \to S$ with 3. Each arrow carries the duration of the task it comes from.

</details>

### Step 3: earliest dates, going forward

The **earliest start** $t$ of a task is the first day it can begin. Start with $t(\alpha) = 0$. For each task, look at every arrow that comes in, add the date at its tail and the number on it, and keep the **largest**.

Why the largest? The task waits for all its prerequisites, so the last one to finish decides. With $t(P) = 0$ and $t(R) = 2$: $t(S) = \max(0 + 1, 2 + 3) = 5$.

<details><summary>Try it: U needs S (t = 5, 4 days) and T (t = 2, 2 days). Give t(U).</summary>

$\max(5 + 4, 2 + 2) = \max(9, 4) = 9$. U waits for S, the slower of the two.

</details>

### Step 4: the end of the project

The last arrows go into $\omega$. $t(\omega)$ is the earliest day the whole project can be finished. Here U starts on day 9 and lasts 1 day, so $t(\omega) = 10$.

### Step 5: latest dates, going backward

The **latest start** $T$ of a task is the last day it can begin without making the project late. Set $T(\omega) = t(\omega)$. Then walk back. For each task, look at the arrows that leave it, take the **smallest** $T$ at their heads, and subtract the duration of the task.

With $T(R) = 2$ and $T(T) = 7$, Q gets $T(Q) = \min(T(R), T(T)) - 2 = \min(2, 7) - 2 = 0$.

<details><summary>Try it: P (1 day) has only one successor, S, with T(S) = 5. Give T(P).</summary>

$T(P) = 5 - 1 = 4$. P can start as late as day 4 and still be done when S must start.

</details>

### Step 6: margins and critical path

The **total margin** of a task is $T - t$, the days it can slip without delaying the end. P has $4 - 0 = 4$. A task with total margin 0 is **critical**. The critical tasks, from $\alpha$ to $\omega$, form the **critical path**. Here Q, R, S, U.

The **free margin** is the slip that bothers nobody, not even the next task: the smallest $t$ among its successors, minus $t$ of the task, minus its duration. For T: $t(U) - t(T) - 2 = 9 - 2 - 2 = 5$.

<details><summary>Try it: why is a task with total margin 0 called critical?</summary>

It has no slack at all. One day of delay on it moves its successors, and in the end the date of $\omega$, by one day.

</details>

### Exam recipe: schedule a project

1. Draw the MPM graph: one vertex per task, $\alpha$ and $\omega$, arcs from prerequisite to task carrying the duration of the prerequisite.
2. Number the tasks in an order where each comes after its prerequisites.
3. Forward: $t(\alpha) = 0$, then $t(X) = \max(t(Y) + d(Y))$ over the arcs into $X$. Read $t(\omega)$.
4. Backward: $T(\omega) = t(\omega)$, then $T(X) = \min T(Y) - d(X)$ over the arcs out of $X$.
5. Table: $t$, $T$, total margin $T - t$, free margin $\min t(\text{successors}) - t - d$.
6. Critical path: the tasks with total margin 0. Check that its length equals $t(\omega)$.

### Exam-style exercise, solved slowly

**Exercise.** A project has the tasks A (4 days), B (3), C (2, after A), D (5, after A and B), E (3, after C), F (2, after D), G (4, after E and F). Find the length of the project, the margins and the critical path.

**1. Graph.** $\alpha \to A$ and $\alpha \to B$ with 0. $A \to C$ and $A \to D$ with 4. $B \to D$ with 3. $C \to E$ with 2. $D \to F$ with 5. $E \to G$ with 3. $F \to G$ with 2. $G \to \omega$ with 4. It is the graph drawn in the lesson above.

**2. Order.** A, B, C, D, E, F, G. Each task comes after its prerequisites.

**3. Forward.**

- $t(A) = t(B) = 0$, since they hang from $\alpha$ with 0.
- $t(C) = t(A) + 4 = 4$.
- $t(D) = \max(t(A) + 4, t(B) + 3) = \max(4, 3) = 4$.
- $t(E) = t(C) + 2 = 6$ and $t(F) = t(D) + 5 = 9$.
- $t(G) = \max(t(E) + 3, t(F) + 2) = \max(9, 11) = 11$.
- $t(\omega) = 11 + 4 = 15$. The project needs 15 days.

**4. Backward.**

- $T(G) = 15 - 4 = 11$.
- $T(F) = 11 - 2 = 9$ and $T(E) = 11 - 3 = 8$.
- $T(D) = 9 - 5 = 4$ and $T(C) = 8 - 2 = 6$.
- $T(B) = T(D) - 3 = 1$.
- $T(A) = \min(T(C), T(D)) - 4 = \min(6, 4) - 4 = 0$.

**5. Margins.** Total: A 0, B 1, C 2, D 0, E 2, F 0, G 0. Free: B $4 - 0 - 3 = 1$, C $6 - 4 - 2 = 0$, E $11 - 6 - 3 = 2$, and 0 for the critical tasks.

**6. Critical path.** A, D, F, G, with $4 + 5 + 2 + 4 = 15 = t(\omega)$. The check works.

### Remember this

- MPM: tasks are vertices, the arc $X \to Y$ carries the duration of $X$.
- Forward with the max gives the earliest dates. $t(\omega)$ is the length of the project.
- Backward with the min gives the latest dates.
- Total margin $= T - t$. Margin 0 means critical.
- The critical path is a longest path from $\alpha$ to $\omega$.

## Key points

- A project is a set of tasks with durations and prerequisites. Its graph has no circuit.
- In the MPM graph each task is a vertex, and the arc $X \to Y$ carries the duration of $X$. $\alpha$ and $\omega$ mark the start and the end.
- Earliest start: $t(X) = \max(t(Y) + d(Y))$ over the prerequisites, computed in topological order. $t(\omega)$ is the shortest length of the project.
- Latest start: $T(X) = \min T(Y) - d(X)$ over the successors, computed backward from $T(\omega) = t(\omega)$.
- Total margin $T - t$: the slip allowed without delaying the project. Free margin: the slip that delays no other task.
- Critical tasks have total margin 0. They form the critical path, a longest path from $\alpha$ to $\omega$.

## Cards

Q: In the MPM graph, what does the arc $X \to Y$ carry?
A: The duration of $X$: $Y$ can start $d(X)$ after $X$ starts.

Q: How do you compute the earliest start of a task?
A: $t(X) = \max(t(Y) + d(Y))$ over its prerequisites $Y$, starting from $t(\alpha) = 0$, in topological order.

Q: How do you compute the latest start of a task?
A: $T(X) = \min T(Y) - d(X)$ over its successors $Y$, going backward from $T(\omega) = t(\omega)$.

Q: What is the total margin of a task, and when is a task critical?
A: Total margin $= T - t$, the slip allowed without delaying the end. A task is critical when its total margin is 0.

Q: What is the difference between total margin and free margin?
A: The total margin protects the end of the project. The free margin is the slip that delays no other task at all.

Q: Why is the length of a project a longest path, not a shortest one?
A: A task waits for its slowest prerequisite, so each date takes the max. The project lasts as long as its longest chain of tasks.

## Quiz

### A task needs X (earliest start 2, 3 days) and Y (earliest start 4, 2 days). What is its earliest start?
- [ ] 5
- [x] 6
- [ ] 4
> $\max(2 + 3, 4 + 2) = \max(5, 6) = 6$.

### A task has earliest start 4 and latest start 6. What is its total margin?
- [ ] 0, it is critical
- [x] 2
- [ ] 10
> Total margin $= T - t = 6 - 4 = 2$.

### In the MPM graph, the arc $C \to E$ carries:
- [x] The duration of C
- [ ] The duration of E
- [ ] The earliest start of E
> The arc carries the duration of the task that must finish first.

### A task on the critical path is delayed by 2 days. What happens?
- [ ] Nothing, it has a margin
- [x] The project ends 2 days later
- [ ] Only its successors are delayed
> A critical task has margin 0, so its delay moves the end of the project.

## Practice

1. A task has a total margin of 3 days. It is delayed by 5 days. By how much does the project end later?
   <details><summary>Solution</summary>

   By $5 - 3 = 2$ days. The first 3 days of delay use up the margin, the 2 others move the end.

   </details>

2. Exam style. Tasks A (2 days), B (4), C (3, after A), D (1, after A and B), F (3, after B), E (2, after C and D). Find the length of the project and the critical tasks.
   <details><summary>Solution</summary>

   **Forward.** $t(A) = t(B) = 0$. $t(C) = 0 + 2 = 2$. $t(D) = \max(0 + 2, 0 + 4) = 4$. $t(F) = 0 + 4 = 4$. $t(E) = \max(2 + 3, 4 + 1) = 5$. The end: $\max(t(E) + 2, t(F) + 3) = \max(7, 7) = 7$ days.

   **Backward.** $T(E) = 7 - 2 = 5$ and $T(F) = 7 - 3 = 4$. $T(C) = 5 - 3 = 2$ and $T(D) = 5 - 1 = 4$. $T(A) = \min(T(C), T(D)) - 2 = \min(2, 4) - 2 = 0$. $T(B) = \min(T(D), T(F)) - 4 = 0$.

   **Answer.** Every task has $t = T$, so every task is critical. There are three critical paths, all of 7 days: A, C, E ($2 + 3 + 2$), B, D, E ($4 + 1 + 2$) and B, F ($4 + 3$).

   </details>

3. In the lesson's project (A to G, 15 days), C takes 3 days instead of 2. Does the end move? And if C takes 5 days?
   <details><summary>Solution</summary>

   C has a total margin of 2. With 3 days, C slips by 1, which fits in the margin: the project still ends on day 15. E now starts on day 7 instead of 6, because C had no free margin.

   With 5 days, C slips by 3, one more than its margin. The project ends on day 16, and C becomes critical: the new critical path is A, C, E, G, with $4 + 5 + 3 + 4 = 16$.

   </details>

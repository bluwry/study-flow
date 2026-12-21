---
id: test-levels-types
title: Life cycles, test levels and test types
lang: en
minutes: 20
tags: [testing, istqb, levels, agile, tdd, devops]
prereqs: [testing-fundamentals]
---

## Learn

### Life cycle models and testing

A software development life cycle (SDLC) model describes the development activities and how they relate. The model changes how we test: the scope and timing of test activities, the detail of documentation, the techniques, the automation and the tester's role.

- **Sequential models** (waterfall, V-model): each phase starts when the previous one ends. In the waterfall model, tests happen only after development. The **V-model** links each test level to a development phase, so testing starts early (test design during requirements and design).
- **Iterative and incremental models** (spiral, prototyping, Unified Process, agile): the system grows by pieces. Every iteration can have static and dynamic tests at all levels. Frequent delivery needs fast feedback and strong **regression testing**.
- **Agile** (Scrum, Kanban, XP): short sprints of 1 to 4 weeks, light documentation, heavy test automation, and mostly experience-based manual testing such as exploratory testing.

<figure class="fig">
<svg viewBox="0 0 340 284" role="img" aria-label="V-model: each design phase on the left is paired with a test level on the right">
<path class="f-line f-dash" d="M116,26 L224,26"/>
<path class="f-line f-dash" d="M128,84 L212,84"/>
<path class="f-line f-dash" d="M140,142 L200,142"/>
<path class="f-line f-dash" d="M152,200 L188,200"/>
<rect class="f-a" x="4" y="8" width="112" height="36" rx="8"/>
<text class="f-m" x="60" y="31">Requirements</text>
<rect class="f-p" x="224" y="8" width="112" height="36" rx="8"/>
<text class="f-m" x="280" y="31">Acceptance</text>
<path class="f-line" d="M60.0,44.0 L67.7,58.1"/>
<polygon class="f-head" points="72.0,66.0 62.4,59.9 72.0,54.6"/>
<path class="f-line" d="M268.0,66.0 L275.7,51.9"/>
<polygon class="f-head" points="280.0,44.0 280.0,55.4 270.4,50.1"/>
<rect class="f-a" x="16" y="66" width="112" height="36" rx="8"/>
<text class="f-m" x="72" y="89">System design</text>
<rect class="f-p" x="212" y="66" width="112" height="36" rx="8"/>
<text class="f-m" x="268" y="89">System test</text>
<path class="f-line" d="M72.0,102.0 L79.7,116.1"/>
<polygon class="f-head" points="84.0,124.0 74.4,117.9 84.0,112.6"/>
<path class="f-line" d="M256.0,124.0 L263.7,109.9"/>
<polygon class="f-head" points="268.0,102.0 268.0,113.4 258.4,108.1"/>
<rect class="f-a" x="28" y="124" width="112" height="36" rx="8"/>
<text class="f-m" x="84" y="147">Architecture</text>
<rect class="f-p" x="200" y="124" width="112" height="36" rx="8"/>
<text class="f-m" x="256" y="147">Integration</text>
<path class="f-line" d="M84.0,160.0 L91.7,174.1"/>
<polygon class="f-head" points="96.0,182.0 86.4,175.9 96.0,170.6"/>
<path class="f-line" d="M244.0,182.0 L251.7,167.9"/>
<polygon class="f-head" points="256.0,160.0 256.0,171.4 246.4,166.1"/>
<rect class="f-a" x="40" y="182" width="112" height="36" rx="8"/>
<text class="f-m" x="96" y="205">Module design</text>
<rect class="f-p" x="188" y="182" width="112" height="36" rx="8"/>
<text class="f-m" x="244" y="205">Component</text>
<rect class="f-g" x="120" y="240" width="100" height="36" rx="8"/>
<text class="f-m f-b" x="170" y="263">Code</text>
<path class="f-line" d="M96.0,218.0 L132.0,236.0"/>
<polygon class="f-head" points="140.0,240.0 128.6,240.4 133.5,230.6"/>
<path class="f-line" d="M200.0,240.0 L236.0,222.0"/>
<polygon class="f-head" points="244.0,218.0 237.5,227.4 232.6,217.6"/>
</svg>
</figure>
<p class="caption">Read the V across: each design phase on the left has a matching test level on the right. The tests of a level are designed during its phase, long before the code exists.</p>

### Testing as a driver of development

All three approaches define tests **before** the code (the "shift left" idea).

| Approach | Level of the tests | Idea |
| --- | --- | --- |
| **TDD** | Component, written by developers | Red: write a failing test. Green: write code to pass. Refactor. |
| **BDD** | System behaviour | Acceptance criteria in plain language: Given, When, Then (tools: Cucumber, Behave) |
| **ATDD** | Acceptance | Developers, testers and business write acceptance tests from user stories |

```python
def test_total():
    assert total_price([10, 20, 30]) == 60   # written first, fails (red)

def total_price(cart):
    return sum(cart)                          # simplest code that passes (green)
```

**DevOps** joins development and operations with CI (continuous integration: merge often and run automated tests) and CD (continuous delivery or deployment: always keep the code deployable). It gives fast feedback and a good shift left, but the pipeline must be built and maintained, and manual tests from the user's view are still needed.

**Shift left** means testing earlier: review specifications, write tests before code, run static tests before dynamic ones and start non-functional tests at component level. It costs some effort early and saves more later.

A **retrospective** at the end of an iteration asks what worked, what did not and how to improve.

### Test levels

A test level is a group of test activities managed together. Levels differ by test object, objectives, test basis, typical defects, approach and who does it.

1. **Component (unit) testing.** One component in isolation, usually by developers, often with a unit framework or a test harness.
2. **Component integration testing.** Interfaces and interactions between components. The strategy can be bottom-up, top-down or big bang (everything at once, late and risky).
3. **System testing.** The behaviour of the whole system: functional, end-to-end and non-functional tests, often by an independent team in a representative environment.
4. **System integration testing.** Interfaces with other systems, packages and micro-services, including external web services.
5. **Acceptance testing.** Validation that the system is ready for deployment and meets business needs, ideally by the users. Forms:
   - user acceptance;
   - operational acceptance (by operators and administrators);
   - contractual and regulatory acceptance;
   - **alpha** tests (at the developer's site, by people outside the dev team);
   - **beta** tests (at the customers' own sites).

### Test types

A test type groups test activities that target specific characteristics.

- **Functional tests** check what the system does. They apply at all levels.
- **Non-functional tests** check how well it does it, for example performance, usability, security, reliability and compatibility. They can also start at component level.
- **White-box tests** are based on the internal structure, such as code coverage.
- **Change-related tests** follow a change. **Confirmation testing** checks that a fixed defect is really fixed. **Regression testing** checks that a change did not break something that worked.

Black-box tests use specifications only. White-box tests use the structure. Both can be functional or non-functional.

### Maintenance testing

Software that is already in production still changes: modifications, migration to a new platform, retirement. **Maintenance testing** is testing after such changes. It combines confirmation of the change with an impact analysis and regression tests of the parts that could be affected.

## Learn (beginner)

### Levels as building a car

- Checking one bolt or one spark plug alone is **component testing**.
- Checking that the engine and the gearbox work together is **integration testing**.
- Driving the whole car on the track is **system testing**.
- Letting the customer drive it and say "yes, this is what I wanted" is **acceptance testing**.

Each step finds a different kind of problem, so we need all of them.

### Alpha and beta

Alpha is a dress rehearsal in the theatre, with friendly guests. Beta is the real opening night in other people's homes, with real viewers.

### Confirmation versus regression

You fix a leaking tap. You turn it on to check it no longer leaks: that is **confirmation**. You also check that the shower still works: that is **regression**.

### TDD in three words

Red, green, refactor. First write a test and see it fail. Then write the smallest code that passes. Then clean up the code while the test keeps you safe.

### Check yourself

What are the three steps of TDD?

<details><summary>Answer</summary>

Red (write a failing test), green (write code that passes), refactor.

</details>

### In one sentence

We test small pieces first, then bigger ones, then with real users, and each type of test looks at something different.

## Key points

- V-model: each development phase has a matching test level, and test design starts early.
- Agile: short iterations, automation, regression tests and exploratory testing.
- TDD writes unit tests first. BDD uses Given, When, Then. ATDD works from acceptance criteria.
- Levels: component, component integration, system, system integration, acceptance.
- Alpha: at the developer's site. Beta: at the customers' sites.
- Confirmation tests check a fix. Regression tests check nothing else broke.
- Maintenance testing follows changes to a system already in production.

## Cards

Q: What is the V-model?
A: A sequential model where each development phase is linked to a test level, so test activities start early.

Q: What are the three steps of TDD?
A: Red (write a failing test), green (write code that passes), refactor.

Q: What do Given, When, Then describe in BDD?
A: Given: the initial state. When: the action. Then: the expected result.

Q: What is component integration testing about?
A: The interfaces and interactions between components.

Q: Big bang integration?
A: All components are integrated at once, usually late in the project.

Q: Alpha versus beta testing?
A: Alpha takes place at the developer's organisation, by people who are not the dev team. Beta takes place at customers' own sites.

Q: Confirmation versus regression testing?
A: Confirmation checks that a fixed defect is fixed. Regression checks that a change did not break existing behaviour.

Q: What does CI/CD give testing?
A: Automated tests run at each change, so feedback is fast and the code stays deployable.

Q: What is shift left?
A: Doing test activities earlier in the life cycle.

Q: What is maintenance testing?
A: Testing after a change, migration or retirement of a system in production, using impact analysis and regression tests.

## Quiz

### In which model does testing happen only after all development is finished?
- [x] Waterfall
- [ ] V-model
- [ ] Scrum
> The V-model and the iterative models bring testing earlier.

### Which level focuses on interfaces between components?
- [ ] Component testing
- [x] Component integration testing
- [ ] Acceptance testing
> Component testing is in isolation.

### After fixing a defect, you rerun the failing test. What is it?
- [x] Confirmation testing
- [ ] Regression testing
- [ ] Alpha testing
> Regression would rerun other tests to find side effects.

### In TDD, what comes first?
- [ ] The code
- [x] A failing automated test
- [ ] The refactoring
> Red comes first.

### Who normally runs a beta test?
- [ ] The developers on their own machines
- [x] Potential or existing customers on their own sites
- [ ] The test manager
> Alpha is on the developer's site.

## Practice

1. A bank app computes compound interest in one function, sends data from the screen to the business layer, lets a customer request a credit line, calls an external credit-rating service, and lets the banker approve a loan. Give the test level for each.
   <details><summary>Solution</summary>

   The compound interest function: component test. Data from screen to business layer: component integration test. Customer asking for a credit line: system test. Use of the external rating service: system integration test. The banker approving or refusing a loan request: acceptance test.

   </details>

2. Write the first TDD step (red) for a function `is_even(n)`.
   <details><summary>Solution</summary>

   ```python
   def test_is_even():
       assert is_even(4) is True
       assert is_even(7) is False
   ```

   It fails because `is_even` does not exist yet. Then we write the smallest code that passes, for example `return n % 2 == 0`, and refactor.

   </details>

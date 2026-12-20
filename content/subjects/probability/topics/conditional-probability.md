---
id: conditional-probability
title: Conditional probability, Bayes and independence
lang: en
minutes: 30
tags: [chapter-3]
prereqs: [probability-spaces]
---

## Learn

A conditional probability answers one question: **how does a probability change once I know something extra?**

It leads to the three tools of this chapter. They are the total probability formula, Bayes' formula, and independence.

### Definition

Let $H$ be an event with $P(H) \neq 0$. The probability of $A$ given $H$ (*sachant H*) is:

$$
P(A \mid H) = \frac{P(A \cap H)}{P(H)}
$$

**Why this formula.** A tennis federation has $N$ members, $N_H$ of them men. $N_{G \cap H}$ are left-handed men. Pick a member at random. Knowing the person is a man, the chance they are left-handed is:

$$
\frac{N_{G \cap H}}{N_H} = \frac{N \, P(G \cap H)}{N \, P(H)} = \frac{P(G \cap H)}{P(H)}
$$

Knowing $H$ shrinks the universe to $H$. You count only inside it.

$P(\cdot \mid H)$ is itself a probability. So every rule still holds, for example $P(\bar{A} \mid H) = 1 - P(A \mid H)$.

### The multiplication rule

Turn the definition around:

$$
P(A \cap H) = P(A \mid H)\, P(H)
$$

**Worked example.** An urn holds $r$ red and $v$ green balls. You draw two, one after the other, without putting the first back. $R_i$ = "red at draw $i$".

1. $P(R_1) = \frac{r}{r+v}$.
2. After a red, one red is gone: $P(R_2 \mid R_1) = \frac{r-1}{r+v-1}$.
3. So $P(R_1 \cap R_2) = \frac{r}{r+v} \cdot \frac{r-1}{r+v-1}$.

### Total probability formula

A **partition** of $\Omega$ (*système complet d'événements*) is a family $(H_i)$ of non-empty events that never overlap and together cover $\Omega$. Then for any event $A$:

$$
P(A) = \sum_i P(A \mid H_i)\, P(H_i)
$$

You split $A$ into the pieces $A \cap H_i$ and add them. A tree shows it well:

<figure class="fig">
<svg viewBox="0 0 340 277" role="img" aria-label="Tree for drawing two balls without replacement">
<circle class="f-p" cx="170" cy="30" r="28"/>
<text class="f-s f-ink f-b" x="170" y="34.9">Start</text>
<rect class="f-a" x="6" y="112" width="160" height="33" rx="6"/>
<text class="f-s f-ink" x="86" y="133.4">R1: red first</text>
<rect class="f-a" x="174" y="112" width="160" height="50" rx="6"/>
<text class="f-s f-ink" x="254" y="133.4">not R1: green</text>
<text class="f-s f-ink" x="254" y="150.4">first</text>
<path class="f-line" d="M150.0,50.0 L105.6,105.0"/>
<polygon class="f-head" points="100.0,112.0 102.2,99.7 111.6,107.2"/>
<path class="f-line" d="M190.0,50.0 L234.4,105.0"/>
<polygon class="f-head" points="240.0,112.0 228.4,107.2 237.8,99.7"/>
<text class="f-c f-acc f-halo" x="112" y="86.0">r/(r+v)</text>
<text class="f-c f-acc f-halo" x="228" y="86.0">v/(r+v)</text>
<rect class="f-g" x="6" y="240" width="160" height="33" rx="6"/>
<text class="f-s f-ink" x="86" y="261.4">red second</text>
<rect class="f-g" x="174" y="240" width="160" height="33" rx="6"/>
<text class="f-s f-ink" x="254" y="261.4">red second</text>
<path class="f-line" d="M86.0,145.0 L86.0,231.0"/>
<polygon class="f-head" points="86.0,240.0 80.0,229.0 92.0,229.0"/>
<path class="f-line" d="M254.0,162.0 L254.0,231.0"/>
<polygon class="f-head" points="254.0,240.0 248.0,229.0 260.0,229.0"/>
<text class="f-c f-acc f-halo" x="86" y="206.0">(r-1)/(r+v-1)</text>
<text class="f-c f-acc f-halo" x="254" y="206.0">r/(r+v-1)</text>
</svg>
</figure>

Multiply along each branch, then add the branches that end in "red second":

$$
P(R_2) = \frac{r}{r+v} \cdot \frac{r-1}{r+v-1} + \frac{v}{r+v} \cdot \frac{r}{r+v-1} = \frac{r}{r+v}
$$

The second draw has the same chance as the first. That surprises many students.

### Bayes' formula

Bayes reverses a condition. You know $P(A \mid H_j)$ and want $P(H_j \mid A)$:

$$
P(H_j \mid A) = \frac{P(A \mid H_j)\, P(H_j)}{\sum_i P(A \mid H_i)\, P(H_i)}
$$

The bottom is just $P(A)$, from the total probability formula.

**Worked example (from the course).** A multiple-choice test has $m$ answers per question. A student knows the answer with probability $p$; otherwise they guess at random. They answered correctly. What is the chance they really knew?

- $B$ = "knows the answer": $P(B) = p$.
- $A$ = "answers correctly": $P(A \mid B) = 1$ and $P(A \mid \bar{B}) = \frac{1}{m}$.
- Total probability: $P(A) = p + \frac{1}{m}(1 - p)$.
- Bayes: $P(B \mid A) = \dfrac{p}{p + \frac{1}{m}(1-p)}$.

With $p = 0.6$ and $m = 4$: $P(B \mid A) = \frac{0.6}{0.7} \approx 0.857$.

<visual name="guess-crowd"></visual>

### Independence

$A$ and $B$ are **independent** when:

$$
P(A \cap B) = P(A)\, P(B)
$$

When $P(A) \neq 0$ and $P(B) \neq 0$, this is the same as $P(A \mid B) = P(A)$, and as $P(B \mid A) = P(B)$. Knowing one tells you nothing about the other.

**Example.** Roll two dice. "First is even" and "second is 6" are independent: $\frac{1}{2} \cdot \frac{1}{6} = \frac{3}{36}$, which is the direct count.

<details><summary>Check yourself: an urn has 3 red and 2 green. Draw 2 without replacement. Chance both are red?</summary>

$\frac{3}{5} \cdot \frac{2}{4} = \frac{3}{10}$.

</details>

### Common mistakes

- Mixing up $P(A \mid B)$ and $P(B \mid A)$. A positive test given illness is not illness given a positive test.
- Calling disjoint events independent. If $A \cap B = \emptyset$ with $P(A), P(B) > 0$, then $P(A \cap B) = 0 \neq P(A)P(B)$. They are strongly dependent.
- Forgetting a branch in the total probability formula. The $H_i$ must cover all of $\Omega$.

## Learn (beginner)

### New information changes the odds

Your friend rolls a die and hides it. The chance it shows 6 is $\frac{1}{6}$.

Now they say: "It's an even number." Only 2, 4, 6 are left. The chance of 6 is now $\frac{1}{3}$.

That is a conditional probability. You learned something, so the menu of possible results got smaller.

### The formula is just "count inside the new menu"

Write $H$ for what you learned ("even") and $A$ for what you want ("6"). Inside $H$, you look at the part where $A$ also happens:

$$
P(A \mid H) = \frac{P(A \cap H)}{P(H)} = \frac{1/6}{3/6} = \frac{1}{3}
$$

Read $P(A \mid H)$ as "the chance of $A$, **knowing** $H$". In French, *sachant H*.

### Draws one after another

A bag has 3 red and 2 green balls. You pull one, keep it, then pull another. What is the chance both are red?

1. First red: 3 red out of 5 balls, so $\frac{3}{5}$.
2. Second red, **knowing** the first was red: 2 red left out of 4, so $\frac{2}{4}$.
3. Both: multiply, $\frac{3}{5} \times \frac{2}{4} = \frac{6}{20} = \frac{3}{10}$.

This is the multiplication rule: $P(A \cap H) = P(A \mid H) \times P(H)$.

### Trees: draw every path

When the first step can go several ways, draw a tree.

<figure class="fig">
<svg viewBox="0 0 340 277" role="img" aria-label="Tree with 3 red and 2 green balls">
<circle class="f-p" cx="170" cy="30" r="28"/>
<text class="f-s f-ink f-b" x="170" y="34.9">Start</text>
<rect class="f-a" x="6" y="112" width="160" height="33" rx="6"/>
<text class="f-s f-ink" x="86" y="133.4">Red first</text>
<rect class="f-a" x="174" y="112" width="160" height="33" rx="6"/>
<text class="f-s f-ink" x="254" y="133.4">Green first</text>
<path class="f-line" d="M150.0,50.0 L105.6,105.0"/>
<polygon class="f-head" points="100.0,112.0 102.2,99.7 111.6,107.2"/>
<path class="f-line" d="M190.0,50.0 L234.4,105.0"/>
<polygon class="f-head" points="240.0,112.0 228.4,107.2 237.8,99.7"/>
<text class="f-c f-acc f-halo" x="112" y="86.0">3/5</text>
<text class="f-c f-acc f-halo" x="228" y="86.0">2/5</text>
<rect class="f-g" x="6" y="240" width="160" height="33" rx="6"/>
<text class="f-s f-ink" x="86" y="261.4">Red second</text>
<rect class="f-g" x="174" y="240" width="160" height="33" rx="6"/>
<text class="f-s f-ink" x="254" y="261.4">Red second</text>
<path class="f-line" d="M86.0,145.0 L86.0,231.0"/>
<polygon class="f-head" points="86.0,240.0 80.0,229.0 92.0,229.0"/>
<path class="f-line" d="M254.0,145.0 L254.0,231.0"/>
<polygon class="f-head" points="254.0,240.0 248.0,229.0 260.0,229.0"/>
<text class="f-c f-acc f-halo" x="86" y="197.5">2/4</text>
<text class="f-c f-acc f-halo" x="254" y="197.5">3/4</text>
</svg>
</figure>

What is the chance the **second** ball is red? Two paths end there. Multiply along each path, then add the paths:

$$
\frac{3}{5} \times \frac{2}{4} + \frac{2}{5} \times \frac{3}{4} = \frac{6}{20} + \frac{6}{20} = \frac{3}{5}
$$

That is the total probability formula. It is just "add up every path that leads to what you want".

### Bayes: going backwards

Now the famous question. A test has 4 answers per question. A student knows 60% of the answers and guesses the rest. They got a question right. Did they really know it?

Think with 100 students instead of formulas:

- 60 know the answer, and all 60 answer right.
- 40 guess. One in 4 guesses right, so 10 answer right.
- So 70 answered right, and 60 of them knew.

The same count as a tree. Multiply along each path, then add the paths that end in "Right":

<figure class="fig">
<svg viewBox="0 0 340 292" role="img" aria-label="Tree: knows 0.6 then right 1; guesses 0.4 then right 1/4 or wrong 3/4">
<circle class="f-p" cx="170" cy="30" r="28"/>
<text class="f-s f-ink f-b" x="170" y="35">Start</text>
<rect class="f-a" x="20" y="100" width="120" height="30" rx="6"/>
<text class="f-s f-ink" x="80" y="120">Knows</text>
<rect class="f-a" x="200" y="100" width="120" height="30" rx="6"/>
<text class="f-s f-ink" x="260" y="120">Guesses</text>
<path class="f-line" d="M150,50 L101.7,93.9"/>
<polygon class="f-head" points="95,100 98,89.9 105.4,98"/>
<text class="f-c f-acc f-halo" x="103" y="72">0.6</text>
<path class="f-line" d="M190,50 L238.3,93.9"/>
<polygon class="f-head" points="245,100 234.6,98 242,89.9"/>
<text class="f-c f-acc f-halo" x="237" y="72">0.4</text>
<rect class="f-g" x="20" y="215" width="100" height="48" rx="6"/>
<text class="f-s f-ink" x="70" y="235">Right</text>
<text class="f-s f-ink" x="70" y="252">0.6 × 1</text>
<rect class="f-g" x="130" y="215" width="100" height="48" rx="6"/>
<text class="f-s f-ink" x="180" y="235">Right</text>
<text class="f-s f-ink" x="180" y="252">0.4 × 1/4</text>
<rect class="f-box" x="240" y="215" width="96" height="48" rx="6"/>
<text class="f-s f-ink" x="288" y="235">Wrong</text>
<text class="f-s f-ink" x="288" y="252">0.4 × 3/4</text>
<path class="f-line" d="M80,130 L72.8,206"/>
<polygon class="f-head" points="72,215 67.4,205.5 78.3,206.6"/>
<text class="f-c f-acc f-halo" x="66" y="178">1</text>
<path class="f-line" d="M240,130 L190.8,207.4"/>
<polygon class="f-head" points="186,215 186.2,204.5 195.5,210.4"/>
<text class="f-c f-acc f-halo" x="196" y="170">1/4</text>
<path class="f-line" d="M275,130 L284.8,206.1"/>
<polygon class="f-head" points="286,215 279.4,206.8 290.3,205.4"/>
<text class="f-c f-acc f-halo" x="300" y="178">3/4</text>
<text class="f-s" x="70" y="282">= 0.6</text><text class="f-s" x="180" y="282">= 0.1</text><text class="f-s" x="288" y="282">= 0.3</text>
</svg>
</figure>

<p class="caption">The two green leaves are the right answers: 0.6 + 0.1 = 0.7. The leaf "knows and right" holds 0.6 of them, so P(knew | right) = 0.6 / 0.7.</p>

The answer is $\frac{60}{70} \approx 86\%$. Play with it below.

<visual name="guess-crowd"></visual>

Lower the number who know. Watch how the lucky guessers take a bigger share of the right answers.

Bayes' formula does exactly this count:

$$
P(\text{knew} \mid \text{right}) = \frac{P(\text{right} \mid \text{knew})\, P(\text{knew})}{P(\text{right})} = \frac{1 \times 0.6}{0.7}
$$

### Independence: when knowing changes nothing

Sometimes the news is useless. Roll two dice. Knowing the first is even does not change the chance that the second is a 6.

Then $P(A \mid B) = P(A)$, and the rule becomes simple:

$$
P(A \cap B) = P(A) \times P(B)
$$

That equation is the test for independence. If it holds, the events are independent.

### Exam recipe: total probability and Bayes

1. Name the causes: the events at the first level of the tree ($H_1$, $H_2$, ...). They must not overlap and must cover every case.
2. Write their chances on the first branches. They add up to 1.
3. Write the chances "given the cause" on the second branches: $P(A \mid H_i)$.
4. Total probability: multiply along each path that ends in $A$, then add: $P(A) = \sum_i P(A \mid H_i)\,P(H_i)$.
5. Bayes (the question asks for a cause "given that" $A$ happened): take the one path you want and divide by $P(A)$: $P(H_j \mid A) = \frac{P(A \mid H_j)\,P(H_j)}{P(A)}$.
6. Check: the answer is between 0 and 1, and the paths of $A$ and of "not $A$" add up to 1.

### Exam-style exercise, solved slowly

**Exercise.** A factory has three machines. Machine $A$ makes 50 % of the parts, $B$ makes 30 % and $C$ makes 20 %. A part from $A$ is faulty with chance 0.02, from $B$ with chance 0.03, from $C$ with chance 0.05. (1) What is the chance that a part is faulty? (2) A part is faulty. What is the chance that it came from $C$?

**Name the events.** $A$, $B$, $C$ = "the part comes from that machine". $D$ = "the part is faulty". $A$, $B$, $C$ never overlap and cover every part, so they are the causes of the tree.

**First branches.** $P(A) = 0.5$, $P(B) = 0.3$, $P(C) = 0.2$. Check: $0.5 + 0.3 + 0.2 = 1$.

**Second branches.** $P(D \mid A) = 0.02$, $P(D \mid B) = 0.03$, $P(D \mid C) = 0.05$.

**Question 1.** Multiply along each path that ends in "faulty":

- through $A$: $0.5 \times 0.02 = 0.010$;
- through $B$: $0.3 \times 0.03 = 0.009$;
- through $C$: $0.2 \times 0.05 = 0.010$.

Add them: $P(D) = 0.010 + 0.009 + 0.010 = 0.029$. That is the total probability formula.

**Question 2.** "Faulty" is known, and we want the cause $C$: that is Bayes. Take the path through $C$ and divide by all the faulty paths:

$$
P(C \mid D) = \frac{P(D \mid C)\,P(C)}{P(D)} = \frac{0.010}{0.029} = \frac{10}{29} \approx 0.345
$$

**Check the result.** In the same way $P(A \mid D) = \frac{10}{29}$ and $P(B \mid D) = \frac{9}{29}$. The three add up to $\frac{29}{29} = 1$, as they must. $C$ makes only 20 % of the parts, but 34.5 % of the faulty ones, because it is the worst machine.

### Mistakes students make

- Swapping the condition. "Right, knowing they knew" is 100%. "Knew, knowing they were right" is 86%.
- Thinking "cannot happen together" means independent. It is the opposite: if one happens, the other surely did not.

### In one sentence

Knowing $H$ shrinks the menu to $H$, trees add up the paths, and Bayes counts how many of the "yes" cases came from each cause.

<details><summary>Check yourself: same test, but the student knows only 20%. Chance they knew, given a right answer?</summary>

Out of 100: 20 know and answer right, 80 guess and 20 get lucky. So $\frac{20}{40} = 50\%$.

</details>

## Key points

- $P(A \mid H) = \frac{P(A \cap H)}{P(H)}$, and $P(A \cap H) = P(A \mid H)\,P(H)$.
- Total probability: $P(A) = \sum_i P(A \mid H_i)\,P(H_i)$ over a partition.
- Bayes: $P(H_j \mid A) = \frac{P(A \mid H_j)\,P(H_j)}{P(A)}$.
- Independent: $P(A \cap B) = P(A)\,P(B)$.
- Disjoint is not independent.

## Cards

Q: Definition of $P(A \mid H)$?
A: $\frac{P(A \cap H)}{P(H)}$, with $P(H) \neq 0$

Q: Total probability formula?
A: $P(A) = \sum_i P(A \mid H_i)\,P(H_i)$ for a partition $(H_i)$

Q: Bayes' formula?
A: $P(H_j \mid A) = \frac{P(A \mid H_j)\,P(H_j)}{\sum_i P(A \mid H_i)\,P(H_i)}$

Q: When are A and B independent?
A: $P(A \cap B) = P(A)\,P(B)$

système complet d'événements :: partition of $\Omega$: non-empty, pairwise disjoint events that cover $\Omega$

## Quiz

### $P(A \cap B) = 0.2$ and $P(B) = 0.5$. What is $P(A \mid B)$?
- [ ] 0.1
- [x] 0.4
- [ ] 0.7
> $0.2 / 0.5 = 0.4$.

### $A$ and $B$ are independent, $P(A) = 0.3$, $P(B) = 0.5$. What is $P(A \cap B)$?
- [x] 0.15
- [ ] 0.8
- [ ] 0.2
> Independent, so multiply.

### Two disjoint events with positive probabilities are...
- [ ] always independent
- [x] never independent
- [ ] independent only if equally likely
> $P(A \cap B) = 0$ but $P(A)P(B) > 0$.

## Practice

1. 1% of people have a disease. A test catches 95% of sick people but also flags 5% of healthy ones. Someone tests positive. Chance they are sick?
   <details><summary>Solution</summary>

   $P(+) = 0.95 \times 0.01 + 0.05 \times 0.99 = 0.059$. Bayes: $P(\text{sick} \mid +) = \frac{0.0095}{0.059} \approx 0.16$. Only 16%, because healthy people are so many more.

   </details>
2. Show that the second draw in the urn example has probability $\frac{r}{r+v}$.
   <details><summary>Solution</summary>

   $P(R_2) = \frac{r(r-1) + vr}{(r+v)(r+v-1)} = \frac{r(r+v-1)}{(r+v)(r+v-1)} = \frac{r}{r+v}$.

   </details>

---
id: sm-2025-exam
subject: system-modeling
type: past-exam
kind: exam
year: 2025
session: January
duration_min: 90
lang: fr
source: ISIMM L2 Info, exam of 18 January 2025 (read from a scan, solutions written for this app)
---

## Terms

modélisation :: modelling
simulation à événements discrets :: discrete-event simulation
générateur congruentiel linéaire (GCL) :: linear congruential generator (LCG)
test du khi-deux :: chi-square test
test de Kolmogorov-Smirnov :: Kolmogorov-Smirnov (KS) test
variable géométrique :: geometric variate
transformée inverse :: inverse transform
fréquence relative / cumulée :: relative / cumulative frequency
pas de temps fixe :: fixed time step (time-stepping)
ordonnancement d'événements :: event scheduling
population infinie / finie :: infinite / finite population
liste des événements futurs :: future event list
temps de réponse :: response time

### Exercice 1 : Test de Kolmogorov-Smirnov
topics: [random-numbers-monte-carlo]

On veut tester si l'échantillon suivant provient de la loi uniforme U[0,1] : X = [0.12, 0.35, 0.55, 0.72, 0.88, 0.42, 0.69, 0.21, 0.80, 0.61]. On note F0(x) la fonction de répartition empirique, Fe(x) = x la fonction théorique, et K = max |Fe - F0|. La valeur critique pour n = 10 et alpha = 0.05 est 0.40925.

<details><summary>Solution</summary>

**Step 1. Sort the sample.** 0.12, 0.21, 0.35, 0.42, 0.55, 0.61, 0.69, 0.72, 0.80, 0.88.

**Step 2. Compare at each point.** The empirical function jumps by 1/10 at each value. For a sorted value x(i) we check the gaps `i/n - x(i)` and `x(i) - (i-1)/n`:

| x(i) | (i-1)/n | i/n | i/n - x | x - (i-1)/n |
| --- | --- | --- | --- | --- |
| 0.12 | 0.0 | 0.1 | -0.02 | 0.12 |
| 0.21 | 0.1 | 0.2 | -0.01 | 0.11 |
| 0.35 | 0.2 | 0.3 | -0.05 | 0.15 |
| 0.42 | 0.3 | 0.4 | -0.02 | 0.12 |
| 0.55 | 0.4 | 0.5 | -0.05 | 0.15 |
| 0.61 | 0.5 | 0.6 | -0.01 | 0.11 |
| 0.69 | 0.6 | 0.7 | 0.01 | 0.09 |
| 0.72 | 0.7 | 0.8 | 0.08 | 0.02 |
| 0.80 | 0.8 | 0.9 | 0.10 | 0.00 |
| 0.88 | 0.9 | 1.0 | 0.12 | -0.02 |

**Step 3. Take the largest gap.** K = 0.15.

<figure class="fig">
<svg viewBox="0 0 340 270" role="img" aria-label="Empirical and uniform distribution functions of the sample, largest gap 0.15">
<path class="f-tree" d="M40,124 H320" stroke-dasharray="2 4"/>
<path class="f-tree" d="M40,14 H320" stroke-dasharray="2 4"/>
<text class="f-xs f-e" x="34" y="238.5">0</text>
<text class="f-xs f-e" x="34" y="128.5">0.5</text>
<text class="f-xs f-e" x="34" y="18.5">1</text>
<path class="f-line f-dash" d="M40,234 L320,14"/>
<path class="f-a" style="fill:none;stroke-width:3" d="M40,234 H73.6 V212 H98.8 V190 H138 V168 H157.6 V146 H194 V124 H210.8 V102 H233.2 V80 H241.6 V58 H264 V36 H286.4 V14 H320"/>
<path class="f-line-r" d="M138,190 V157"/>
<path class="f-line-r" d="M194,146 V113"/>
<text class="f-xs f-l f-bad" x="144" y="194">0.15</text>
<text class="f-xs f-l f-bad" x="200" y="150">0.15</text>
<path class="f-rule" d="M40,234 H320 M40,234 V8"/>
<path class="f-rule" d="M40,234 v5"/>
<text class="f-xs" x="40" y="253">0</text>
<path class="f-rule" d="M96,234 v5"/>
<text class="f-xs" x="96" y="253">0.2</text>
<path class="f-rule" d="M152,234 v5"/>
<text class="f-xs" x="152" y="253">0.4</text>
<path class="f-rule" d="M208,234 v5"/>
<text class="f-xs" x="208" y="253">0.6</text>
<path class="f-rule" d="M264,234 v5"/>
<text class="f-xs" x="264" y="253">0.8</text>
<path class="f-rule" d="M320,234 v5"/>
<text class="f-xs" x="320" y="253">1</text>
<text class="f-xs f-l" x="46" y="18">F0(x), steps</text>
<text class="f-xs f-e" x="320" y="25">Fe(x) = x, dashed</text>
</svg>
</figure>
<p class="caption">The staircase is F0, the dashed line Fe(x) = x. The largest vertical gap (red) is 0.15, just before the jumps at 0.35 and 0.55.</p>

**Step 4. Decide.** Since K = 0.15 < 0.40925, we do not reject the hypothesis. The sample is compatible with a uniform law on [0, 1].

</details>

### Exercice 2 : Variable géométrique par transformée inverse
topics: [random-variates]

Soit X une variable géométrique de paramètre p = 0.2. Générer six valeurs à partir de U = 0.35, 0.52, 0.08, 0.90, 0.65, 0.75 avec X = ceil(ln(u)/ln(1-p)). Calculer la moyenne de l'échantillon et la comparer à 1/p.

<details><summary>Solution</summary>

We have ln(1 - p) = ln(0.8) = -0.2231.

| U | ln(U) | ln(U)/ln(0.8) | X = ceil |
| --- | --- | --- | --- |
| 0.35 | -1.0498 | 4.70 | 5 |
| 0.52 | -0.6539 | 2.93 | 3 |
| 0.08 | -2.5257 | 11.32 | 12 |
| 0.90 | -0.1054 | 0.47 | 1 |
| 0.65 | -0.4308 | 1.93 | 2 |
| 0.75 | -0.2877 | 1.29 | 2 |

The sample mean is (5 + 3 + 12 + 1 + 2 + 2)/6 = 25/6 = 4.17. The theoretical mean is 1/p = 5. The two are close. The gap is normal with only six values, and it shrinks when the sample grows.

</details>

### Exercice 3 : Distribution empirique des temps d'attente de taxis
topics: [random-variates]

Les temps d'attente de 150 clients sont groupés en intervalles : 0-3 (10), 3-6 (30), 6-9 (40), 9-12 (50), 12-15 (20). Calculer les fréquences relatives et cumulées, les pentes alpha_i, puis générer le temps correspondant à u = 0.8 avec x = a(i-1) + (u - c(i-1))/alpha_i.

<details><summary>Solution</summary>

| Interval | Frequency | Relative | Cumulative c | Slope alpha |
| --- | --- | --- | --- | --- |
| 0 - 3 | 10 | 0.0667 | 0.0667 | 0.0222 |
| 3 - 6 | 30 | 0.2000 | 0.2667 | 0.0667 |
| 6 - 9 | 40 | 0.2667 | 0.5333 | 0.0889 |
| 9 - 12 | 50 | 0.3333 | 0.8667 | 0.1111 |
| 12 - 15 | 20 | 0.1333 | 1.0000 | 0.0444 |

The slope is the relative frequency divided by the interval width (3). The histogram has one bar per interval, with heights proportional to the frequencies, and the tallest bar is 9 - 12.

For u = 0.8 we look for the interval where c(i-1) < 0.8 <= c(i). It is 9 - 12 (0.5333 to 0.8667). Then:

x = 9 + (0.8 - 0.5333)/0.1111 = 9 + 2.4 = 11.4 minutes.

<figure class="fig">
<svg viewBox="0 0 340 212" role="img" aria-label="Empirical CDF of the taxi table, u = 0.8 gives x = 11.4">
<path class="f-tree" d="M40,93 H322" stroke-dasharray="2 4"/>
<path class="f-tree" d="M40,14 H322" stroke-dasharray="2 4"/>
<text class="f-xs f-e" x="34" y="176.5">0</text>
<text class="f-xs f-e" x="34" y="97.5">0.5</text>
<text class="f-xs f-e" x="34" y="18.5">1</text>
<path class="f-a" style="fill:none;stroke-width:3" d="M40,172 L96.4,161.5 L152.8,129.9 L209.2,87.7 L265.6,35.1 L322,14"/>
<path class="f-line-r f-dash" d="M40,45.6 H254.3 V172"/>
<polygon class="f-head-r" points="254.3,172 249.3,163 259.3,163"/>
<text class="f-xs f-l f-bad" x="44" y="40.6">u = 0.8</text>
<text class="f-xs f-bad" x="254.3" y="206">x = 11.4</text>
<path class="f-rule" d="M40,172 H322 M40,172 V8"/>
<path class="f-rule" d="M40,172 v5"/>
<text class="f-xs" x="40" y="190">0</text>
<path class="f-rule" d="M58.8,172 v3"/>
<path class="f-rule" d="M77.6,172 v3"/>
<path class="f-rule" d="M96.4,172 v5"/>
<text class="f-xs" x="96.4" y="190">3</text>
<path class="f-rule" d="M115.2,172 v3"/>
<path class="f-rule" d="M134,172 v3"/>
<path class="f-rule" d="M152.8,172 v5"/>
<text class="f-xs" x="152.8" y="190">6</text>
<path class="f-rule" d="M171.6,172 v3"/>
<path class="f-rule" d="M190.4,172 v3"/>
<path class="f-rule" d="M209.2,172 v5"/>
<text class="f-xs" x="209.2" y="190">9</text>
<path class="f-rule" d="M228,172 v3"/>
<path class="f-rule" d="M246.8,172 v3"/>
<path class="f-rule" d="M265.6,172 v5"/>
<text class="f-xs" x="265.6" y="190">12</text>
<path class="f-rule" d="M284.4,172 v3"/>
<path class="f-rule" d="M303.2,172 v3"/>
<path class="f-rule" d="M322,172 v5"/>
<text class="f-xs" x="322" y="190">15</text>
<text class="f-xs f-l" x="44" y="12">F(x)</text>
</svg>
</figure>
<p class="caption">The cumulative frequencies drawn as straight lines (x in minutes). Across from u = 0.8, down to x = 11.4.</p>

</details>

### Exercice 4 : Simulation manuelle d'un parking de 3 places
topics: [discrete-event-simulation]

Les voitures arrivent avec les inter-arrivées 0, 5, 2, 7, 4, 6, 3 et restent garées 6, 8, 10, 4, 9, 5, 7 minutes. Simuler à la main. L'état est LQ(t) (voitures en attente) et LS(t) (places occupées). Les événements sont A (arrivée), D (départ) et E (fin à t = 480). Calculer S (somme des temps de réponse), F (nombre de voitures restées 5 minutes ou plus) et ND (nombre de départs).

<details><summary>Solution</summary>

**Arrival times** (cumulated gaps): 0, 5, 7, 14, 18, 24, 27.
**Departure times** (arrival + parking time): 6, 13, 17, 18, 27, 29, 34.

| t | Event | Car | LQ | LS |
| --- | --- | --- | --- | --- |
| 0 | A | 1 | 0 | 1 |
| 5 | A | 2 | 0 | 2 |
| 6 | D | 1 | 0 | 1 |
| 7 | A | 3 | 0 | 2 |
| 13 | D | 2 | 0 | 1 |
| 14 | A | 4 | 0 | 2 |
| 17 | D | 3 | 0 | 1 |
| 18 | D | 4 | 0 | 0 |
| 18 | A | 5 | 0 | 1 |
| 24 | A | 6 | 0 | 2 |
| 27 | D | 5 | 0 | 1 |
| 27 | A | 7 | 0 | 2 |
| 29 | D | 6 | 0 | 1 |
| 34 | D | 7 | 0 | 0 |
| 480 | E | | 0 | 0 |

At most 2 cars are parked at the same time, so the 3 spaces are never full and nobody waits (LQ = 0 all the time). The response time of each car is then just its parking time.

- S = 6 + 8 + 10 + 4 + 9 + 5 + 7 = **49**.
- F = number of stays of 5 minutes or more = **6** (only the 4-minute stay is shorter).
- ND = **7**.

At two simultaneous times (18 and 27) the order of the two events does not change the final statistics, because a space is always free. Here we processed the departure first at both times, as the table shows.

</details>

### Exercice 5 : Questions de cours
topics: [modeling-basics, random-numbers-monte-carlo, discrete-event-simulation]

1. Quelle est la différence entre une file à un seul serveur avec population infinie et avec population finie ?
2. Quelle est la différence entre la simulation à pas de temps fixe et l'ordonnancement d'événements ?
3. Comment modéliser une usine de téléphones à trois étapes ?
4. Quel est le rôle du paramètre m dans un GCL, et quelle est la limite des GCL ?

<details><summary>Solution</summary>

**1.** Infinite population: the arrival rate does not depend on how many customers are in the system, because the source is huge. Finite population: a customer inside is not a possible new arrival, so the arrival rate drops when the system is full.

**2.** Time-stepping advances the clock by a fixed step and updates the system at every step, even when nothing happens. Event scheduling jumps from the time of one event to the next one using a sorted event list, so it is faster for systems with rare events.

**3.** Each stage is a resource with its own capacity and its own queue (a SimPy `Resource`). Each phone is a process that goes through stage 1, stage 2 and stage 3 in order. At each stage it requests the resource, waits for the service time, then releases it. We record the total time in the system, the queue lengths and the throughput.

**4.** m is the modulus. It bounds the generated values (0 to m-1) and therefore the **maximum period** of the generator, so m must be large. The limits of an LCG are that it is deterministic (the sequence repeats after at most m numbers), that some choices of a, c and m give a short period or visible patterns, and that it is not suitable when very high quality randomness is needed.

</details>

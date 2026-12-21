---
id: ai-td-games
subject: artificial-intelligence
type: past-exam
kind: td
year: 2026
session: TD Games
duration_min: 45
lang: fr
source: ISIMM, Fondements de l'IA, série "Application des algorithmes aux jeux", exercice 1 (tree read from the sheet), 2025/2026
---

## Terms

arbre de jeu :: game tree
nœud maximisant / minimisant :: MAX node / MIN node
élagage alpha-bêta :: alpha-beta pruning
nœuds coupés :: pruned nodes
joueur gagnant :: winning player
ordre de parcours :: order of traversal
feuilles :: leaves

### Exercice 1 : Min-max et alpha-bêta
topics: [minimax-alpha-beta]

L'arbre de jeu a pour racine a (nœud maximisant). Le niveau 1 (min) contient b, c, d. Le niveau 2 (max) contient e, f sous b ; g, h, i sous c ; j, k sous d. Les feuilles, de gauche à droite, valent : e (4, 8), f (8, 3), g (7, 9), h (4, 1), i (0, 5), j (7, 8), k (1, 5). (1) Appliquer min-max. Quel joueur gagne ? (2) Appliquer α-β avec α = -∞, β = +∞, les fils parcourus de gauche à droite. Indiquer les valeurs intermédiaires de α et β et les nœuds coupés. (3) L'ordre de parcours des fils est-il important ?

<details><summary>Solution</summary>

**1. Minimax.** e = 8, f = 8, so b = 8. g = 9, h = 4, i = 5, so c = min(9, 4, 5) = 4. j = 8, k = 5, so d = 5. The root a = max(8, 4, 5) = **8**. MAX wins by playing towards b. (The printed correction writes g = 7, but max(7, 9) = 9. It does not change c or the root.)

```graph
a at 0 3.85
b at 1 0.85
c at 1 3.85
d at 1 6.85
e at 2 0.25
f at 2 1.45
g at 2 2.65
h at 2 3.85
i at 2 5.05
j at 2 6.25
k at 2 7.45
L0a as "4" at 3 0
L0b as "8" at 3 0.5
L1a as "8" at 3 1.2
L1b as "3" at 3 1.7
L2a as "7" at 3 2.4
L2b as "9" at 3 2.9
L3a as "4" at 3 3.6
L3b as "1" at 3 4.1
L4a as "0" at 3 4.8
L4b as "5" at 3 5.3
L5a as "7" at 3 6
L5b as "8" at 3 6.5
L6a as "1" at 3 7.2
L6b as "5" at 3 7.7
a - b
a - c
a - d
b - e
b - f
c - g
c - h
c - i
d - j
d - k
e - L0a
e - L0b
f - L1a
f - L1b
g - L2a
g - L2b
h - L3a
h - L3b
i - L4a
i - L4b
j - L5a
j - L5b
k - L6a
k - L6b
step: **Minimax**, from the leaves up: each MAX node keeps the larger leaf, each MIN node the smaller child.
note e 8
note f 8
note g 9
note h 4
note i 5
note j 8
note k 5
note b 8
note c 4
note d 5
note a 8
good a b a-b
step: **Alpha-beta**, left to right: the leaf 3 under f, the node i and the node k are cut (red). Only 9 of the 14 leaves are read, and the root is still 8.
bad L1b f-L1b i c-i i-L4a i-L4b L4a L4b k d-k k-L6a k-L6b L6a L6b
```
<p class="caption">The tree is drawn lying down: root a (MAX) on the left, then b, c, d (MIN), then e to k (MAX), leaves on the right. MAX wins with 8 by playing towards b; the red branches are the alpha-beta cuts.</p>

**2. Alpha-beta, left to right.**

| Node | α, β on arrival | Result |
| --- | --- | --- |
| a | -∞, +∞ | |
| b | -∞, +∞ | |
| e | -∞, +∞ | leaves 4 and 8, e = 8, then α(b) stays -∞ and β(b) = 8 |
| f | -∞, 8 | first leaf 8 gives α = 8 ≥ β = 8: the leaf **3 is cut**. f = 8, b = 8, so α(a) = 8 |
| c | 8, +∞ | |
| g | 8, +∞ | leaves 7 and 9, g = 9, so β(c) = 9 |
| h | 8, 9 | leaves 4 and 1, h = 4, so β(c) = 4 ≤ α = 8: node **i is cut** |
| d | 8, +∞ | |
| j | 8, +∞ | leaves 7 and 8, j = 8, so β(d) = 8 ≤ α = 8: node **k is cut** |

Root value: 8. Cut: leaf 3 (under f), node i (with leaves 0 and 5) and node k (with leaves 1 and 5). That is 9 leaves examined out of 14.

**3. Order of traversal.** For min-max, no: all nodes are visited anyway. For alpha-beta, yes: the better the moves are explored first, the earlier the cuts happen. With the worst order there may be no cut at all.

</details>

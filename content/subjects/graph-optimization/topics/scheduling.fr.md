---
id: scheduling
title: Ordonnancement d'un projet (MPM, chemin critique)
lang: fr
---

## Learn

**Pas à l'examen de janvier 2027.** La liste annoncée en classe le 19 décembre ne contient pas l'ordonnancement. Le plan du cours le place dans la partie II, chapitre 3, mais ces diapos ne faisaient pas partie des fichiers du cours utilisés pour l'appli. Cette leçon suit la méthode des potentiels (MPM) classique, donc vérifie les notations avec tes notes de cours.

Un projet est un ensemble de **tâches**. Chaque tâche a une durée, et certaines ne peuvent commencer que quand d'autres sont finies. L'ordonnancement répond à trois questions. Quand le projet peut-il finir au plus tôt ? Quand chaque tâche doit-elle commencer ? Quelles tâches peuvent prendre du retard sans retarder la fin ?

La réponse est un plus long chemin dans un graphe sans circuit. Cette leçon construit ce graphe, calcule les dates au plus tôt et au plus tard, les marges et le chemin critique.

### Tâches, durées et antériorités

Les données forment un tableau. Chaque ligne donne une tâche, sa durée, et les tâches qui doivent être finies avant qu'elle commence, ses **antériorités** (ou prédécesseurs).

| Tâche | Durée (jours) | Antériorités |
| --- | --- | --- |
| A | 4 | aucune |
| B | 3 | aucune |
| C | 2 | A |
| D | 5 | A, B |
| E | 3 | C |
| F | 2 | D |
| G | 4 | E, F |

Les tâches sans antériorité peuvent commencer au jour 0. Ici A et B démarrent ensemble. D doit attendre A et B.

### Le graphe de la méthode des potentiels (MPM)

Dans le **graphe MPM**, chaque tâche est un sommet. Un arc $X \to Y$ veut dire « X doit être finie avant que Y commence », et il porte la durée de $X$. Deux sommets en plus ferment le graphe : un début $\alpha$ avant les tâches sans antériorité, et une fin $\omega$ après les tâches que personne n'attend.

Le graphe n'a **pas de circuit** : un circuit voudrait dire qu'une tâche s'attend elle-même. Donc un ordre topologique existe, celui de la leçon sur les parcours, et on calcule les dates dans cet ordre.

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
step: Le graphe MPM. Chaque arc porte la durée de la tâche qu'il quitte.
step: **Dates au plus tôt, vers l'avant.** $t(\alpha) = 0$, donc $t(A) = t(B) = 0$. Puis $t(C) = 0 + 4 = 4$ et $t(D) = \max(0 + 4, 0 + 3) = 4$.
note al 0
note A 0
note B 0
note C 4
note D 4
focus C D
step: $t(E) = 4 + 2 = 6$, $t(F) = 4 + 5 = 9$, $t(G) = \max(6 + 3, 9 + 2) = 11$. La fin : $t(\omega) = 11 + 4 = 15$ jours.
plain C D
note E 6
note F 9
note G 11
note om 15
focus G om
step: **Dates au plus tard, vers l'arrière.** $T(\omega) = 15$. $T(G) = 15 - 4 = 11$, $T(F) = 11 - 2 = 9$, $T(E) = 11 - 3 = 8$, $T(D) = 9 - 5 = 4$, $T(C) = 8 - 2 = 6$.
plain G om
note G 11/11
note F 9/9
note E 6/8
note D 4/4
note C 4/6
step: $T(A) = \min(6 - 4, 4 - 4) = 0$ et $T(B) = 4 - 3 = 1$. Chaque étiquette se lit plus tôt/plus tard.
note A 0/0
note B 0/1
note al 0/0
note om 15/15
step: **Chemin critique** : les tâches avec plus tôt = plus tard. $\alpha, A, D, F, G, \omega$, de longueur $4 + 5 + 2 + 4 = 15$.
good al A D F G om al-A A-D D-F F-G G-om
seen B C E
```
<p class="caption">En vert : le chemin critique. En gris : les tâches qui ont une marge (B, C, E). Chaque étiquette se lit date au plus tôt/date au plus tard.</p>

### Dates au plus tôt : un plus long chemin

La **date au plus tôt** $t(X)$ est le premier jour où $X$ peut commencer. Toutes ses antériorités doivent être finies, donc on prend la plus tardive :

$$
t(X) = \max_{Y \to X} \big(t(Y) + d(Y)\big), \qquad t(\alpha) = 0
$$

Ici $d(Y)$ est la durée de $Y$. Parcours les sommets dans l'ordre topologique, pour que chaque $t(Y)$ soit connu quand tu en as besoin. $t(\omega)$ est la durée minimale du projet entier.

Pourquoi un max et pas un min ? Une tâche attend son antériorité la plus **lente**. Donc $t(X)$ est la longueur du plus **long** chemin de $\alpha$ à $X$, le contraire de Dijkstra.

<details><summary>Vérifie-toi : D a besoin de A (4 jours) et de B (3 jours), commencées toutes deux au jour 0. Quand D peut-elle commencer ?</summary>

Au jour 4. B est finie au jour 3, mais A seulement au jour 4, et D a besoin des deux : $\max(0 + 4, 0 + 3) = 4$.

</details>

### Dates au plus tard : en remontant

La **date au plus tard** $T(X)$ est le dernier jour où $X$ peut commencer sans retarder la fin. Fixe $T(\omega) = t(\omega)$, puis parcours les sommets dans l'ordre inverse :

$$
T(X) = \min_{X \to Y} T(Y) - d(X)
$$

$X$ doit être finie avant que chaque successeur commence, donc le successeur le plus serré décide. Ici $T(A) = \min(T(C), T(D)) - 4 = \min(6, 4) - 4 = 0$.

### Marges

La **marge totale** d'une tâche vaut $T(X) - t(X)$ : le nombre de jours de retard possibles sans déplacer la fin du projet. Ici B a 1 jour, C et E ont 2 jours.

La **marge libre** est le retard qui ne gêne **aucune autre tâche** : $\min_{X \to Y} t(Y) - t(X) - d(X)$. C a une marge totale de 2 mais une marge libre de 0. Un jour de retard sur C repousse E, même si le projet finit toujours au jour 15.

| Tâche | $d$ | $t$ (plus tôt) | $T$ (plus tard) | Marge totale | Marge libre |
| --- | --- | --- | --- | --- | --- |
| A | 4 | 0 | 0 | 0 | 0 |
| B | 3 | 0 | 1 | 1 | 1 |
| C | 2 | 4 | 6 | 2 | 0 |
| D | 5 | 4 | 4 | 0 | 0 |
| E | 3 | 6 | 8 | 2 | 2 |
| F | 2 | 9 | 9 | 0 | 0 |
| G | 4 | 11 | 11 | 0 | 0 |

<details><summary>Vérifie-toi : C dure 5 jours au lieu de 2. Quand le projet finit-il ?</summary>

Au jour 16. C prend 3 jours de retard mais n'a que 2 jours de marge totale, donc la fin recule de $3 - 2 = 1$ jour.

</details>

### Tâches critiques et chemin critique

Une tâche de marge totale 0 est **critique** : tout retard sur elle retarde tout le projet. Les tâches critiques forment au moins un chemin de $\alpha$ à $\omega$, le **chemin critique**. Sa longueur est $t(\omega)$.

Ici le chemin critique est A, D, F, G, avec $4 + 5 + 2 + 4 = 15$ jours. Il peut y avoir plusieurs chemins critiques. Pour raccourcir le projet, il faut raccourcir une tâche critique : accélérer B, C ou E ne change rien.

### L'autre dessin : PERT

La méthode PERT dessine le même projet dans l'autre sens. Chaque tâche est un **arc**, et les sommets sont des événements comme « A et B sont finies ». Elle a parfois besoin d'arcs fictifs de durée 0 pour exprimer les antériorités.

Les dates, les marges et le chemin critique sont les mêmes. MPM est plus simple à dessiner à la main, c'est pourquoi cette leçon l'utilise.

### Exemple résolu : une pièce à rénover

**Énoncé.** P acheter la peinture (1 jour), Q sortir les meubles (2), R poncer les murs (3, après Q), T poser le sol (2, après Q), S peindre (4, après P et R), U remettre les meubles (1, après S et T). Dessine le graphe MPM, donne les dates au plus tôt et au plus tard, les marges et le chemin critique.

**Étape 1 : le graphe.** Début $\alpha \to P$ et $\alpha \to Q$, tous deux avec 0. Puis $Q \to R$ (2), $Q \to T$ (2), $P \to S$ (1), $R \to S$ (3), $S \to U$ (4), $T \to U$ (2), $U \to \omega$ (1).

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
<p class="caption">Chaque étiquette se lit plus tôt/plus tard. Le chemin critique Q, R, S, U est en vert ; P et T, en gris, ont une marge.</p>

**Étape 2 : dates au plus tôt**, dans l'ordre P, Q, R, T, S, U. $t(P) = t(Q) = 0$. $t(R) = t(T) = 0 + 2 = 2$. $t(S) = \max(0 + 1, 2 + 3) = 5$. $t(U) = \max(5 + 4, 2 + 2) = 9$. $t(\omega) = 9 + 1 = 10$ jours.

**Étape 3 : dates au plus tard**, dans l'ordre inverse. $T(U) = 10 - 1 = 9$. $T(S) = 9 - 4 = 5$. $T(T) = 9 - 2 = 7$. $T(R) = 5 - 3 = 2$. $T(P) = 5 - 1 = 4$. $T(Q) = \min(2, 7) - 2 = 0$.

**Étape 4 : marges.** Marges totales : P 4, T 5, toutes les autres 0. Marges libres : P $5 - 0 - 1 = 4$, T $9 - 2 - 2 = 5$.

**Étape 5 : réponse.** Le projet dure 10 jours. Le chemin critique est Q, R, S, U, avec $2 + 3 + 4 + 1 = 10$.

**Vérifie le résultat.** Le chemin critique a la même longueur que $t(\omega)$, et chaque tâche critique a $t = T$. L'autre route, Q, T, U, ne prend que $2 + 2 + 1 = 5$ jours, ce qui laisse à T ses 5 jours.

### Erreurs fréquentes

- **Prendre le min pour la date au plus tôt.** Une tâche attend son antériorité la plus lente : vers l'avant on prend le **max**, vers l'arrière le **min**.
- **Mettre sur un arc la durée de la tâche d'arrivée.** En MPM, l'arc $X \to Y$ porte $d(X)$, la tâche qui doit finir.
- **Oublier $\alpha$ ou $\omega$.** Sans eux, plusieurs tâches commencent ou finissent sans rien qui les relie.
- **Croire que toute tâche longue est critique.** Critique veut dire marge totale 0. Une tâche longue hors du chemin critique peut avoir une marge.
- **Confondre marge totale et marge libre.** La marge totale protège la fin du projet. La marge libre protège aussi les tâches suivantes.

### En une phrase

Un max vers l'avant donne les dates au plus tôt, un min vers l'arrière les dates au plus tard, et les tâches sans marge forment le chemin critique.

## Learn (beginner)

### Ce que tu sauras faire

- Dessiner le graphe MPM d'un projet à partir de son tableau de tâches.
- Calculer la date au plus tôt de chaque tâche et la durée minimale du projet.
- Calculer la date au plus tard de chaque tâche.
- Donner les marges totales et libres, et le chemin critique.

### Étape 1 : un projet est une liste de tâches avec un ordre

Pense à la préparation d'un repas. Tu ne peux pas faire revenir les oignons avant de les couper, mais tu peux faire bouillir l'eau pendant que tu coupes. Une **tâche** est un travail avec une **durée**. Une **antériorité** d'une tâche est une tâche qui doit être finie avant qu'elle commence.

Exemple : Q « sortir les meubles » prend 2 jours. R « poncer les murs » prend 3 jours et a besoin de Q. Donc R ne peut pas commencer avant le jour 2.

<details><summary>Essaie : P (1 jour) n'a pas d'antériorité, et S (4 jours) a besoin de P. Quand S peut-elle commencer au plus tôt ?</summary>

Au jour 1. P commence au jour 0 et dure 1 jour, donc elle est finie au début du jour 1.

</details>

### Étape 2 : dessiner le graphe

Dessine un cercle par tâche. Pour chaque antériorité, trace une flèche de l'antériorité vers la tâche, et écris dessus la durée de la **première** tâche.

Ajoute ensuite un cercle de début $\alpha$, avec une flèche de 0 vers chaque tâche sans antériorité. Ajoute un cercle de fin $\omega$, avec une flèche depuis chaque tâche que personne n'attend, qui porte sa durée.

Donc la flèche $Q \to R$ porte 2, la durée de Q. Elle veut dire « R peut commencer 2 jours après le début de Q ».

<details><summary>Essaie : S a besoin de P (1 jour) et de R (3 jours). Quelles flèches arrivent en S, et que portent-elles ?</summary>

$P \to S$ avec 1, et $R \to S$ avec 3. Chaque flèche porte la durée de la tâche d'où elle part.

</details>

### Étape 3 : dates au plus tôt, vers l'avant

La **date au plus tôt** $t$ d'une tâche est le premier jour où elle peut commencer. Commence avec $t(\alpha) = 0$. Pour chaque tâche, regarde chaque flèche qui arrive, ajoute la date à son départ et le nombre qu'elle porte, et garde le **plus grand**.

Pourquoi le plus grand ? La tâche attend toutes ses antériorités, donc la dernière à finir décide. Avec $t(P) = 0$ et $t(R) = 2$ : $t(S) = \max(0 + 1, 2 + 3) = 5$.

<details><summary>Essaie : U a besoin de S (t = 5, 4 jours) et de T (t = 2, 2 jours). Donne t(U).</summary>

$\max(5 + 4, 2 + 2) = \max(9, 4) = 9$. U attend S, la plus lente des deux.

</details>

### Étape 4 : la fin du projet

Les dernières flèches arrivent en $\omega$. $t(\omega)$ est le premier jour où tout le projet peut être fini. Ici U commence au jour 9 et dure 1 jour, donc $t(\omega) = 10$.

### Étape 5 : dates au plus tard, en remontant

La **date au plus tard** $T$ d'une tâche est le dernier jour où elle peut commencer sans mettre le projet en retard. Pose $T(\omega) = t(\omega)$. Puis remonte. Pour chaque tâche, regarde les flèches qui en partent, prends le **plus petit** $T$ à leurs pointes, et retire la durée de la tâche.

Avec $T(R) = 2$ et $T(T) = 7$, Q reçoit $T(Q) = \min(T(R), T(T)) - 2 = \min(2, 7) - 2 = 0$.

<details><summary>Essaie : P (1 jour) n'a qu'un successeur, S, avec T(S) = 5. Donne T(P).</summary>

$T(P) = 5 - 1 = 4$. P peut commencer jusqu'au jour 4 et être finie quand S doit commencer.

</details>

### Étape 6 : marges et chemin critique

La **marge totale** d'une tâche vaut $T - t$, les jours de retard possibles sans retarder la fin. P a $4 - 0 = 4$. Une tâche de marge totale 0 est **critique**. Les tâches critiques, de $\alpha$ à $\omega$, forment le **chemin critique**. Ici Q, R, S, U.

La **marge libre** est le retard qui ne gêne personne, pas même la tâche suivante : le plus petit $t$ parmi ses successeurs, moins $t$ de la tâche, moins sa durée. Pour T : $t(U) - t(T) - 2 = 9 - 2 - 2 = 5$.

<details><summary>Essaie : pourquoi une tâche de marge totale 0 est-elle dite critique ?</summary>

Elle n'a aucun jeu. Un jour de retard sur elle déplace ses successeurs, et au bout du compte la date de $\omega$, d'un jour.

</details>

### Méthode pour l'examen : ordonnancer un projet

1. Dessine le graphe MPM : un sommet par tâche, $\alpha$ et $\omega$, des arcs de l'antériorité vers la tâche qui portent la durée de l'antériorité.
2. Range les tâches dans un ordre où chacune vient après ses antériorités.
3. Vers l'avant : $t(\alpha) = 0$, puis $t(X) = \max(t(Y) + d(Y))$ sur les arcs qui arrivent en $X$. Lis $t(\omega)$.
4. Vers l'arrière : $T(\omega) = t(\omega)$, puis $T(X) = \min T(Y) - d(X)$ sur les arcs qui partent de $X$.
5. Tableau : $t$, $T$, marge totale $T - t$, marge libre $\min t(\text{successeurs}) - t - d$.
6. Chemin critique : les tâches de marge totale 0. Vérifie que sa longueur vaut $t(\omega)$.

### Exercice type examen, résolu lentement

**Exercice.** Un projet a les tâches A (4 jours), B (3), C (2, après A), D (5, après A et B), E (3, après C), F (2, après D), G (4, après E et F). Trouve la durée du projet, les marges et le chemin critique.

**1. Graphe.** $\alpha \to A$ et $\alpha \to B$ avec 0. $A \to C$ et $A \to D$ avec 4. $B \to D$ avec 3. $C \to E$ avec 2. $D \to F$ avec 5. $E \to G$ avec 3. $F \to G$ avec 2. $G \to \omega$ avec 4. C'est le graphe dessiné plus haut dans la leçon.

**2. Ordre.** A, B, C, D, E, F, G. Chaque tâche vient après ses antériorités.

**3. Vers l'avant.**

- $t(A) = t(B) = 0$, car elles partent de $\alpha$ avec 0.
- $t(C) = t(A) + 4 = 4$.
- $t(D) = \max(t(A) + 4, t(B) + 3) = \max(4, 3) = 4$.
- $t(E) = t(C) + 2 = 6$ et $t(F) = t(D) + 5 = 9$.
- $t(G) = \max(t(E) + 3, t(F) + 2) = \max(9, 11) = 11$.
- $t(\omega) = 11 + 4 = 15$. Le projet demande 15 jours.

**4. Vers l'arrière.**

- $T(G) = 15 - 4 = 11$.
- $T(F) = 11 - 2 = 9$ et $T(E) = 11 - 3 = 8$.
- $T(D) = 9 - 5 = 4$ et $T(C) = 8 - 2 = 6$.
- $T(B) = T(D) - 3 = 1$.
- $T(A) = \min(T(C), T(D)) - 4 = \min(6, 4) - 4 = 0$.

**5. Marges.** Totales : A 0, B 1, C 2, D 0, E 2, F 0, G 0. Libres : B $4 - 0 - 3 = 1$, C $6 - 4 - 2 = 0$, E $11 - 6 - 3 = 2$, et 0 pour les tâches critiques.

**6. Chemin critique.** A, D, F, G, avec $4 + 5 + 2 + 4 = 15 = t(\omega)$. La vérification marche.

### À retenir

- MPM : les tâches sont des sommets, l'arc $X \to Y$ porte la durée de $X$.
- Vers l'avant avec le max : dates au plus tôt. $t(\omega)$ est la durée du projet.
- Vers l'arrière avec le min : dates au plus tard.
- Marge totale $= T - t$. Marge 0 veut dire critique.
- Le chemin critique est un plus long chemin de $\alpha$ à $\omega$.

## Key points

- Un projet est un ensemble de tâches avec des durées et des antériorités. Son graphe n'a pas de circuit.
- Dans le graphe MPM chaque tâche est un sommet, et l'arc $X \to Y$ porte la durée de $X$. $\alpha$ et $\omega$ marquent le début et la fin.
- Date au plus tôt : $t(X) = \max(t(Y) + d(Y))$ sur les antériorités, dans l'ordre topologique. $t(\omega)$ est la durée minimale du projet.
- Date au plus tard : $T(X) = \min T(Y) - d(X)$ sur les successeurs, en remontant depuis $T(\omega) = t(\omega)$.
- Marge totale $T - t$ : le retard permis sans retarder le projet. Marge libre : le retard qui ne retarde aucune autre tâche.
- Les tâches critiques ont une marge totale de 0. Elles forment le chemin critique, un plus long chemin de $\alpha$ à $\omega$.

## Cards

Q: Dans le graphe MPM, que porte l'arc $X \to Y$ ?
A: La durée de $X$ : $Y$ peut commencer $d(X)$ après le début de $X$.

Q: Comment calcule-t-on la date au plus tôt d'une tâche ?
A: $t(X) = \max(t(Y) + d(Y))$ sur ses antériorités $Y$, en partant de $t(\alpha) = 0$, dans l'ordre topologique.

Q: Comment calcule-t-on la date au plus tard d'une tâche ?
A: $T(X) = \min T(Y) - d(X)$ sur ses successeurs $Y$, en remontant depuis $T(\omega) = t(\omega)$.

Q: Qu'est-ce que la marge totale d'une tâche, et quand une tâche est-elle critique ?
A: Marge totale $= T - t$, le retard permis sans retarder la fin. Une tâche est critique quand sa marge totale vaut 0.

Q: Quelle différence entre marge totale et marge libre ?
A: La marge totale protège la fin du projet. La marge libre est le retard qui ne retarde aucune autre tâche.

Q: Pourquoi la durée d'un projet est-elle un plus long chemin, et pas un plus court ?
A: Une tâche attend son antériorité la plus lente, donc chaque date prend le max. Le projet dure autant que sa plus longue chaîne de tâches.

## Quiz

### Une tâche a besoin de X (plus tôt 2, 3 jours) et de Y (plus tôt 4, 2 jours). Quelle est sa date au plus tôt ?
- [ ] 5
- [x] 6
- [ ] 4
> $\max(2 + 3, 4 + 2) = \max(5, 6) = 6$.

### Une tâche a une date au plus tôt de 4 et au plus tard de 6. Quelle est sa marge totale ?
- [ ] 0, elle est critique
- [x] 2
- [ ] 10
> Marge totale $= T - t = 6 - 4 = 2$.

### Dans le graphe MPM, l'arc $C \to E$ porte :
- [x] La durée de C
- [ ] La durée de E
- [ ] La date au plus tôt de E
> L'arc porte la durée de la tâche qui doit finir d'abord.

### Une tâche du chemin critique prend 2 jours de retard. Que se passe-t-il ?
- [ ] Rien, elle a une marge
- [x] Le projet finit 2 jours plus tard
- [ ] Seuls ses successeurs sont retardés
> Une tâche critique a une marge de 0, donc son retard déplace la fin du projet.

## Practice

1. Une tâche a une marge totale de 3 jours. Elle prend 5 jours de retard. De combien le projet finit-il plus tard ?
   <details><summary>Solution</summary>

   De $5 - 3 = 2$ jours. Les 3 premiers jours de retard consomment la marge, les 2 autres déplacent la fin.

   </details>

2. Type examen. Tâches A (2 jours), B (4), C (3, après A), D (1, après A et B), F (3, après B), E (2, après C et D). Trouve la durée du projet et les tâches critiques.
   <details><summary>Solution</summary>

   **Vers l'avant.** $t(A) = t(B) = 0$. $t(C) = 0 + 2 = 2$. $t(D) = \max(0 + 2, 0 + 4) = 4$. $t(F) = 0 + 4 = 4$. $t(E) = \max(2 + 3, 4 + 1) = 5$. La fin : $\max(t(E) + 2, t(F) + 3) = \max(7, 7) = 7$ jours.

   **Vers l'arrière.** $T(E) = 7 - 2 = 5$ et $T(F) = 7 - 3 = 4$. $T(C) = 5 - 3 = 2$ et $T(D) = 5 - 1 = 4$. $T(A) = \min(T(C), T(D)) - 2 = \min(2, 4) - 2 = 0$. $T(B) = \min(T(D), T(F)) - 4 = 0$.

   **Réponse.** Chaque tâche a $t = T$, donc toutes les tâches sont critiques. Il y a trois chemins critiques, tous de 7 jours : A, C, E ($2 + 3 + 2$), B, D, E ($4 + 1 + 2$) et B, F ($4 + 3$).

   </details>

3. Dans le projet de la leçon (A à G, 15 jours), C dure 3 jours au lieu de 2. La fin bouge-t-elle ? Et si C dure 5 jours ?
   <details><summary>Solution</summary>

   C a une marge totale de 2. Avec 3 jours, C prend 1 jour de retard, ce qui tient dans la marge : le projet finit toujours au jour 15. E commence maintenant au jour 7 au lieu de 6, car C n'avait pas de marge libre.

   Avec 5 jours, C prend 3 jours de retard, un de plus que sa marge. Le projet finit au jour 16, et C devient critique : le nouveau chemin critique est A, C, E, G, avec $4 + 5 + 3 + 4 = 16$.

   </details>

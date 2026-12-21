---
id: normal-law
title: La loi normale
lang: fr
---

## Learn

La loi normale (gaussienne) modélise tout ce qui est la somme de nombreux petits effets : des temps de trajet, des notes, des erreurs de mesure. À l'examen final de 2025, elle valait 11 points sur 20. Chaque question utilise le même geste : **centrer-réduire, puis lire la table**.

### Définition

$X \sim \mathcal{N}(m, \sigma^2)$, avec $m \in \mathbb{R}$ et $\sigma > 0$, quand sa densité est :

$$
f(x) = \frac{1}{\sqrt{2\pi\sigma^2}} \exp\left[-\frac{1}{2}\left(\frac{x - m}{\sigma}\right)^2\right]
$$

Alors $E(X) = m$ et $V(X) = \sigma^2$. Les preuves utilisent le changement de variable $y = \frac{x - m}{\sigma}$ et $\int_{\mathbb{R}} e^{-y^2/2}\,dy = \sqrt{2\pi}$.

Attention à la notation : le second paramètre est la **variance**. $\mathcal{N}(13, 3^2)$ a un écart-type de 3.

### La loi normale centrée réduite

$\mathcal{N}(0, 1)$ est la *loi normale centrée réduite*. Sa fonction de répartition se note $\Phi$ :

$$
\Phi(t) = P(U \le t) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{t} e^{-x^2/2}\,dx
$$

Il n'y a pas de formule pour $\Phi$ ; on la lit dans la table. Deux faits permettent à la table de couvrir tous les cas :

- **Symétrie :** $\Phi(-t) = 1 - \Phi(t)$. La table ne liste que $t \ge 0$.
- **Fractiles :** $\Phi$ est continue et strictement croissante, donc elle a une réciproque $\Phi^{-1}$ (le *fractile*). Pour $\alpha < 0.5$, $\Phi^{-1}(\alpha) = -\Phi^{-1}(1 - \alpha)$.

<figure class="fig">
<svg viewBox="0 0 340 200" role="img" aria-label="Cloche centrée réduite, queue à gauche de moins 1 et queue à droite de 1 coloriées ; elles sont symétriques">
<path class="f-line" d="M10,150 H330"/>
<polygon class="f-y" points="5,150 5,148.7 8.7,148.4 12.3,148 16,147.6 19.7,147.1 23.3,146.6 27,145.9 30.7,145.2 34.3,144.3 38,143.3 41.7,142.1 45.3,140.8 49,139.4 52.7,137.7 56.3,135.9 60,133.8 63.7,131.5 67.3,129 71,126.3 74.7,123.4 78.3,120.2 82,116.7 85.7,113.1 89.3,109.2 93,105.1 96.7,100.8 100.3,96.3 104,91.7 107.7,87 111.3,82.2 115,77.4 115,150"/>
<polygon class="f-y" points="225,150 225,77.4 228.7,82.2 232.3,87 236,91.7 239.7,96.3 243.3,100.8 247,105.1 250.7,109.2 254.3,113.1 258,116.7 261.7,120.2 265.3,123.4 269,126.3 272.7,129 276.3,131.5 280,133.8 283.7,135.9 287.3,137.7 291,139.4 294.7,140.8 298.3,142.1 302,143.3 305.7,144.3 309.3,145.2 313,145.9 316.7,146.6 320.3,147.1 324,147.6 327.7,148 331.3,148.4 335,148.7 335,150"/>
<polyline class="f-rule" points="7.8,148.5 11.4,148.1 15,147.7 18.6,147.3 22.2,146.8 25.8,146.2 29.4,145.4 33,144.6 36.6,143.7 40.2,142.6 43.8,141.4 47.4,140 51,138.5 54.6,136.7 58.2,134.8 61.8,132.7 65.4,130.4 69,127.8 72.6,125 76.3,122 79.9,118.8 83.5,115.3 87.1,111.6 90.7,107.7 94.3,103.6 97.9,99.3 101.5,94.9 105.1,90.3 108.7,85.7 112.3,81 115.9,76.2 119.5,71.5 123.1,66.8 126.7,62.2 130.3,57.7 133.9,53.5 137.5,49.4 141.2,45.7 144.8,42.3 148.4,39.2 152,36.6 155.6,34.4 159.2,32.6 162.8,31.3 166.4,30.6 170,30.3 173.6,30.6 177.2,31.3 180.8,32.6 184.4,34.4 188,36.6 191.6,39.2 195.2,42.3 198.8,45.7 202.4,49.4 206.1,53.5 209.7,57.7 213.3,62.2 216.9,66.8 220.5,71.5 224.1,76.2 227.7,81 231.3,85.7 234.9,90.3 238.5,94.9 242.1,99.3 245.7,103.6 249.3,107.7 252.9,111.6 256.5,115.3 260.1,118.8 263.7,122 267.3,125 271,127.8 274.6,130.4 278.2,132.7 281.8,134.8 285.4,136.7 289,138.5 292.6,140 296.2,141.4 299.8,142.6 303.4,143.7 307,144.6 310.6,145.4 314.2,146.2 317.8,146.8 321.4,147.3 325,147.7 328.6,148.1 332.2,148.5"/>
<path class="f-line f-dash" d="M170,150 V30.3"/>
<text class="f-s" x="115" y="170">−1</text><text class="f-s" x="170" y="170">0</text><text class="f-s" x="225" y="170">1</text>
<path class="f-line" d="M82.0,138 L49,90"/><path class="f-line" d="M258.0,138 L291.0,90"/>
<text class="f-m f-halo" x="43.5" y="84">Φ(−1)</text>
<text class="f-m f-halo" x="296.5" y="84">1 − Φ(1)</text>
<text class="f-xs" x="170" y="192">chaque queue : 0,1587</text>
</svg>
</figure>

<p class="caption">Les deux queues jaunes sont symétriques. Celle de gauche est Φ(−1), celle de droite est 1 − Φ(1), donc les deux valent 1 − 0,8413 = 0,1587.</p>

Les valeurs que tu utiliseras sans cesse :

| $\Phi(1)$ | $\Phi(1.645)$ | $\Phi(1.96)$ | $\Phi^{-1}(0.90)$ | $\Phi^{-1}(0.95)$ | $\Phi^{-1}(0.975)$ |
| --- | --- | --- | --- | --- | --- |
| 0.8413 | 0.95 | 0.975 | 1.2816 | 1.6449 | 1.96 |

### Centrer-réduire

La loi normale est stable par transformation affine : si $X \sim \mathcal{N}(m, \sigma^2)$ et $a \neq 0$, alors $aX + b \sim \mathcal{N}(am + b, (a\sigma)^2)$. Avec $a = \frac{1}{\sigma}$ et $b = -\frac{m}{\sigma}$ :

$$
\frac{X - m}{\sigma} \sim \mathcal{N}(0, 1)
\qquad\text{donc}\qquad
P(X \le t) = \Phi\left(\frac{t - m}{\sigma}\right)
$$

<visual name="bell-area"></visual>

### Exemple complet (du cours)

$X \sim \mathcal{N}(101, 1.5^2)$.

1. $P(X < 100) = \Phi\left(\frac{100 - 101}{1.5}\right) = \Phi(-0.67) = 1 - \Phi(0.67) \approx 0.25$.
2. $P(X > 103) = 1 - \Phi\left(\frac{2}{1.5}\right) = 1 - \Phi(1.33) \approx 0.0918$.
3. Trouver $m$ (avec $\sigma = 1.5$) pour que $P(X \ge 99) \ge 0.95$ :

$$
1 - \Phi\left(\frac{99 - m}{1.5}\right) \ge 0.95 \iff \frac{99 - m}{1.5} \le \Phi^{-1}(0.05) = -1.6449 \iff m \ge 101.47
$$

### Sommes de variables normales indépendantes

Si $X \sim \mathcal{N}(m_1, \sigma_1^2)$ et $Y \sim \mathcal{N}(m_2, \sigma_2^2)$ sont **indépendantes**, alors :

$$
aX + bY \sim \mathcal{N}\left(a m_1 + b m_2,\ a^2\sigma_1^2 + b^2\sigma_2^2\right)
$$

Les moyennes se combinent comme $E$, les variances comme $V$ pour des variables indépendantes.

**Exemple (examen 2025, ex. 3).** $X \sim \mathcal{N}(7, 1)$ et $Y \sim \mathcal{N}(6, 3)$, indépendantes : $X + Y \sim \mathcal{N}(13, 4)$.

### Entre deux bornes

Pour une probabilité entre deux valeurs, on soustrait deux lectures de la table :

$$
P(a < X < b) = \Phi\left(\frac{b - m}{\sigma}\right) - \Phi\left(\frac{a - m}{\sigma}\right)
$$

Avec $X \sim \mathcal{N}(50, 10^2)$ : $P(40 < X < 65) = \Phi(1.5) - \Phi(-1) = 0.9332 - 0.1587 = 0.7745$.

### Trouver une inconnue à partir d'une probabilité

Certaines questions donnent la probabilité et demandent une borne, une moyenne ou une variance. On lit la table à l'envers pour avoir $z = \Phi^{-1}(\alpha)$, puis on résout $\frac{t - m}{\sigma} = z$.

- **Une borne $t$ :** $t = m + z\sigma$. À l'examen 2025, $t = 13 + 1.2816 \times 3 \approx 16.84$ minutes.
- **Une moyenne $m$ :** voir l'exemple complet plus haut.
- **Une variance :** à l'examen 2025, $T \sim \mathcal{N}(13, 1 + \sigma^2)$ et $P(T > 9.5) = 0.95$. Donc $\frac{3.5}{\sqrt{1 + \sigma^2}} = 1.645$, ce qui donne $1 + \sigma^2 \approx 4.53$ et $\sigma^2 \approx 3.53$.

### Plusieurs événements indépendants

L'examen 2025 mélangeait aussi lois normales et règles sur les événements. Chaque loi normale donne la probabilité d'un événement. Les règles habituelles les combinent ensuite.

- **Les deux arrivent :** on multiplie, car les trajets sont indépendants. La secrétaire est à l'heure si le train est à l'heure **et** si le bus est assez rapide : $\Phi(1) \times \Phi(1) \approx 0.7078$.
- **Au moins un arrive :** on passe par le contraire. « Au moins un à l'heure » est le contraire de « les deux en retard » : $1 - 0.2514 \times 0.2922 \approx 0.9265$.

<details><summary>Vérifie-toi : deux trajets indépendants sont à l'heure avec les probabilités 0.75 et 0.6. Quelle est la probabilité qu'au moins un soit à l'heure ?</summary>

Les deux en retard : $0.25 \times 0.4 = 0.1$. Donc au moins un à l'heure : $1 - 0.1 = 0.9$.

</details>

### Le théorème central limite

Soient $X_1, \dots, X_n$ indépendantes de même loi, d'espérance $m$ et de variance $\sigma^2$. Soit $S_n = \frac{1}{n}\sum X_i$, donc $E(S_n) = m$ et $V(S_n) = \frac{\sigma^2}{n}$. Alors, pour tout $t$ :

$$
P\left(\frac{S_n - m}{\sigma / \sqrt{n}} \le t\right) \xrightarrow[n \to \infty]{} \Phi(t)
$$

Une moyenne de nombreux morceaux indépendants est approximativement normale, quelle que soit la loi de chaque morceau. C'est pour cela que la loi normale apparaît partout.

<details><summary>Vérifie-toi : X ~ N(20, 4²). Que vaut P(X ≤ 24) ?</summary>

$\Phi\left(\frac{24 - 20}{4}\right) = \Phi(1) \approx 0.8413$.

</details>

### Erreurs fréquentes

- **Diviser par la variance au lieu de l'écart-type.** Dans $\mathcal{N}(16, 4)$, on divise par 2.
- **Chercher une valeur négative dans la table.** Elle n'en a pas. Utilise $\Phi(-t) = 1 - \Phi(t)$.
- **Additionner les écarts-types.** On additionne les **variances**, et seulement pour des variables indépendantes.
- **Oublier le « 1 − » pour « plus que ».** La table donne $P(X \le t)$. Pour $P(X > t)$, prends $1 - \Phi(z)$.
- **Additionner les probabilités pour « au moins un ».** Passe par le contraire : $1 - P(\text{tous échouent})$.

### En une phrase

Transforme chaque borne en $z = \frac{t - m}{\sigma}$, lis $\Phi(z)$ dans la table, et pour une somme de lois normales indépendantes additionne les moyennes et les variances.

## Learn (beginner)

### Ce que tu sauras faire

- Calculer la probabilité qu'une grandeur normale soit en dessous, au-dessus ou entre deux bornes.
- Trouver une borne, une moyenne ou une variance à partir d'une probabilité donnée.
- Trouver la loi d'une somme de deux grandeurs normales indépendantes.
- Combiner deux événements indépendants : « les deux » et « au moins un ».

### Étape 0 : les maths qu'il te faut ici

- $\sigma$ est la racine du deuxième nombre : $\mathcal{N}(13, 9)$ a $\sigma = \sqrt 9 = 3$.
- Pour centrer-réduire, on enlève la moyenne puis on divise par $\sigma$ : $z = \frac{t - m}{\sigma}$.
- Arrondis $z$ à deux décimales avant de lire la table : $\frac{2}{3} = 0.666\ldots \approx 0.67$.
- Deux équations, deux inconnues : soustrais l'une de l'autre pour faire disparaître $m$.

<details><summary>Essaie : résous 3 − m = 0.13σ et 7 − m = 2.13σ.</summary>

On soustrait la première de la deuxième : $4 = 2\sigma$, donc $\sigma = 2$. Puis $m = 3 - 0.13 \times 2 = 2.74$.

</details>

### Étape 1 : la cloche

Mesure la durée du même trajet en bus chaque jour pendant un an. La plupart des jours, il prend environ 13 minutes. Certains jours 11 ou 15. Très rarement 5 ou 21. Dessine combien de fois chaque durée apparaît et tu obtiens une **cloche**.

Cette cloche, c'est la loi normale. Deux nombres la décrivent :

- $m$, le milieu de la cloche (la moyenne) ;
- $\sigma$, sa largeur (l'écart-type).

On écrit $\mathcal{N}(m, \sigma^2)$. Attention : le second nombre est $\sigma^2$, le carré. $\mathcal{N}(13, 9)$ veut dire un écart-type de 3.

<details><summary>Essaie : X ~ N(16, 4). Quels sont la moyenne et l'écart-type ?</summary>

La moyenne est 16. Le second nombre est la variance 4, donc l'écart-type vaut $\sqrt{4} = 2$.

</details>

### Étape 2 : les probabilités sont des aires sous la cloche

Comme pour toute densité, les probabilités sont des aires. « En retard » veut dire que le trajet dure plus que le temps dont tu disposes. C'est l'aire à droite de ta borne.

Joue avec. Déplace la borne et regarde l'aire rose grandir et rétrécir.

<visual name="bell-area"></visual>

<details><summary>Essaie : l'aire totale sous la cloche vaut 1. Que vaut l'aire à gauche du milieu ?</summary>

Une moitié. La cloche est symétrique autour de $m$, donc $P(X \le m) = 0.5$.

</details>

### Étape 3 : une seule table pour toutes les cloches

Chaque cloche d'examen a ses propres $m$ et $\sigma$. Mais il n'y a qu'une table : celle de $\mathcal{N}(0, 1)$, la cloche centrée en 0 d'écart-type 1. Ses aires s'écrivent $\Phi(t) = P(U \le t)$.

L'astuce est de transformer ta cloche en celle-là. Demande-toi : **à combien d'écarts-types du milieu se trouve ma borne ?**

$$
z = \frac{\text{borne} - m}{\sigma}
$$

Alors $P(X \le \text{borne}) = \Phi(z)$.

<details><summary>Essaie : X ~ N(20, 4²). À combien d'écarts-types du milieu se trouve 28 ?</summary>

$z = \frac{28 - 20}{4} = 2$. Donc $P(X \le 28) = \Phi(2) \approx 0.9772$.

</details>

### Étape 4 : un exemple complet

Un trajet dure $\mathcal{N}(13, 3^2)$ minutes. Tu pars à 8h45 et tu dois arriver avant 9h00 : tu as 15 minutes. Probabilité d'être en retard ?

1. Écart-type : $\sigma = 3$.
2. Où est 15 ? $z = \frac{15 - 13}{3} \approx 0.67$ écarts-types.
3. À l'heure : $\Phi(0.67) \approx 0.7486$ (dans la table).
4. En retard, c'est le reste : $1 - 0.7486 = 0.2514$, environ 25 %.

<figure class="fig">
<svg viewBox="0 0 340 195" role="img" aria-label="Cloche de N(13, 3 au carré), aire après 15 minutes coloriée ; sous l’échelle des x, l’échelle des z où 15 tombe à 0,67">
<path class="f-line" d="M10,140 H330"/>
<polygon class="f-y" points="203.3,140 203.3,51.9 206.4,55.6 209.4,59.4 212.5,63.3 215.5,67.3 218.5,71.3 221.6,75.4 224.6,79.4 227.7,83.4 230.7,87.4 233.8,91.2 236.8,94.9 239.8,98.5 242.9,102 245.9,105.3 249,108.4 252,111.3 255,114.1 258.1,116.7 261.1,119.1 264.2,121.3 267.2,123.4 270.2,125.3 273.3,127 276.3,128.5 279.4,129.9 282.4,131.2 285.5,132.4 288.5,133.4 291.5,134.3 294.6,135.1 297.6,135.8 300.7,136.4 303.7,136.9 306.8,137.4 309.8,137.8 312.8,138.1 315.9,138.4 318.9,138.7 322,138.9 325,139.1 325,140"/>
<polyline class="f-rule" points="15,139.1 18.4,138.9 21.9,138.6 25.3,138.3 28.8,138 32.2,137.5 35.7,137 39.1,136.4 42.6,135.7 46,134.9 49.4,134 52.9,132.9 56.3,131.7 59.8,130.3 63.2,128.8 66.7,127 70.1,125 73.6,122.9 77,120.5 80.4,117.9 83.9,115 87.3,112 90.8,108.6 94.2,105.1 97.7,101.4 101.1,97.4 104.6,93.3 108,89 111.4,84.6 114.9,80.1 118.3,75.5 121.8,70.9 125.2,66.3 128.7,61.8 132.1,57.5 135.6,53.2 139,49.2 142.4,45.5 145.9,42.1 149.3,39 152.8,36.3 156.2,34.1 159.7,32.3 163.1,31 166.6,30.3 170,30 173.4,30.3 176.9,31 180.3,32.3 183.8,34.1 187.2,36.3 190.7,39 194.1,42.1 197.6,45.5 201,49.2 204.4,53.2 207.9,57.5 211.3,61.8 214.8,66.3 218.2,70.9 221.7,75.5 225.1,80.1 228.6,84.6 232,89 235.4,93.3 238.9,97.4 242.3,101.4 245.8,105.1 249.2,108.6 252.7,112 256.1,115 259.6,117.9 263,120.5 266.4,122.9 269.9,125 273.3,127 276.8,128.8 280.2,130.3 283.7,131.7 287.1,132.9 290.6,134 294,134.9 297.4,135.7 300.9,136.4 304.3,137 307.8,137.5 311.2,138 314.7,138.3 318.1,138.6 321.6,138.9 325,139.1"/>
<path class="f-line f-dash" d="M170,140 V30"/>
<path class="f-line-r" d="M203.3,144 V45.9"/>
<text class="f-s" x="70" y="160">7</text><text class="f-s" x="120" y="160">10</text><text class="f-s" x="170" y="160">13</text><text class="f-s" x="270" y="160">19</text><text class="f-s f-b" x="203.3" y="160">15</text>
<text class="f-acc f-m" x="70" y="182">−2</text><text class="f-acc f-m" x="120" y="182">−1</text><text class="f-acc f-m" x="170" y="182">0</text><text class="f-acc f-m" x="270" y="182">2</text><text class="f-acc f-m f-b" x="203.3" y="182">0,67</text>
<text class="f-s f-l" x="4" y="160">x</text><text class="f-acc f-m f-l" x="4" y="182">z</text>
<path class="f-line" d="M226.7,126.8 L241.7,82.8"/>
<text class="f-m f-l f-halo" x="235" y="54.2">en retard</text>
<text class="f-m f-l f-halo" x="235" y="72.2">1 − Φ(0,67)</text>
</svg>
</figure>

<p class="caption">Même cloche, deux règles. Sur la règle des x la limite est 15 minutes. Sur la règle des z elle tombe à 0,67, donc l’aire jaune (en retard) vaut 1 − Φ(0,67) = 0,2514.</p>

C'est l'exercice 4 de l'examen 2025, et la question 1 de l'exercice 8 de la Série 3 de cette année.

<details><summary>Essaie : les notes suivent N(12, 2²). Probabilité d'avoir plus de 14 ?</summary>

$z = \frac{14 - 12}{2} = 1$, donc $1 - \Phi(1) \approx 0.1587$, environ 16 %.

</details>

### Étape 5 : z négatif ? Retourne-le

La table ne montre que des $z$ positifs. La cloche est symétrique, donc l'aire à gauche de $-z$ vaut l'aire à droite de $+z$ :

$$
\Phi(-z) = 1 - \Phi(z)
$$

<figure class="fig">
<svg viewBox="0 0 340 200" role="img" aria-label="Cloche centrée réduite, queue à gauche de moins 1 et queue à droite de 1 coloriées ; elles sont symétriques">
<path class="f-line" d="M10,150 H330"/>
<polygon class="f-y" points="5,150 5,148.7 8.7,148.4 12.3,148 16,147.6 19.7,147.1 23.3,146.6 27,145.9 30.7,145.2 34.3,144.3 38,143.3 41.7,142.1 45.3,140.8 49,139.4 52.7,137.7 56.3,135.9 60,133.8 63.7,131.5 67.3,129 71,126.3 74.7,123.4 78.3,120.2 82,116.7 85.7,113.1 89.3,109.2 93,105.1 96.7,100.8 100.3,96.3 104,91.7 107.7,87 111.3,82.2 115,77.4 115,150"/>
<polygon class="f-y" points="225,150 225,77.4 228.7,82.2 232.3,87 236,91.7 239.7,96.3 243.3,100.8 247,105.1 250.7,109.2 254.3,113.1 258,116.7 261.7,120.2 265.3,123.4 269,126.3 272.7,129 276.3,131.5 280,133.8 283.7,135.9 287.3,137.7 291,139.4 294.7,140.8 298.3,142.1 302,143.3 305.7,144.3 309.3,145.2 313,145.9 316.7,146.6 320.3,147.1 324,147.6 327.7,148 331.3,148.4 335,148.7 335,150"/>
<polyline class="f-rule" points="7.8,148.5 11.4,148.1 15,147.7 18.6,147.3 22.2,146.8 25.8,146.2 29.4,145.4 33,144.6 36.6,143.7 40.2,142.6 43.8,141.4 47.4,140 51,138.5 54.6,136.7 58.2,134.8 61.8,132.7 65.4,130.4 69,127.8 72.6,125 76.3,122 79.9,118.8 83.5,115.3 87.1,111.6 90.7,107.7 94.3,103.6 97.9,99.3 101.5,94.9 105.1,90.3 108.7,85.7 112.3,81 115.9,76.2 119.5,71.5 123.1,66.8 126.7,62.2 130.3,57.7 133.9,53.5 137.5,49.4 141.2,45.7 144.8,42.3 148.4,39.2 152,36.6 155.6,34.4 159.2,32.6 162.8,31.3 166.4,30.6 170,30.3 173.6,30.6 177.2,31.3 180.8,32.6 184.4,34.4 188,36.6 191.6,39.2 195.2,42.3 198.8,45.7 202.4,49.4 206.1,53.5 209.7,57.7 213.3,62.2 216.9,66.8 220.5,71.5 224.1,76.2 227.7,81 231.3,85.7 234.9,90.3 238.5,94.9 242.1,99.3 245.7,103.6 249.3,107.7 252.9,111.6 256.5,115.3 260.1,118.8 263.7,122 267.3,125 271,127.8 274.6,130.4 278.2,132.7 281.8,134.8 285.4,136.7 289,138.5 292.6,140 296.2,141.4 299.8,142.6 303.4,143.7 307,144.6 310.6,145.4 314.2,146.2 317.8,146.8 321.4,147.3 325,147.7 328.6,148.1 332.2,148.5"/>
<path class="f-line f-dash" d="M170,150 V30.3"/>
<text class="f-s" x="115" y="170">−1</text><text class="f-s" x="170" y="170">0</text><text class="f-s" x="225" y="170">1</text>
<path class="f-line" d="M82.0,138 L49,90"/><path class="f-line" d="M258.0,138 L291.0,90"/>
<text class="f-m f-halo" x="43.5" y="84">Φ(−1)</text>
<text class="f-m f-halo" x="296.5" y="84">1 − Φ(1)</text>
<text class="f-xs" x="170" y="192">chaque queue : 0,1587</text>
</svg>
</figure>

<p class="caption">Les deux queues jaunes ont la même aire. C’est pour ça que la table n’a besoin que des z positifs.</p>

<details><summary>Essaie : que vaut Φ(−1) ?</summary>

$1 - \Phi(1) = 1 - 0.8413 = 0.1587$.

</details>

### Étape 6 : revenir en arrière, « avec 90 % de chance »

Parfois tu connais la probabilité et tu veux la borne. « À quelle heure doit-il partir pour être à l'heure 90 % du temps ? »

1. Trouve $z$ avec $\Phi(z) = 0.90$. La deuxième table donne $z = 1.2816$.
2. Défais le centrer-réduire : borne $= m + z\sigma = 13 + 1.2816 \times 3 \approx 16.84$ minutes.
3. Il doit partir environ 17 minutes avant 9h00, donc au plus tard à 8h43.

<details><summary>Essaie : X ~ N(100, 10²). Quelle valeur t donne P(X ≤ t) = 0.95 ?</summary>

$\Phi(z) = 0.95$ donne $z = 1.645$. Donc $t = 100 + 1.645 \times 10 = 116.45$.

</details>

### Étape 7 : deux trajets indépendants

Train puis bus, indépendants : le total est aussi normal. On additionne les moyennes, et on additionne les **variances** (pas les écarts-types).

$\mathcal{N}(16, 4) + \mathcal{N}(9, 1) = \mathcal{N}(25, 5)$, donc l'écart-type du total est $\sqrt{5}$.

Quand la question porte sur deux événements séparés, utilise les règles sur les événements. « Les deux » veut dire qu'on multiplie les probabilités. « Au moins un » veut dire 1 moins la probabilité que tous échouent.

<details><summary>Essaie : deux trajets indépendants sont chacun en retard avec la probabilité 0.2. Quelle est la probabilité qu'au moins un soit en retard ?</summary>

Les deux à l'heure : $0.8 \times 0.8 = 0.64$. Au moins un en retard : $1 - 0.64 = 0.36$.

</details>

### Erreurs des étudiants

- Diviser par $\sigma^2$ au lieu de $\sigma$.
- Additionner les écarts-types : $2 + 1 = 3$ est faux, c'est $\sqrt{4 + 1}$.
- Oublier le « 1 − » quand la question dit « plus que » ou « en retard ».

### Méthode pour l'examen : une probabilité avec une loi normale

1. Écris $m$ et $\sigma$. Si la loi est $\mathcal{N}(m, v)$, alors $\sigma = \sqrt{v}$.
2. Écris l'événement avec la borne : « en retard » c'est $X > t$, « à l'heure » c'est $X \le t$.
3. Calcule $z = \frac{t - m}{\sigma}$, arrondi à 2 décimales.
4. Lis $\Phi(|z|)$ dans la table. Si $z < 0$, utilise $\Phi(z) = 1 - \Phi(-z)$.
5. Pour $X > t$, prends $1 - \Phi(z)$. Pour $a < X < b$, prends $\Phi(z_b) - \Phi(z_a)$.

### Méthode pour l'examen : trouver une inconnue à partir d'une probabilité

1. Traduis la phrase en $P(X \le t) = \alpha$. Si elle dit $P(X > t) = \alpha$, utilise $1 - \alpha$.
2. Lis $z = \Phi^{-1}(\alpha)$ dans la deuxième table. Si $\alpha < 0.5$, $z$ est négatif.
3. Écris $\frac{t - m}{\sigma} = z$ et résous pour l'inconnue $t$, $m$ ou $\sigma$.

### Méthode pour l'examen : lire la table de $\mathcal{N}(0, 1)$

1. **Dans le sens direct** ($z$ donné) : la ligne donne les unités et la première décimale, la colonne la deuxième décimale. $\Phi(1.62)$ : ligne 1,6, colonne 0,02, on lit 0,9474.
2. **$z$ négatif** : $\Phi(-z) = 1 - \Phi(z)$. Donc $P(X \ge -0.52) = \Phi(0.52) = 0.6985$.
3. **Entre deux bornes** : $P(-a < X < a) = 2\Phi(a) - 1$. Donc $P(-1 < X < 1) = 2 \times 0.8413 - 1 = 0.6826$.
4. **Dans le sens inverse** (probabilité donnée) : cherche la probabilité dans la table, lis ligne + colonne. Sous 0,5, cherche $1 -$ la probabilité et mets un moins : $\Phi(u) = 0.334$ donne $u \approx -0.43$.

### Méthode pour l'examen : trouver $m$ et $\sigma$ à partir de deux probabilités

1. Écris chaque phrase sous la forme $\Phi(\text{quelque chose}) = $ un nombre au-dessus de 0,5 si possible : $P(X \ge 7) = 0.0166$ devient $\Phi\left(\frac{7 - m}{\sigma}\right) = 0.9834$.
2. Lis chaque $z$ à l'envers dans la table : 0,5517 donne 0,13 ; 0,9834 donne 2,13.
3. Écris $\frac{a - m}{\sigma} = z_1$ et $\frac{b - m}{\sigma} = z_2$, puis multiplie par $\sigma$.
4. Soustrais pour avoir $\sigma$, puis remplace pour avoir $m$ (Série 3, exercice 7 : $\sigma = 2$, $m = 2.74$).

### Méthode pour l'examen : deux grandeurs indépendantes

1. **Leur somme :** $\mathcal{N}(m_1 + m_2, \sigma_1^2 + \sigma_2^2)$, puis la première méthode.
2. **Les deux événements :** multiplie les deux probabilités.
3. **Au moins un événement :** $1 - P(\text{le premier échoue}) \times P(\text{le second échoue})$.

### Exercice type examen, résolu lentement

**Exercice.** Un étudiant prend le bus, puis marche. La durée du bus $B \sim \mathcal{N}(20, 3^2)$ et celle de la marche $W \sim \mathcal{N}(8, 2^2)$, en minutes, sont indépendantes. Le cours commence à 8h30 et l'étudiant part à 8h00.

1. Donne la loi de la durée totale $T = B + W$.
2. Quelle est la probabilité d'être en retard ?
3. À quelle heure doit-il partir pour être à l'heure avec 95 % de chance ?
4. Les jours sont indépendants. Quelle est la probabilité d'être en retard au moins une fois en deux jours ?

**Question 1.** Les trajets sont des lois normales indépendantes, donc le total est normal. On additionne les moyennes : $20 + 8 = 28$. On additionne les variances : $9 + 4 = 13$. Donc $T \sim \mathcal{N}(28, 13)$, et l'écart-type vaut $\sqrt{13} \approx 3.606$.

**Question 2.** De 8h00 à 8h30, il y a 30 minutes. En retard veut dire $T > 30$. Alors $z = \frac{30 - 28}{3.606} \approx 0.55$. La table donne $\Phi(0.55) = 0.7088$. En retard : $1 - 0.7088 = 0.2912$, environ 29 %.

**Question 3.** On veut $P(T \le t) = 0.95$. La table donne $z = 1.6449$. Donc $t = 28 + 1.6449 \times 3.606 \approx 33.93$ minutes. Il doit partir 34 minutes avant 8h30, donc au plus tard à 7h56.

**Question 4.** À l'heure un jour : 0.7088. À l'heure les deux jours : $0.7088^2 \approx 0.5024$. En retard au moins une fois, c'est le contraire : $1 - 0.5024 = 0.4976$, environ 50 %.

### À retenir

- $\mathcal{N}(m, \sigma^2)$ : le second nombre est la variance. On divise par $\sigma$.
- $z = \frac{t - m}{\sigma}$, puis $P(X \le t) = \Phi(z)$.
- $\Phi(-z) = 1 - \Phi(z)$.
- À l'envers : $t = m + z\sigma$ avec $z = \Phi^{-1}(\alpha)$.
- Somme indépendante : on additionne les moyennes et les variances.
- Au moins un : $1 - P(\text{tous échouent})$.

## Key points

- $X \sim \mathcal{N}(m, \sigma^2)$ : $E(X) = m$, $V(X) = \sigma^2$.
- Centrer-réduire : $\frac{X - m}{\sigma} \sim \mathcal{N}(0,1)$, donc $P(X \le t) = \Phi\left(\frac{t-m}{\sigma}\right)$.
- $\Phi(-t) = 1 - \Phi(t)$ et $\Phi^{-1}(\alpha) = -\Phi^{-1}(1-\alpha)$.
- Indépendantes : $aX + bY \sim \mathcal{N}(am_1 + bm_2, a^2\sigma_1^2 + b^2\sigma_2^2)$.
- Théorème central limite : les moyennes de nombreux morceaux indépendants sont approximativement normales.
- Entre deux bornes : $P(a < X < b) = \Phi(z_b) - \Phi(z_a)$.
- À l'envers : $z = \Phi^{-1}(\alpha)$, puis on résout $\frac{t - m}{\sigma} = z$ pour l'inconnue.
- Événements indépendants : « les deux » se multiplient, « au moins un » vaut $1 - P(\text{tous échouent})$.

## Cards

Q: Comment centrer-réduire $X \sim \mathcal{N}(m, \sigma^2)$ ?
A: $\frac{X - m}{\sigma} \sim \mathcal{N}(0, 1)$

Q: $\Phi(-t)$ ?
A: $1 - \Phi(t)$

Q: $\Phi^{-1}(0.95)$ et $\Phi^{-1}(0.90)$ ?
A: 1.6449 et 1.2816

Q: $\Phi(1)$ ?
A: 0.8413

Q: X, Y normales indépendantes. Loi de $X + Y$ ?
A: $\mathcal{N}(m_1 + m_2, \sigma_1^2 + \sigma_2^2)$

Q: Loi de $aX + b$ quand $X \sim \mathcal{N}(m, \sigma^2)$ ?
A: $\mathcal{N}(am + b, a^2\sigma^2)$

loi normale centrée réduite :: la loi $\mathcal{N}(0, 1)$, de fonction de répartition $\Phi$

Q: Deux événements indépendants ont les probabilités $p_1$ et $p_2$. Probabilité qu'au moins un arrive ?
A: $1 - (1 - p_1)(1 - p_2)$

## Quiz

### $X \sim \mathcal{N}(16, 4)$. Que vaut $P(X > 18)$ ?
- [x] $1 - \Phi(1)$
- [ ] $1 - \Phi(0.5)$
- [ ] $\Phi(1)$
> $\sigma = 2$, donc $z = \frac{18 - 16}{2} = 1$ ; « plus que » donne $1 - \Phi$.

### $\Phi(-1.5)$ est égal à...
- [ ] $-\Phi(1.5)$
- [x] $1 - \Phi(1.5)$
- [ ] $\Phi(1.5)$
> Symétrie de la cloche.

### X ~ N(7, 1) et Y ~ N(6, 3) sont indépendantes. X + Y suit...
- [ ] N(13, 2)
- [x] N(13, 4)
- [ ] N(13, 16)
> On additionne les moyennes et on additionne les variances.

## Practice

1. $X \sim \mathcal{N}(50, 10^2)$. Trouve $P(40 < X < 65)$.
   <details><summary>Solution</summary>

   $\Phi(1.5) - \Phi(-1) = 0.9332 - (1 - 0.8413) = 0.7745$.

   </details>
2. Une machine remplit des bouteilles avec $\mathcal{N}(m, 2^2)$ ml. Trouve $m$ pour que seulement 5 % contiennent moins de 500 ml.
   <details><summary>Solution</summary>

   $\Phi\left(\frac{500 - m}{2}\right) = 0.05$, donc $\frac{500 - m}{2} = -1.6449$ et $m \approx 503.3$ ml.

   </details>
3. Type examen. Un trajet dure $\mathcal{N}(30, 4^2)$ minutes. (a) Quelle est la probabilité qu'il dure plus de 36 minutes ? (b) Quelle durée $t$ vérifie $P(X \le t) = 0.90$ ? (c) Deux trajets de ce type, sur des jours différents, sont indépendants. Quelle est la probabilité qu'au moins un dure plus de 36 minutes ?
   <details><summary>Solution</summary>

   (a) $z = \frac{36 - 30}{4} = 1.5$, donc $1 - \Phi(1.5) = 1 - 0.9332 = 0.0668$.

   (b) $t = 30 + 1.2816 \times 4 \approx 35.13$ minutes.

   (c) Les deux trajets durent au plus 36 minutes : $0.9332^2 \approx 0.8709$. Au moins un plus long : $1 - 0.8709 = 0.1291$.

   </details>

---
id: pr-s5-2026
subject: probability
type: past-exam
kind: td
year: 2026
session: Série 5
duration_min: 120
lang: fr
source: ISIMM Inf L2, Série N°5 "Estimation ponctuelle" 2026/2027, teacher Haifa Ben Fredj (questions from blur's photo of the printed sheet). Solutions written for this app, every formula checked with sympy and a simulation.
---

## Terms

estimation ponctuelle :: point estimation
n-échantillon :: sample of n independent copies
estimateur sans biais :: unbiased estimator
biais :: bias, E(T) − θ
risque quadratique :: quadratic risk (mean squared error)
vraisemblance :: likelihood
log-vraisemblance :: log-likelihood
estimateur du maximum de vraisemblance (EMV) :: maximum likelihood estimator (MLE)
fréquence empirique :: empirical frequency (share of successes)
choisissez-vous :: which do you choose

### Exercice 0.1 : loi de puissance sur ]0, θ]
topics: [point-estimation, continuous-random-variables, maths-toolkit]

Soit $X$ une variable aléatoire de fonction de répartition

$$
F_\theta(x) = \begin{cases} 0 & \text{si } x \in\, ]-\infty, 0], \\ \left(\frac{x}{\theta}\right)^{3/2} & \text{si } x \in\, ]0, \theta], \\ 1 & \text{si } x \in [\theta, +\infty[. \end{cases}
$$

1. Vérifier que $f_\theta(x) = \frac{3}{2}\theta^{-3/2}\sqrt{x}$ si $x \in\, ]0, \theta]$ et 0 sinon.
2. Calculer $E(X)$ et $V(X)$.

Soit $X_1, \dots, X_n$ un $n$-échantillon de même loi que $X$. On note $\bar X_n = \frac{1}{n}\sum_{i=1}^n X_i$.

3. Préciser $E(\bar X_n)$ et $V(\bar X_n)$.
4. En déduire un estimateur $T_n$ sans biais de $\theta$ dont on précisera son risque quadratique.
5. Montrer que $\hat\theta_n = \max(X_1, \dots, X_n)$ est l'estimateur du maximum de vraisemblance de $\theta$.
6. Donner une densité de $\hat\theta_n$.
7. Calculer $E(\hat\theta_n)$ et $V(\hat\theta_n)$. En déduire un estimateur $T'_n$ sans biais de $\theta$.
8. Montrer que $V(T'_n) = \frac{4}{3n(3n+4)}\theta^2$. Quel estimateur choisissez-vous entre $T_n$ et $T'_n$ ? Justifier votre réponse.

<details><summary>Solution</summary>

**1.** On $]0, \theta]$, $F_\theta(x) = \frac{x^{3/2}}{\theta^{3/2}}$. Differentiate (power rule, $\theta$ is a constant):

$$
\begin{aligned}
f_\theta(x) &= \frac{1}{\theta^{3/2}} \cdot \frac{3}{2}x^{1/2} \\
&= \frac{3}{2}\theta^{-3/2}\sqrt{x}.
\end{aligned}
$$

Outside $]0, \theta]$, $F$ is constant (0 or 1), so its derivative is 0. That is the density announced.

**2.** All integrals run from 0 to $\theta$. Use $x \cdot \sqrt x = x^{3/2}$ and $x^2\sqrt x = x^{5/2}$.

$$
\begin{aligned}
E(X) &= \frac{3}{2}\theta^{-3/2}\int_0^\theta x^{3/2}\,dx \\
&= \frac{3}{2}\theta^{-3/2}\left[\frac{x^{5/2}}{5/2}\right]_0^\theta \\
&= \frac{3}{2} \cdot \frac{2}{5} \cdot \theta^{-3/2}\theta^{5/2} \\
&= \frac{3}{5}\theta.
\end{aligned}
$$

$$
\begin{aligned}
E(X^2) &= \frac{3}{2}\theta^{-3/2}\int_0^\theta x^{5/2}\,dx \\
&= \frac{3}{2}\theta^{-3/2}\left[\frac{x^{7/2}}{7/2}\right]_0^\theta \\
&= \frac{3}{2} \cdot \frac{2}{7} \cdot \theta^{2} \\
&= \frac{3}{7}\theta^2.
\end{aligned}
$$

$$
\begin{aligned}
V(X) &= \frac{3}{7}\theta^2 - \frac{9}{25}\theta^2 \\
&= \frac{75 - 63}{175}\theta^2 \\
&= \frac{12}{175}\theta^2.
\end{aligned}
$$

**3.** Linearity and independence:

$$
\begin{aligned}
E(\bar X_n) &= E(X) \\
&= \frac{3}{5}\theta \\
V(\bar X_n) &= \frac{1}{n^2} \cdot n\,V(X) \\
&= \frac{V(X)}{n} \\
&= \frac{12\theta^2}{175\,n}.
\end{aligned}
$$

**4.** $E(\bar X_n) = \frac{3}{5}\theta$, so divide by $\frac{3}{5}$: $T_n = \frac{5}{3}\bar X_n$, and $E(T_n) = \frac{5}{3} \cdot \frac{3}{5}\theta = \theta$. Unbiased.

Risk = variance + bias², and the bias is 0:

$$
\begin{aligned}
R(T_n) &= V(T_n) \\
&= \left(\frac{5}{3}\right)^2 V(\bar X_n) \\
&= \frac{25}{9} \cdot \frac{12\theta^2}{175\,n} \\
&= \frac{300\,\theta^2}{1575\,n} \\
&= \frac{4\theta^2}{21\,n}.
\end{aligned}
$$

**5. Likelihood.** For observed values $x_1, \dots, x_n > 0$:

$$
\begin{aligned}
L(\theta) &= \prod_{i=1}^n \frac{3}{2}\theta^{-3/2}\sqrt{x_i}\,\mathbb{1}_{x_i \le \theta} \\
&= \left(\tfrac{3}{2}\right)^n \sqrt{x_1 \cdots x_n} \\
&\quad \times \theta^{-3n/2}\;\mathbb{1}_{\theta \ge \max x_i}.
\end{aligned}
$$

The product of the indicators is 1 only when **every** $x_i \le \theta$, that is $\theta \ge \max x_i$.

- If $\theta < \max x_i$: $L(\theta) = 0$.
- If $\theta \ge \max x_i$: $L(\theta) = C\,\theta^{-3n/2}$ with $C > 0$, which is **decreasing** in $\theta$ (negative power).

So $L$ is largest at the smallest allowed $\theta$, which is $\max x_i$. Hence $\hat\theta_n = \max(X_1, \dots, X_n)$. (Solving $\ell'(\theta) = -\frac{3n}{2\theta} = 0$ has no solution: here the maximum is at the jump of the indicator.)

<figure class="fig">
<svg viewBox="0 0 340 210" role="img" aria-label="Likelihood of theta for the data 0.7, 2.1 and 3.4: zero before 3.4, highest at 3.4, then decreasing">
<path class="f-line" d="M20,170 H305 M30,178 V25"/>
<polygon class="f-head" points="313,170 302,165 302,175"/>
<polygon class="f-head" points="30,17 25,28 35,28"/>
<text class="f-s f-l" x="309" y="190">θ</text>
<text class="f-s f-l" x="38" y="25">L(θ)</text>
<path class="f-line-r" d="M30,170 H166.0"/>
<polyline class="f-rule" points="166,40 168.6,50.8 171.3,60.5 173.9,69.2 176.6,77.1 179.2,84.3 181.8,90.8 184.5,96.7 187.1,102.1 189.8,107 192.4,111.5 195,115.6 197.7,119.3 200.3,122.8 203,125.9 205.6,128.8 208.2,131.5 210.9,134 213.5,136.2 216.2,138.3 218.8,140.3 221.4,142.1 224.1,143.8 226.7,145.3 229.4,146.7 232,148.1 234.6,149.3 237.3,150.5 239.9,151.6 242.6,152.6 245.2,153.5 247.8,154.4 250.5,155.2 253.1,156 255.8,156.7 258.4,157.4 261,158 263.7,158.6 266.3,159.2 269,159.7 271.6,160.2 274.2,160.7 276.9,161.1 279.5,161.5 282.2,161.9 284.8,162.3 287.4,162.6 290.1,163 292.7,163.3 295.4,163.6 298,163.9"/>
<path class="f-line f-dash" d="M166.0,170 V40"/>
<circle class="f-hol" cx="166.0" cy="170" r="4"/>
<circle class="f-y" cx="166.0" cy="40" r="7"/><circle class="f-ring" cx="166.0" cy="40" r="7"/>
<circle class="f-ink" cx="58" cy="184" r="3.5"/><circle class="f-ink" cx="114" cy="184" r="3.5"/><circle class="f-ink" cx="166" cy="184" r="3.5"/>
<text class="f-xs" x="58" y="200">0.7</text><text class="f-xs" x="114" y="200">2.1</text><text class="f-xs f-b" x="166" y="200">3.4</text>
<text class="f-xs f-l f-halo" x="34" y="160">L = 0: some xᵢ > θ</text>
<text class="f-xs f-l f-halo" x="206.0" y="115.4">decreasing</text>
<text class="f-m f-l f-halo" x="178.0" y="45">MLE = max xᵢ</text>
</svg>
</figure>

<p class="caption">Question 5 on example data 0.7, 2.1 and 3.4: the likelihood is 0 while θ is below a data point, then it decreases. Its top is at the largest observation.</p>

**6. Law of the max.** $\hat\theta_n \le t$ exactly when every $X_i \le t$. By independence, for $t \in [0, \theta]$:

$$
\begin{aligned}
F_{\hat\theta_n}(t) &= F_\theta(t)^n \\
&= \left(\frac{t}{\theta}\right)^{3n/2}.
\end{aligned}
$$

Differentiate: $f_{\hat\theta_n}(t) = \frac{3n}{2} \cdot \frac{t^{3n/2 - 1}}{\theta^{3n/2}}$ for $t \in\, ]0, \theta]$, and 0 otherwise.

**7.** Power rule with the exponent $\frac{3n}{2}$:

$$
\begin{aligned}
E(\hat\theta_n) &= \frac{3n}{2\theta^{3n/2}}\int_0^\theta t^{3n/2}\,dt \\
&= \frac{3n}{2\theta^{3n/2}} \cdot \frac{\theta^{3n/2 + 1}}{\frac{3n}{2} + 1} \\
&= \frac{3n/2}{(3n + 2)/2}\,\theta \\
&= \frac{3n}{3n+2}\,\theta.
\end{aligned}
$$

$$
\begin{aligned}
E(\hat\theta_n^2) &= \frac{3n}{2\theta^{3n/2}} \cdot \frac{\theta^{3n/2 + 2}}{\frac{3n}{2} + 2} \\
&= \frac{3n}{3n + 4}\,\theta^2.
\end{aligned}
$$

$$
\begin{aligned}
V(\hat\theta_n) &= \frac{3n}{3n+4}\theta^2 - \frac{9n^2}{(3n+2)^2}\theta^2 \\
&= \frac{3n(3n+2)^2 - 9n^2(3n+4)}{(3n+4)(3n+2)^2}\,\theta^2 \\
&= \frac{12n}{(3n+4)(3n+2)^2}\,\theta^2.
\end{aligned}
$$

The top: $3n(9n^2 + 12n + 4) - 27n^3 - 36n^2 = 27n^3 + 36n^2 + 12n - 27n^3 - 36n^2 = 12n$.

$E(\hat\theta_n) = \frac{3n}{3n+2}\theta < \theta$: biased (the max never goes above $\theta$). Unbiased version: $T'_n = \frac{3n+2}{3n}\,\hat\theta_n = \frac{3n+2}{3n}\max(X_1, \dots, X_n)$.

**8.**

$$
\begin{aligned}
V(T'_n) &= \frac{(3n+2)^2}{9n^2} \cdot \frac{12n\,\theta^2}{(3n+4)(3n+2)^2} \\
&= \frac{12n\,\theta^2}{9n^2(3n+4)} \\
&= \frac{4\,\theta^2}{3n(3n+4)}.
\end{aligned}
$$

**Choice.** Both are unbiased, so the risk is the variance. Compare $\frac{4}{3n(3n+4)}$ with $\frac{4}{21n}$: the first is smaller when $3n(3n+4) > 21n$, that is $3n + 4 > 7$, that is $n > 1$. For $n = 1$ they are equal. So **choose $T'_n$**: same target, smaller risk for every $n \ge 2$. Its risk falls like $\frac{1}{n^2}$, while $T_n$'s falls like $\frac{1}{n}$.

</details>

### Exercice 0.2 : loi de Bernoulli et fréquence empirique
topics: [point-estimation, discrete-random-variables]

Soit $p \in\, ]0, 1[$. On considère une variable aléatoire $X$ de loi de Bernoulli $(p)$ : $P(X = 1) = p$, $P(X = 0) = 1 - p$. Soit $X_1, \dots, X_n$ un $n$-échantillon i.i.d. de même loi que $X$, et $\bar X_n = \frac{1}{n}\sum_{i=1}^n X_i$ la fréquence empirique.

1. Rappeler $E(X)$ et $V(X)$.
2. Donner $E(\bar X_n)$ et $V(\bar X_n)$.
3. Écrire la vraisemblance $L(p)$ et la log-vraisemblance $\ell(p)$. Montrer que l'EMV de $p$ est $\hat p_n = \bar X_n$.
4. Calculer $E(\hat p_n)$ et $V(\hat p_n)$. L'EMV est-il sans biais ?
5. Montrer que, pour $k = 0, 1, \dots, n$, $P(\hat p_n = k/n) = \binom{n}{k}p^k(1-p)^{n-k}$.
6. Proposer un estimateur sans biais de la variance $V(X) = p(1-p)$, et donner son biais éventuel.

<details><summary>Solution</summary>

**1.** $E(X) = 1 \cdot p + 0 \cdot (1-p) = p$. $E(X^2) = 1^2 \cdot p + 0 = p$ (since $X^2 = X$). $V(X) = p - p^2 = p(1-p)$.

**2.** $E(\bar X_n) = p$ and $V(\bar X_n) = \frac{V(X)}{n} = \frac{p(1-p)}{n}$.

**3.** One formula for both values: $P(X = x) = p^x(1-p)^{1-x}$, $x \in \{0, 1\}$. For data $x_1, \dots, x_n$ with $s = x_1 + \dots + x_n$:

$$
\begin{aligned}
L(p) &= \prod_{i=1}^n p^{x_i}(1-p)^{1-x_i} \\
&= p^{s}(1-p)^{n-s} \\
\ell(p) &= s\ln p + (n - s)\ln(1-p).
\end{aligned}
$$

Derivative (chain rule on $\ln(1-p)$ gives $-\frac{1}{1-p}$):

$$
\ell'(p) = \frac{s}{p} - \frac{n-s}{1-p}.
$$

$\ell'(p) = 0 \iff s(1-p) = (n-s)p \iff s - sp = np - sp \iff p = \frac{s}{n}$.

$\ell''(p) = -\frac{s}{p^2} - \frac{n-s}{(1-p)^2} < 0$, so it is a maximum. With capital letters: $\hat p_n = \frac{X_1 + \dots + X_n}{n} = \bar X_n$.

(Edge cases: if $s = 0$, $L(p) = (1-p)^n$ is largest as $p \to 0 = \frac{s}{n}$; if $s = n$, as $p \to 1$. The formula $\bar X_n$ still holds.)

**4.** $E(\hat p_n) = p$: **unbiased**. $V(\hat p_n) = \frac{p(1-p)}{n}$.

**5.** $n\hat p_n = X_1 + \dots + X_n$ counts the successes of $n$ independent Bernoulli trials with chance $p$, so $n\hat p_n \sim \mathcal{B}(n, p)$. For $k = 0, \dots, n$:

$$
\begin{aligned}
P\left(\hat p_n = \frac{k}{n}\right) &= P(n\hat p_n = k) \\
&= \binom{n}{k}p^k(1-p)^{n-k}.
\end{aligned}
$$

**6. Reading used.** The natural plug-in is $W = \hat p_n(1 - \hat p_n) = \bar X_n(1 - \bar X_n)$; we give its bias, then the unbiased correction.

$$
\begin{aligned}
E(W) &= E(\bar X_n) - E(\bar X_n^2) \\
&= p - \left(V(\bar X_n) + E(\bar X_n)^2\right) \\
&= p - \frac{p(1-p)}{n} - p^2 \\
&= p(1-p) - \frac{p(1-p)}{n} \\
&= \frac{n-1}{n}\,p(1-p).
\end{aligned}
$$

So $\bar X_n(1 - \bar X_n)$ has bias $-\frac{p(1-p)}{n}$ (it underestimates). Multiply by $\frac{n}{n-1}$ ($n \ge 2$):

$$
\begin{aligned}
S_n &= \frac{n}{n-1}\,\bar X_n(1 - \bar X_n) \\
E(S_n) &= p(1-p), \text{ bias } 0.
\end{aligned}
$$

</details>

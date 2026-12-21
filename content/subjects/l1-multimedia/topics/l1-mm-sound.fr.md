---
id: l1-mm-sound
title: Le son, la numérisation et les formats audio
lang: fr
---

## Learn

### Ce qu'est le son

Le son est une onde causée par la vibration mécanique d'un support, fluide ou solide. Il se propage grâce à l'élasticité du milieu sous forme d'ondes **longitudinales**. Nos oreilles le perçoivent comme un déplacement d'air. Sans **source sonore** (instrument, voix, haut-parleur, vent ou tonnerre) rien ne vibre, donc il n'y a pas de son.

### Les quatre caractéristiques

| Caractéristique | Ce qu'elle indique | Unité ou fait |
| --- | --- | --- |
| Fréquence | son aigu ou grave | Hertz (Hz), vibrations par seconde |
| Timbre | piano ou violon sur la même note | fait d'harmoniques |
| Intensité | fort ou doux | décibels (dB), liée à l'amplitude |
| Vitesse | dépend du milieu | air environ 343 m/s, eau environ 1500 m/s |

- L'oreille humaine entend de **20 Hz à 20 kHz**. En dessous ce sont les infrasons, au-dessus les ultrasons.
- Un son complexe est une somme d'ondes sinusoïdales. La **fondamentale** est la note principale ; les autres harmoniques donnent le timbre.
- Le cours dit : plus le milieu est dense, plus le son va vite. C'est vrai pour ses exemples (air, puis eau, puis solides). En physique c'est surtout la rigidité du milieu qui compte, donc garde la règle pour ces exemples seulement.

### Numériser le son

L'ordinateur a besoin de nombres. Un convertisseur analogique-numérique (CAN) le fait en trois étapes :

1. **Échantillonnage** : mesurer le signal à intervalles réguliers. La fréquence d'échantillonnage Fe fixe la qualité : plus Fe est élevée, meilleur est le son.
2. **Quantification** : donner à chaque échantillon un code binaire sur n bits, soit 2ⁿ niveaux possibles entre −Vm et +Vm. Le pas de quantification fixe la précision.
3. **Codage** : relier le signal à sa forme binaire. Le **PCM** code chaque échantillon à sa valeur réelle ; le codage **delta** enregistre les différences entre échantillons ; il existe aussi des codages prédictifs et adaptatifs.

<figure class="fig">
<svg viewBox="0 0 340 206" role="img" aria-label="Une sinusoïde échantillonnée toutes les Ts, chaque échantillon arrondi à un des 8 niveaux codés sur 3 bits">
<path class="f-conn f-dash" d="M40,30 H328"/>
<text class="f-xs f-e" x="34" y="34">111</text>
<path class="f-conn f-dash" d="M40,50 H328"/>
<text class="f-xs f-e" x="34" y="54">110</text>
<path class="f-conn f-dash" d="M40,70 H328"/>
<text class="f-xs f-e" x="34" y="74">101</text>
<path class="f-conn f-dash" d="M40,90 H328"/>
<text class="f-xs f-e" x="34" y="94">100</text>
<path class="f-conn f-dash" d="M40,110 H328"/>
<text class="f-xs f-e" x="34" y="114">011</text>
<path class="f-conn f-dash" d="M40,130 H328"/>
<text class="f-xs f-e" x="34" y="134">010</text>
<path class="f-conn f-dash" d="M40,150 H328"/>
<text class="f-xs f-e" x="34" y="154">001</text>
<path class="f-conn f-dash" d="M40,170 H328"/>
<text class="f-xs f-e" x="34" y="174">000</text>
<path class="f-rule" d="M40,20 V180 M40,100 H330"/>
<path class="f-line" d="M40,100.0 L42,96.5 L44,93.1 L46,89.7 L48,86.3 L50,82.9 L52,79.6 L54,76.3 L56,73.2 L58,70.0 L60,67.0 L62,64.1 L64,61.2 L66,58.5 L68,55.8 L70,53.3 L72,51.0 L74,48.7 L76,46.6 L78,44.6 L80,42.8 L82,41.2 L84,39.7 L86,38.4 L88,37.2 L90,36.2 L92,35.4 L94,34.8 L96,34.4 L98,34.1 L100,34.0 L102,34.1 L104,34.4 L106,34.8 L108,35.4 L110,36.2 L112,37.2 L114,38.4 L116,39.7 L118,41.2 L120,42.8 L122,44.6 L124,46.6 L126,48.7 L128,51.0 L130,53.3 L132,55.8 L134,58.5 L136,61.2 L138,64.1 L140,67.0 L142,70.0 L144,73.2 L146,76.3 L148,79.6 L150,82.9 L152,86.3 L154,89.7 L156,93.1 L158,96.5 L160,100.0 L162,103.5 L164,106.9 L166,110.3 L168,113.7 L170,117.1 L172,120.4 L174,123.7 L176,126.8 L178,130.0 L180,133.0 L182,135.9 L184,138.8 L186,141.5 L188,144.2 L190,146.7 L192,149.0 L194,151.3 L196,153.4 L198,155.4 L200,157.2 L202,158.8 L204,160.3 L206,161.6 L208,162.8 L210,163.8 L212,164.6 L214,165.2 L216,165.6 L218,165.9 L220,166.0 L222,165.9 L224,165.6 L226,165.2 L228,164.6 L230,163.8 L232,162.8 L234,161.6 L236,160.3 L238,158.8 L240,157.2 L242,155.4 L244,153.4 L246,151.3 L248,149.0 L250,146.7 L252,144.2 L254,141.5 L256,138.8 L258,135.9 L260,133.0 L262,130.0 L264,126.8 L266,123.7 L268,120.4 L270,117.1 L272,113.7 L274,110.3 L276,106.9 L278,103.5 L280,100.0 L282,96.5 L284,93.1 L286,89.7 L288,86.3 L290,82.9 L292,79.6 L294,76.3 L296,73.2 L298,70.0 L300,67.0 L302,64.1 L304,61.2 L306,58.5 L308,55.8 L310,53.3 L312,51.0 L314,48.7 L316,46.6 L318,44.6 L320,42.8"/>
<path class="f-tree" d="M40,100 V90"/>
<circle class="f-a" cx="40" cy="90" r="4.5"/>
<path class="f-tree" d="M60,100 V70"/>
<circle class="f-a" cx="60" cy="70" r="4.5"/>
<path class="f-tree" d="M80,100 V50"/>
<circle class="f-a" cx="80" cy="50" r="4.5"/>
<path class="f-tree" d="M100,100 V30"/>
<circle class="f-a" cx="100" cy="30" r="4.5"/>
<path class="f-tree" d="M120,100 V50"/>
<circle class="f-a" cx="120" cy="50" r="4.5"/>
<path class="f-tree" d="M140,100 V70"/>
<circle class="f-a" cx="140" cy="70" r="4.5"/>
<path class="f-tree" d="M160,100 V90"/>
<circle class="f-a" cx="160" cy="90" r="4.5"/>
<path class="f-tree" d="M180,100 V130"/>
<circle class="f-a" cx="180" cy="130" r="4.5"/>
<path class="f-tree" d="M200,100 V150"/>
<circle class="f-a" cx="200" cy="150" r="4.5"/>
<path class="f-tree" d="M220,100 V170"/>
<circle class="f-a" cx="220" cy="170" r="4.5"/>
<path class="f-tree" d="M240,100 V150"/>
<circle class="f-a" cx="240" cy="150" r="4.5"/>
<path class="f-tree" d="M260,100 V130"/>
<circle class="f-a" cx="260" cy="130" r="4.5"/>
<path class="f-tree" d="M280,100 V110"/>
<circle class="f-a" cx="280" cy="110" r="4.5"/>
<path class="f-tree" d="M300,100 V70"/>
<circle class="f-a" cx="300" cy="70" r="4.5"/>
<path class="f-tree" d="M320,100 V50"/>
<circle class="f-a" cx="320" cy="50" r="4.5"/>
<path class="f-rule" d="M60,190 H80 M60,185 V195 M80,185 V195"/>
<text class="f-xs" x="70" y="206">Ts</text>
<text class="f-xs f-e" x="330" y="196">temps →</text>
</svg>
</figure>
<p class="caption">L'échantillonnage garde une valeur toutes les Ts (les tiges). La quantification arrondit chaque valeur au niveau le plus proche : avec n = 3 bits il y a 2³ = 8 niveaux, donc chaque point est stocké sous forme d'un code de 3 bits. Plus de bits donnent des niveaux plus fins.</p>

### Le théorème de Shannon

Pour ne perdre aucune information, échantillonne au moins au double de la plus haute fréquence : **Fe ≥ 2 × Fmax**. La musique d'un CD va jusqu'à Fmax = 20 kHz, donc Fe = 44,1 kHz suffit. La voix au téléphone va jusqu'à 3700 Hz, donc le minimum est 7400 Hz, et le téléphone utilise 8 kHz.

Fréquences usuelles : CD 44,1 kHz, DVD 48 kHz, téléphonie 8 kHz, radio numérique 22,5 kHz.

Attention : la diapo écrit « Fe ≥ Fmax ». L'exemple du CD (20 kHz → 44,1 kHz) ne marche qu'avec le facteur 2.

### Taille et débit

- Taille en bits = **Fe × N × D × V** : fréquence, bits par échantillon, durée en secondes, nombre de voies (mono 1, stéréo 2).
- Débit en bits par seconde = **Fe × N × V**.

Un CD, c'est 44 100 échantillons par seconde, 16 bits, stéréo : 44 100 × 16 × 2 = 1 411 200 bit/s. Une minute fait environ 10 Mo.

Le son multicanal s'écrit X.Y : X enceintes principales, Y canaux basse fréquence (caisson de basse). 1.0 est mono, 2.0 stéréo.

### Compression

La compression produit un fichier plus court qui sonne presque pareil. Elle économise le stockage et la bande passante et accélère les transferts.

**Taux de compression = taille compressée / taille originale × 100.** 25 sur 100 donne 25 %. Avec cette définition, un taux élevé veut dire un fichier peu compressé proche de l'original, et un taux faible un petit fichier de qualité moindre.

| Sans perte | Avec perte |
| --- | --- |
| Le fichier décompressé est identique | Le fichier diffère un peu, mais sonne pareil |
| Textes, exécutables, données | Images, sons, vidéos |
| RLE, LZW, FLAC, ALAC | MP3, AAC, ATRAC, PASC, Dolby AC-3 |

Le **RLE** remplace une suite par (nombre, caractère) : AAAAAAAAZZZEEEE devient 8A3Z4E. La diapo écrit 7A3Z4E, mais la suite contient huit A, donc le compte est 8.

### Comment marche le MP3

1. Découper le fichier en petits morceaux (chunks) de même durée.
2. Analyser le spectre de chaque morceau (transformée de Fourier).
3. Supprimer les sons inaudibles selon un modèle psychoacoustique.
4. Coder le reste avec Huffman (sans perte, comme ZIP).

128 kbit/s était le débit classique ; 192 à 320 kbit/s donne une bonne qualité. Le **VBR** (débit variable) dépense moins de bits sur les passages simples, comme un silence à 64 kbit/s.

### Formats

| Format | Compression | Remarque |
| --- | --- | --- |
| CDA (.cda) | aucune | qualité CD, volumineux |
| WAV (.wav) | aucune (PCM) | Microsoft et IBM, limité à 2 Go |
| AIFF (.aif) | aucune | l'équivalent du WAV sur Mac |
| MP3 (.mp3) | avec perte | rapide, très compatible |
| WMA (.wma) | avec perte | Windows Media, DRM |
| OGG (.ogg) | avec perte (Vorbis) | open source |
| FLAC (.flac) | sans perte | libre, garde la qualité d'origine |

## Learn (beginner)

### Photographier une onde

L'échantillonnage revient à photographier une onde en mouvement plusieurs fois par seconde. Avec trop peu de photos, tu rates les oscillations rapides. Shannon dit : prends au moins deux photos par oscillation du son le plus rapide.

### Une règle graduée

La quantification revient à mesurer chaque photo avec une règle. Une règle avec plus de graduations (plus de bits) donne une valeur plus précise.

### Vérifie-toi

Quel est le débit d'un son mono à 8 kHz sur 8 bits ?

<details><summary>Réponse</summary>

8000 × 8 × 1 = 64 000 bit/s, soit 64 kbit/s.

</details>

### Erreurs fréquentes

- Oublier le nombre de voies V dans la formule de la taille.
- Confondre bits et octets : divise par 8 pour avoir des octets.
- Croire qu'un taux de compression élevé veut dire un petit fichier. Avec la définition du cours, c'est l'inverse.

### En une phrase

Le son est une onde décrite par sa fréquence, son timbre, son intensité et sa vitesse, numérisée par échantillonnage, quantification et codage, puis souvent compressée avec ou sans perte.

## Key points

- Audition : 20 Hz à 20 kHz ; infrasons en dessous, ultrasons au-dessus.
- Numérisation : échantillonnage, quantification, codage.
- Shannon : Fe ≥ 2 Fmax (CD 44,1 kHz, téléphone 8 kHz).
- Taille = Fe × N × D × V bits ; débit = Fe × N × V bit/s.
- Sans perte : RLE, LZW, FLAC, ALAC. Avec perte : MP3, AAC, WMA, OGG.
- MP3 : morceaux, Fourier, suppression des sons inaudibles, Huffman.

## Cards

Q: Quelles sont les quatre caractéristiques d'un son ?
A: La fréquence, le timbre, l'intensité et la vitesse.

Q: Quelle est la plage d'audition humaine ?
A: 20 Hz à 20 kHz. En dessous les infrasons, au-dessus les ultrasons.

Q: Qu'est-ce qui distingue un piano d'un violon qui jouent la même note ?
A: Le timbre, donné par les harmoniques.

Q: Quelles sont les trois étapes de la numérisation du son ?
A: Échantillonnage, quantification et codage.

Q: Énonce le théorème de Shannon.
A: Échantillonner au moins au double de la plus haute fréquence : Fe ≥ 2 × Fmax.

Q: Formule de la taille d'un fichier son ?
A: Fe × N × D × V bits (fréquence, bits par échantillon, secondes, voies).

Q: Débit d'un CD ?
A: 44 100 × 16 × 2 = 1 411 200 bit/s.

Q: Comment le cours calcule-t-il le taux de compression ?
A: Taille compressée / taille originale × 100.

Q: RLE de AAAAAAAAZZZEEEE ?
A: 8A3Z4E.

Q: Cite deux formats audio sans perte.
A: FLAC et ALAC.

Q: Que fait le VBR en MP3 ?
A: Il adapte le débit à la complexité du son, par exemple moins de bits pour un silence.

## Quiz

### Quelle unité mesure l'intensité ?
- [ ] Le hertz
- [x] Le décibel
- [ ] Le bit
> La fréquence est en Hz, l'intensité en dB.

### Une voix monte jusqu'à 3700 Hz. Quelle est la fréquence d'échantillonnage minimale ?
- [ ] 3700 Hz
- [x] 7400 Hz
- [ ] 44 100 Hz
> Le double de la plus haute fréquence. Le téléphone utilise 8 kHz.

### Quel format est sans perte ?
- [ ] MP3
- [ ] WMA
- [x] FLAC
> FLAC garde la qualité d'origine.

### Que code le PCM ?
- [x] Chaque échantillon à sa valeur réelle
- [ ] La différence entre échantillons
- [ ] Seulement les silences
> Le codage delta enregistre les différences.

## Practice

1. Taille de 3 minutes de son stéréo à 44,1 kHz sur 16 bits, en Mo.
   <details><summary>Solution</summary>

   44 100 × 16 × 180 × 2 = 254 016 000 bits = 31 752 000 octets, environ 30,3 Mo (1 Mo = 1024 × 1024 octets).

   </details>

2. Un fichier de 40 Mo devient 4 Mo en MP3. Calcule le taux de compression.
   <details><summary>Solution</summary>

   4 / 40 × 100 = 10 %.

   </details>

3. Écris le code RLE de WWWWBBBWW.
   <details><summary>Solution</summary>

   4W3B2W.

   </details>

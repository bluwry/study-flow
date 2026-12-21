---
id: erp-implementation-asap
title: Implémenter un ERP et la méthode ASAP (chapitre 4)
lang: fr
---

## Learn

### Ce que change un projet ERP

L'implémentation d'un ERP touche **10 à 20 % du personnel**. Ses problèmes sont la conduite du changement, l'adaptation aux utilisateurs occasionnels, l'augmentation des transactions, l'information dispersée (d'où de nouvelles interfaces) et surtout **l'adéquation aux besoins**.

Les besoins de l'organisation et les fonctions de l'ERP ne se **recouvrent** que partiellement.

<figure class="fig">
<svg viewBox="0 0 340 238" role="img" aria-label="Les besoins et l'ERP ne se recouvrent qu'en partie">
<circle class="f-a" cx="120" cy="110" r="90"/>
<circle class="f-p" cx="220" cy="110" r="90"/>
<path class="f-y" d="M170,35.2 A90,90 0 0 1 170,184.8 A90,90 0 0 1 170,35.2 Z"/>
<text class="f-b" x="92" y="42">Besoins</text>
<text class="f-b" x="248" y="42">ERP</text>
<path class="f-conn" d="M170,170 L170,214"/>
<text class="f-b f-xs f-ink" x="170" y="230">recouvrement</text>
<text class="f-xs" x="86" y="100">besoins que</text>
<text class="f-xs" x="86" y="115">l'ERP ne</text>
<text class="f-xs" x="86" y="130">couvre pas</text>
<text class="f-xs" x="254" y="100">fonctions</text>
<text class="f-xs" x="254" y="115">inutiles pour</text>
<text class="f-xs" x="254" y="130">l'entreprise</text>
</svg>
</figure>
<p class="caption">La diapo dessine deux cercles, besoins et SAP, et marque leur recouvrement. Le projet travaille sur les deux parties hors du recouvrement.</p>

### Quatre problèmes d'ingénierie

1. Appréhender le **décalage conceptuel** entre les niveaux.
2. Analyser la **corrélation** entre les besoins de l'organisation et les fonctions de l'ERP.
3. **Modéliser la relation d'adéquation** de la solution envisagée.
4. **Affiner** cette relation et **évaluer sa qualité**.

### Dirigé par les besoins ou dirigé par l'ERP

| | Dirigé par les besoins de l'entreprise | Dirigé par l'ERP (PGI) |
| --- | --- | --- |
| Description | Haut niveau | Bas niveau |
| Orientation | Buts et stratégie | Fonctions de l'outil |
| Vision | Globale | Locale |
| Voulu par | Tous les acteurs métier | L'éditeur et les intégrateurs |
| Résultat | Un système qui correspond exactement aux besoins | Les fonctions standard de l'ERP |
| Comment | Approche classique | Simple **paramétrage et configuration**, en évitant de nouveaux développements pour les spécificités de l'organisation |

<figure class="fig">
<svg viewBox="0 0 340 290" role="img" aria-label="Approche guidée par les besoins ou par le PGI">
<rect class="f-a" x="70" y="4" width="200" height="92" rx="8"/>
<text class="f-b f-m" x="170" y="26">Organisation : besoins</text>
<text class="f-xs" x="170" y="50">haut niveau</text>
<text class="f-xs" x="170" y="67">objectifs et stratégie</text>
<text class="f-xs" x="170" y="84">vision globale</text>
<rect class="f-p" x="70" y="192" width="200" height="92" rx="8"/>
<text class="f-b f-m" x="170" y="214">PGI : descriptions</text>
<text class="f-xs" x="170" y="238">bas niveau</text>
<text class="f-xs" x="170" y="255">orienté fonction</text>
<text class="f-xs" x="170" y="272">vision locale</text>
<path class="f-line" d="M130,96 L130.0,182.0"/>
<polygon class="f-head" points="130,192 124.5,182.0 135.5,182.0"/>
<path class="f-line" d="M210,192 L210.0,106.0"/>
<polygon class="f-head" points="210,96 215.5,106.0 204.5,106.0"/>
<text class="f-xs f-e f-halo" x="122" y="140">guidée par</text>
<text class="f-xs f-e f-halo" x="122" y="155">les besoins</text>
<text class="f-xs f-l f-halo" x="218" y="140">guidée</text>
<text class="f-xs f-l f-halo" x="218" y="155">par le PGI</text>
</svg>
</figure>
<p class="caption">Les deux mêmes niveaux, vus des deux bouts : l'approche guidée par les besoins part du haut, l'approche guidée par le PGI part du bas.</p>

### Autres difficultés

- **Le périmètre** : le périmètre fonctionnel et organisationnel est flou, donc il dérive. Typiquement on ajoute un module, une nouvelle société rejoint le projet, ou on ajoute une fonction plus performante.
- **Les développements spécifiques** sont inévitables : reprise des données, reporting, interfaces, personnalisation, plus l'adaptation de l'organisation.

Donc **le « zéro spécifique » est une illusion.**

Les acteurs du projet incluent le pilotage, les sponsors, les consultants, le client, les techniciens, la formation, la conduite du changement et la sécurité.

### Méthodes d'implémentation

Plusieurs cabinets proposent des méthodes : **ASAP** (SAP), Implex (Intentia), Rapid RE (Gateway Consulting), Fast Track (Deloitte & Touche), Total Solution et Accelerated Migration (Ernst & Young).

Stratégies classiques : **big bang** (tout d'un coup), **incrémentale** (« par lots »), ou optimisation de la version existante.

### ASAP : cinq phases

ASAP s'inscrit dans un cycle de vie d'analyse, d'implémentation et d'amélioration continue.

<figure class="fig">
<svg viewBox="0 0 340 350" role="img" aria-label="La feuille de route ASAP et ses livrables">
<path class="f-tree" d="M20,24 L20,78"/>
<circle class="f-a" cx="20" cy="22" r="15"/>
<text class="f-b" x="20" y="28">1</text>
<text class="f-b f-l" x="46" y="27">Construction du projet</text>
<rect class="f-g" x="46" y="35" width="290" height="32" rx="6"/>
<text class="f-xs f-l" x="56" y="49">charte projet</text>
<text class="f-xs f-l" x="56" y="63">charte de conduite du changement</text>
<path class="f-tree" d="M20,94 L20,148"/>
<circle class="f-a" cx="20" cy="92" r="15"/>
<text class="f-b" x="20" y="98">2</text>
<text class="f-b f-l" x="46" y="97">Conception générale</text>
<rect class="f-box" x="46" y="105" width="290" height="32" rx="6"/>
<text class="f-xs f-l" x="56" y="119">blueprint</text>
<text class="f-xs f-l" x="56" y="133">OSL, BPML, DL, AL · outil : ARICE</text>
<path class="f-tree" d="M20,164 L20,218"/>
<circle class="f-a" cx="20" cy="162" r="15"/>
<text class="f-b" x="20" y="168">3</text>
<text class="f-b f-l" x="46" y="167">Réalisation</text>
<rect class="f-box" x="46" y="175" width="290" height="32" rx="6"/>
<text class="f-xs f-l" x="56" y="189">plan de paramétrage et de test</text>
<text class="f-xs f-l" x="56" y="203">MOT, supports de formation</text>
<path class="f-tree" d="M20,234 L20,288"/>
<circle class="f-a" cx="20" cy="232" r="15"/>
<text class="f-b" x="20" y="238">4</text>
<text class="f-b f-l" x="46" y="237">Préparation du démarrage</text>
<rect class="f-box" x="46" y="245" width="290" height="32" rx="6"/>
<text class="f-xs f-l" x="56" y="259">tests de montée en charge</text>
<text class="f-xs f-l" x="56" y="273">plan de basculement, manuel</text>
<circle class="f-a" cx="20" cy="302" r="15"/>
<text class="f-b" x="20" y="308">5</text>
<text class="f-b f-l" x="46" y="307">Mise en production</text>
<rect class="f-g" x="46" y="315" width="290" height="32" rx="6"/>
<text class="f-xs f-l" x="56" y="329">rapport de performance</text>
<text class="f-xs f-l" x="56" y="343">du système en production</text>
</svg>
</figure>
<p class="caption">Les cinq phases avec leurs livrables clés. Le vert marque le début et la fin : les deux chartes de la phase 1 et l'unique rapport de la phase 5.</p>

| Phase | Travail principal | Livrables |
| --- | --- | --- |
| **1. Préparation du projet** (construction) | Planification initiale avec jalons, périmètre, organisation de l'équipe, procédures du projet, formation des participants, réunion de lancement, besoins techniques, contrôle qualité | **Charte projet** (objectifs, ressources, planning, budget, KPI, organisation et comités) et **charte de conduite du changement** |
| **2. Conception générale** (business blueprint) | Structure de l'entreprise, analyse et définition des processus métier, environnement système. Outils : Q&Adb, **ARICE** | Le document **blueprint** et les fiches : OSL, BPML, DL, AL |
| **3. Réalisation** | Configuration initiale et finale, développements spécifiques (ABAP, interfaces), tests d'intégration, contrôle qualité. Outil : Implementation Guide | Synthèses des scénarios métier, mode opératoire par transaction (MOT), plan de configuration et de tests, programme de développement, supports de formation des utilisateurs finaux |
| **4. Préparation du démarrage** | Planification détaillée du passage en production, bascule, administration système | **Tests de charge et de volume**, **plan de bascule** détaillé, **supports de formation** des utilisateurs finaux, **manuel d'exploitation** technique |
| **5. Démarrage et support** | Support sur le système en production, fin du projet | **Rapport de performance** du système en production |

**ARICE** = **A**uthorization (autorisations), **R**eports (rapports), **I**nterfaces, **C**onversions, **E**xtensions.

Fiches du blueprint :

- **OSL** : Organisational Structure List (liste de la structure organisationnelle).
- **BPML** : Business Process Master List (liste maîtresse des processus métier).
- **DL** : Development List (liste des développements).
- **AL** : Authorization List (liste des autorisations).

<details><summary>Vérifie-toi</summary>

Quelle phase livre la charte projet, et laquelle livre le plan de bascule ?

La charte projet vient de la phase 1, préparation du projet. Le plan de bascule vient de la phase 4, préparation du démarrage.

</details>

### Exemple résolu : placer les livrables et les éléments ARICE

**Énoncé** (type examen) : une entreprise textile met en place SAP avec ASAP. (a) Place chaque livrable dans sa phase : plan de bascule, charte projet, BPML, rapport de performance, mode opératoire par transaction (MOT). (b) Classe chaque travail sous une lettre d'ARICE.

**Partie (a).** Parcours les phases dans l'ordre et demande-toi ce que chacune produit.

| Livrable | Phase | Pourquoi |
| --- | --- | --- |
| Charte projet | 1. Préparation du projet | Elle fixe objectifs, ressources, planning, budget, KPI et comités avant tout le reste |
| BPML | 2. Conception générale | Elle liste les processus métier, c'est une fiche du blueprint |
| MOT | 3. Réalisation | Il décrit l'usage de chaque transaction configurée |
| Plan de bascule | 4. Préparation du démarrage | Il planifie le passage en production |
| Rapport de performance | 5. Démarrage et support | Il mesure le système une fois en production |

**Partie (b).** Lis chaque lettre d'ARICE et associe-lui le travail.

| Travail | ARICE |
| --- | --- |
| Décider qui peut approuver une commande d'achat | **A**uthorization (autorisations) |
| Un rapport mensuel des ventes par région | **R**eports (rapports) |
| Relier SAP au système de la banque | **I**nterfaces |
| Reprendre 5 000 fiches clients de l'ancien logiciel | **C**onversions |
| Ajouter un champ que SAP standard n'a pas | **E**xtensions |

**Réponse :** charte en phase 1, BPML en 2, MOT en 3, plan de bascule en 4, rapport de performance en 5. Les cinq travaux sont A, R, I, C et E dans cet ordre.

### Erreurs fréquentes

- **Inverser les phases 4 et 5.** La phase 4, préparation du démarrage, prépare la bascule (plan de bascule, tests de charge). La phase 5 est le système en production et son rapport de performance.
- **Mettre ARICE en réalisation.** ARICE est un outil de la phase 2, la conception générale. Les développements spécifiques qu'il liste sont construits en phase 3.
- **Lire le C d'ARICE comme « configuration ».** Il signifie conversions, la reprise des données de l'ancien système.
- **Écrire « zéro développement spécifique » comme un objectif atteignable.** Le cours l'appelle une illusion : reprise des données, rapports, interfaces et personnalisation demandent toujours du travail.
- **Mélanger les deux approches.** Dirigée par les besoins : haut niveau, globale, voulue par les acteurs métier. Dirigée par l'ERP : bas niveau, locale, poussée par l'éditeur et les intégrateurs.
- **Appeler ASAP une stratégie.** ASAP est une méthode de SAP. Big bang et incrémentale sont des stratégies.

### En une phrase

Un projet ERP réduit l'écart entre besoins et fonctions standard, et ASAP l'organise en cinq phases, avec ARICE pour lister le spécifique.

## Learn (beginner)

### Ce que tu sauras faire

- Dire pourquoi installer un ERP est difficile, et pourquoi le « zéro spécifique » n'existe pas.
- Comparer l'approche dirigée par les besoins et l'approche dirigée par l'ERP.
- Nommer les méthodes d'implémentation et les stratégies.
- Donner les cinq phases ASAP dans l'ordre, avec leurs principaux livrables.
- Développer ARICE, OSL, BPML, DL et AL.

### Étape 1 : pourquoi un projet ERP est difficile

Un projet ERP touche **10 à 20 % du personnel**. Les gens changent leurs habitudes, les utilisateurs occasionnels doivent suivre, les transactions augmentent, et il faut de nouvelles interfaces.

Le plus gros problème est l'**adéquation**. Imagine deux cercles : ce dont l'entreprise a besoin, et ce que l'ERP offre. Ils ne se **recouvrent que partiellement**. Le projet, c'est le travail pour réduire cet écart.

<figure class="fig">
<svg viewBox="0 0 340 238" role="img" aria-label="Les besoins et l'ERP ne se recouvrent qu'en partie">
<circle class="f-a" cx="120" cy="110" r="90"/>
<circle class="f-p" cx="220" cy="110" r="90"/>
<path class="f-y" d="M170,35.2 A90,90 0 0 1 170,184.8 A90,90 0 0 1 170,35.2 Z"/>
<text class="f-b" x="92" y="42">Besoins</text>
<text class="f-b" x="248" y="42">ERP</text>
<path class="f-conn" d="M170,170 L170,214"/>
<text class="f-b f-xs f-ink" x="170" y="230">recouvrement</text>
<text class="f-xs" x="86" y="100">besoins que</text>
<text class="f-xs" x="86" y="115">l'ERP ne</text>
<text class="f-xs" x="86" y="130">couvre pas</text>
<text class="f-xs" x="254" y="100">fonctions</text>
<text class="f-xs" x="254" y="115">inutiles pour</text>
<text class="f-xs" x="254" y="130">l'entreprise</text>
</svg>
</figure>
<p class="caption">La partie jaune est ce que l'ERP couvre tel quel. Tout le reste est l'écart.</p>

<details><summary>Essaie : quelle part du personnel un projet ERP touche-t-il ?</summary>

10 à 20 %.

</details>

### Étape 2 : quatre problèmes d'ingénierie

Pour réduire l'écart, le cours liste quatre problèmes, dans l'ordre :

1. Appréhender le **décalage conceptuel** entre les niveaux.
2. Analyser la **corrélation** entre les besoins et les fonctions de l'ERP.
3. **Modéliser l'adéquation** de la solution envisagée.
4. **Affiner** cette adéquation et **évaluer** sa qualité.

Lis-les ainsi : voir l'écart, comparer, modéliser, améliorer.

<details><summary>Essaie : quel problème vient juste après « appréhender le décalage conceptuel » ?</summary>

Analyser la corrélation entre les besoins de l'organisation et les fonctions de l'ERP.

</details>

### Étape 3 : partir des besoins ou de l'ERP ?

| | Dirigée par les besoins | Dirigée par l'ERP |
| --- | --- | --- |
| Niveau | Haut | Bas |
| Regarde | Les buts et la stratégie | Les fonctions de l'outil |
| Vision | Globale | Locale |
| Voulue par | Les acteurs métier | L'éditeur et les intégrateurs |
| Donne | Un système qui correspond exactement aux besoins | Les fonctions standard de l'ERP, par simple configuration |

La voie dirigée par l'ERP coûte moins cher, car elle ne fait que du paramétrage. La voie dirigée par les besoins colle mieux.

<details><summary>Essaie : quelle approche a une vision locale ?</summary>

L'approche dirigée par l'ERP.

</details>

### Étape 4 : le « zéro spécifique » est une illusion

Deux choses cassent le rêve d'un ERP purement standard :

- **Le périmètre dérive.** Il est flou au départ, donc on ajoute un module, une autre société rejoint le projet, ou une meilleure fonction apparaît.
- **Certains développements sont inévitables** : reprise des anciennes données, rapports, interfaces, personnalisation, et adaptation de l'organisation.

<details><summary>Essaie : donne deux types de développement spécifique inévitable.</summary>

Deux parmi : reprise des données, reporting, interfaces, personnalisation.

</details>

### Étape 5 : méthodes et stratégies

Une **méthode** est la façon dont un cabinet conduit le projet. **ASAP** appartient à SAP. Autres : Implex (Intentia), Rapid RE (Gateway Consulting), Fast Track (Deloitte & Touche), Total Solution et Accelerated Migration (Ernst & Young).

Une **stratégie** dit combien on met en service d'un coup : **big bang** (tout ensemble), **incrémentale** (par lots), ou optimisation de la version existante.

<details><summary>Essaie : le big bang est-il une méthode ou une stratégie ?</summary>

Une stratégie.

</details>

### Étape 6 : les cinq phases ASAP

Pense à un déménagement : planifier, dessiner le nouvel aménagement, installer les pièces, charger et tester le camion, puis habiter.

1. **Préparation du projet** : planifier, fixer le périmètre, organiser l'équipe, tenir la réunion de lancement. Donne la **charte projet** et la **charte de conduite du changement**.
2. **Conception générale** (business blueprint) : décrire la structure de l'entreprise et les processus métier. Outils : Q&Adb et **ARICE**. Donne le **blueprint** et les fiches OSL, BPML, DL, AL.
3. **Réalisation** : configurer le système, construire les développements spécifiques (ABAP, interfaces), faire les tests d'intégration. Donne le plan de configuration et de tests, le MOT et les supports de formation.
4. **Préparation du démarrage** : planifier le passage en production. Donne les **tests de charge et de volume**, le **plan de bascule**, les supports de formation des utilisateurs finaux et le **manuel d'exploitation**.
5. **Démarrage et support** : accompagner le système en production et clore le projet. Donne le **rapport de performance**.

<details><summary>Essaie : dans quelle phase se tient la réunion de lancement ?</summary>

Phase 1, préparation du projet.

</details>

<figure class="fig">
<svg viewBox="0 0 340 350" role="img" aria-label="La feuille de route ASAP et ses livrables">
<path class="f-tree" d="M20,24 L20,78"/>
<circle class="f-a" cx="20" cy="22" r="15"/>
<text class="f-b" x="20" y="28">1</text>
<text class="f-b f-l" x="46" y="27">Construction du projet</text>
<rect class="f-g" x="46" y="35" width="290" height="32" rx="6"/>
<text class="f-xs f-l" x="56" y="49">charte projet</text>
<text class="f-xs f-l" x="56" y="63">charte de conduite du changement</text>
<path class="f-tree" d="M20,94 L20,148"/>
<circle class="f-a" cx="20" cy="92" r="15"/>
<text class="f-b" x="20" y="98">2</text>
<text class="f-b f-l" x="46" y="97">Conception générale</text>
<rect class="f-box" x="46" y="105" width="290" height="32" rx="6"/>
<text class="f-xs f-l" x="56" y="119">blueprint</text>
<text class="f-xs f-l" x="56" y="133">OSL, BPML, DL, AL · outil : ARICE</text>
<path class="f-tree" d="M20,164 L20,218"/>
<circle class="f-a" cx="20" cy="162" r="15"/>
<text class="f-b" x="20" y="168">3</text>
<text class="f-b f-l" x="46" y="167">Réalisation</text>
<rect class="f-box" x="46" y="175" width="290" height="32" rx="6"/>
<text class="f-xs f-l" x="56" y="189">plan de paramétrage et de test</text>
<text class="f-xs f-l" x="56" y="203">MOT, supports de formation</text>
<path class="f-tree" d="M20,234 L20,288"/>
<circle class="f-a" cx="20" cy="232" r="15"/>
<text class="f-b" x="20" y="238">4</text>
<text class="f-b f-l" x="46" y="237">Préparation du démarrage</text>
<rect class="f-box" x="46" y="245" width="290" height="32" rx="6"/>
<text class="f-xs f-l" x="56" y="259">tests de montée en charge</text>
<text class="f-xs f-l" x="56" y="273">plan de basculement, manuel</text>
<circle class="f-a" cx="20" cy="302" r="15"/>
<text class="f-b" x="20" y="308">5</text>
<text class="f-b f-l" x="46" y="307">Mise en production</text>
<rect class="f-g" x="46" y="315" width="290" height="32" rx="6"/>
<text class="f-xs f-l" x="56" y="329">rapport de performance</text>
<text class="f-xs f-l" x="56" y="343">du système en production</text>
</svg>
</figure>
<p class="caption">Apprends les cinq noms dans l'ordre, puis un ou deux livrables sous chacun.</p>

### Étape 7 : les sigles

- **ARICE** : Authorization, Reports, Interfaces, Conversions, Extensions. Il liste le travail spécifique, en phase 2.
- **OSL** : Organisational Structure List (structure organisationnelle).
- **BPML** : Business Process Master List (liste maîtresse des processus métier).
- **DL** : Development List (liste des développements).
- **AL** : Authorization List (liste des autorisations).

<details><summary>Essaie : que signifie le C d'ARICE ?</summary>

Conversions : la reprise des données de l'ancien système dans l'ERP.

</details>

### Méthode pour l'examen : « donner les phases ASAP »

1. Écris les cinq noms dans l'ordre : préparation, conception générale, réalisation, préparation du démarrage, démarrage et support.
2. Sous chacune, mets son livrable clé : charte, blueprint, configuration et tests, plan de bascule, rapport de performance.
3. Cite ARICE en phase 2 s'il reste de la place.

### Méthode pour l'examen : « quelles sont les difficultés d'un projet ERP ? »

1. L'adéquation aux besoins : besoins et fonctions ne se recouvrent que partiellement.
2. Les quatre problèmes d'ingénierie : décalage, corrélation, modèle, affinage.
3. La dérive du périmètre.
4. Les développements spécifiques inévitables, donc le « zéro spécifique » est une illusion.

### Exercice type examen, résolu lentement

**Exercice.** Une entreprise agroalimentaire choisit SAP. L'intégrateur promet « SAP standard, zéro développement spécifique, en production dans six mois ».

1. Donne les cinq phases ASAP dans l'ordre.
2. Dans quelle phase utilise-t-on ARICE, et que signifie-t-il ?
3. Cite deux livrables de la phase 1 et deux de la phase 4.
4. Commente la promesse « zéro développement spécifique ».
5. Quelle approche suit l'intégrateur : dirigée par les besoins ou par l'ERP ? Donne deux de ses caractéristiques.

**Solution.**

1. **Phases.** Préparation du projet, conception générale, réalisation, préparation du démarrage, démarrage et support.

2. **ARICE.** En phase 2, la conception générale. Il signifie Authorization, Reports, Interfaces, Conversions, Extensions.

3. **Livrables.** Phase 1 : la charte projet et la charte de conduite du changement. Phase 4 : le plan de bascule et les tests de charge et de volume (aussi les supports de formation et le manuel d'exploitation).

4. **La promesse.** C'est une illusion. Le périmètre va dériver, par exemple quand on ajoute un module. Les anciennes données doivent être reprises, et il faut presque toujours des rapports et des interfaces.

5. **Approche.** Dirigée par l'ERP : uniquement du paramétrage et de la configuration. Elle est de bas niveau et locale, et c'est l'approche que veulent l'éditeur et les intégrateurs.

**Réponse :** cinq phases de la préparation au démarrage, ARICE en conception générale, charte et charte du changement en phase 1, plan de bascule et tests de charge en phase 4, et une promesse dirigée par l'ERP qui oublie la dérive du périmètre et le spécifique inévitable.

### À retenir

- L'adéquation aux besoins est le problème central : besoins et fonctions de l'ERP ne se recouvrent que partiellement.
- Dirigée par les besoins : haut niveau, globale. Dirigée par l'ERP : bas niveau, locale, simple configuration.
- Le « zéro spécifique » est une illusion.
- ASAP : préparation, conception générale, réalisation, préparation du démarrage, démarrage et support.
- ARICE : Authorization, Reports, Interfaces, Conversions, Extensions, en conception générale.

## Key points

- Un projet ERP touche 10 à 20 % du personnel. L'adéquation aux besoins est le problème central.
- Quatre problèmes : décalage conceptuel, corrélation besoins/fonctions, modéliser l'adéquation, l'affiner et l'évaluer.
- Dirigé par les besoins : haut niveau, global, buts. Dirigé par l'ERP : bas niveau, local, configuration seulement.
- Le « zéro spécifique » est une illusion : dérive du périmètre et développements inévitables.
- ASAP : préparation, conception générale, réalisation, préparation du démarrage, démarrage.
- ARICE : Authorization, Reports, Interfaces, Conversions, Extensions.

## Cards

Q: Quelle part du personnel une implémentation d'ERP touche-t-elle ?
A: 10 à 20 %.

Q: Les quatre problèmes d'ingénierie de l'adéquation d'un ERP ?
A: Appréhender le décalage conceptuel, analyser la corrélation besoins/fonctions, modéliser la relation d'adéquation, l'affiner et évaluer sa qualité.

Q: Approche dirigée par les besoins ou par l'ERP ?
A: Par les besoins : haut niveau, buts et stratégie, vision globale. Par l'ERP : bas niveau, fonctions de l'outil, vision locale.

Q: Pourquoi les éditeurs préfèrent-ils l'approche dirigée par l'ERP ?
A: Elle installe les fonctions standard par simple configuration, sans développer de fonctions spécifiques.

Q: Pourquoi le « zéro spécifique » est-il une illusion ?
A: Le périmètre dérive, et la reprise des données, les interfaces, la personnalisation et le reporting demandent toujours un travail spécifique.

Q: Les cinq phases ASAP ?
A: Préparation du projet, conception générale, réalisation, préparation du démarrage, démarrage et support.

Q: Deux livrables de la phase 1 d'ASAP ?
A: La charte projet et la charte de conduite du changement.

Q: Que signifie ARICE ?
A: Authorization, Reports, Interfaces, Conversions, Extensions.

Q: Livrables de la phase 4 d'ASAP ?
A: Tests de charge et de volume, plan de bascule détaillé, supports de formation des utilisateurs finaux, manuel d'exploitation technique.

Q: Le seul livrable de la dernière phase d'ASAP ?
A: Le rapport de performance du système en production.

Q: Que signifient OSL et BPML ?
A: Organisational Structure List et Business Process Master List.

## Quiz

### ARICE est un outil de quelle phase ASAP ?
- [ ] Préparation du projet
- [x] Conception générale
- [ ] Démarrage
> Il liste ce qui doit être spécifié pendant la conception générale.

### Quelle approche donne une vision locale, orientée fonctions ?
- [ ] Dirigée par les besoins
- [x] Dirigée par l'ERP
> Elle part des fonctions de l'outil.

### Le plan de bascule est livré en :
- [ ] Phase 2
- [ ] Phase 3
- [x] Phase 4

### Quelle méthode appartient à SAP ?
- [x] ASAP
- [ ] Fast Track
- [ ] Implex
> Fast Track est de Deloitte. Implex est d'Intentia.

## Practice

1. Un consultant promet « Odoo standard, zéro développement spécifique ». Donne deux raisons d'en douter.
   <details><summary>Solution</summary>

   D'abord, le périmètre va dériver : on ajoute souvent des modules ou des sociétés pendant le projet. Ensuite, une partie du travail est toujours spécifique : reprise des anciennes données, interfaces avec d'autres systèmes, personnalisation et rapports. Le cours dit que le « zéro spécifique » est une illusion.

   </details>

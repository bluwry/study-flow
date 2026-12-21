---
id: erp-odoo
title: Les ERP et l'ERP Odoo (chapitre 3)
lang: fr
---

## Learn

### Définition

**ERP** signifie **Enterprise Resource Planning**. En français, c'est un **PGI** (Progiciel de Gestion Intégré). On le définit comme **un groupe de modules fonctionnels reliés à une base de données unique**.

Il gère tous les processus opérationnels d'une entreprise en intégrant plusieurs fonctions de gestion : commandes, stocks, paie, comptabilité. L'ERP est la **colonne vertébrale** de l'entreprise.

### Deux principes fondamentaux

1. Construire des **modules indépendants mais parfaitement compatibles** sur **une base de données unique et partagée**.
2. Utiliser un **moteur de workflow** : quand une donnée est enregistrée, elle est propagée automatiquement aux modules qui en ont besoin, selon des règles prédéfinies.

<figure class="fig">
<svg viewBox="0 0 340 282" role="img" aria-label="Les modules d'un ERP autour d'une base unique">
<path class="f-conn" d="M170,136 L170.0,32.0"/>
<path class="f-conn" d="M170,136 L270.1,71.2"/>
<path class="f-conn" d="M170,136 L294.8,159.1"/>
<path class="f-conn" d="M170,136 L225.5,229.7"/>
<path class="f-conn" d="M170,136 L114.5,229.7"/>
<path class="f-conn" d="M170,136 L45.2,159.1"/>
<path class="f-conn" d="M170,136 L69.9,71.2"/>
<rect class="f-a" x="130" y="15" width="80" height="34" rx="8"/>
<text class="f-m" x="170" y="38">Vente</text>
<rect class="f-a" x="230" y="54" width="80" height="34" rx="8"/>
<text class="f-m" x="270" y="77">Achat</text>
<rect class="f-a" x="255" y="142" width="80" height="34" rx="8"/>
<text class="f-m" x="295" y="165">Finance</text>
<rect class="f-a" x="186" y="213" width="80" height="34" rx="8"/>
<text class="f-m" x="226" y="236">CRM</text>
<rect class="f-a" x="74" y="213" width="80" height="34" rx="8"/>
<text class="f-m" x="114" y="236">Projets</text>
<rect class="f-a" x="5" y="142" width="80" height="34" rx="8"/>
<text class="f-m" x="45" y="165">Analyse</text>
<rect class="f-a" x="30" y="54" width="80" height="34" rx="8"/>
<text class="f-m" x="70" y="77">Mails</text>
<path class="f-g" d="M108,110 L108,162 A62,12 0 0 0 232,162 L232,110"/>
<ellipse class="f-g" cx="170" cy="110" rx="62" ry="12"/>
<text class="f-b f-xs f-ink" x="170" y="140">Base de</text>
<text class="f-b f-xs f-ink" x="170" y="155">données unique</text>
<text class="f-xs" x="170" y="276">le moteur de workflow propage chaque saisie</text>
</svg>
</figure>
<p class="caption">L'image de l'ERP dans le chapitre : chaque module est branché sur la même base. Une donnée saisie dans un module est vue par tous les autres.</p>

### Architecture trois tiers

L'ERP est client-serveur sur trois niveaux :

| Niveau | Rôle |
| --- | --- |
| **Présentation** | L'interface utilisateur. Dépend du système d'exploitation de l'utilisateur |
| **Applications** | Les fonctions de traitement de l'information |
| **Base de données** | Gère les grands volumes de données que l'entreprise conserve |

<figure class="fig">
<svg viewBox="0 0 340 196" role="img" aria-label="Architecture client-serveur à trois niveaux">
<rect class="f-box" x="30" y="4" width="280" height="50" rx="8"/>
<text class="f-b" x="170" y="26">Présentation</text>
<text class="f-xs" x="170" y="45">interface, dépend de l'OS</text>
<path class="f-line" d="M150,54 L150.0,60.0"/>
<polygon class="f-head" points="150,70 144.5,60.0 155.5,60.0"/>
<path class="f-line" d="M190,70 L190.0,64.0"/>
<polygon class="f-head" points="190,54 195.5,64.0 184.5,64.0"/>
<rect class="f-a" x="30" y="70" width="280" height="50" rx="8"/>
<text class="f-b" x="170" y="92">Applications</text>
<text class="f-xs" x="170" y="111">traitement de l'information</text>
<path class="f-line" d="M150,120 L150.0,126.0"/>
<polygon class="f-head" points="150,136 144.5,126.0 155.5,126.0"/>
<path class="f-line" d="M190,136 L190.0,130.0"/>
<polygon class="f-head" points="190,120 195.5,130.0 184.5,130.0"/>
<rect class="f-g" x="30" y="136" width="280" height="50" rx="8"/>
<text class="f-b" x="170" y="158">Base de données</text>
<text class="f-xs" x="170" y="177">les grands volumes de données</text>
</svg>
</figure>
<p class="caption">L'utilisateur ne touche que le niveau présentation. Les données vivent à un seul endroit, en bas.</p>

### Ce qui distingue un ERP

- Un ensemble de modules couvrant les besoins de l'entreprise dans tous les domaines (production, finance, RH…).
- Une base de données unique et partagée.
- Les dépendances entre processus de domaines différents sont gérées **automatiquement**.
- **Modularité** : on n'installe que ce dont on a besoin. Les modules installés s'emboîtent et fonctionnent ensemble.
- Information partagée en **temps réel**.

Avant l'ERP, la même information était saisie dans plusieurs programmes. Cela faisait perdre du temps, causait des erreurs de saisie et laissait des données incohérentes impossibles à analyser. Avec un ERP, l'information est saisie **une seule fois** et diffusée à tous les services qui en ont besoin. Tout le monde voit la même version, en temps réel.

### Avantages

- **Intégrité et unicité** du SI : pas d'information redondante.
- **Cohérence** : tous les utilisateurs travaillent avec la même information.
- **Mises à jour en temps réel**, propagées aux modules concernés.
- **Meilleure coordination** entre services et meilleur suivi des processus.
- **Coûts réduits** : un seul système est plus facile à maintenir et à apprendre.
- **Maîtrise des stocks**, importante car le stock coûte cher.
- **Suivi financier** et contrôle de gestion.
- **Sécurité** : politiques de sécurité centralisées, chaque transaction traçable.
- Outils multilingues, extensions BI, fiabilité (déjà testé), évolutivité.

Les ERP étaient d'abord destinés aux grandes entreprises, mais touchent maintenant les PME/PMI.

### Deux types d'ERP

| Type | Coût | Exemples |
| --- | --- | --- |
| **Propriétaire** | Une licence doit être achetée | SAP, Oracle, Sage, Microsoft Dynamics NAV |
| **Open source** | Pas de coût de licence, mais compter la maintenance et le support technique | Odoo, Compiere, Openbravo, ERP5 |

### Odoo

**Odoo** (anciennement **OpenERP** et **Tiny ERP**) a été fondé en **2005** en **Belgique** par **Fabien Pinckaers**. C'est un ERP open source qui intègre les données opérationnelles et de gestion dans une seule base, accessible par une **interface web**. Il compte environ 260 modules officiels et 7300 modules communautaires, et plus de deux millions d'utilisateurs.

Son architecture technique a trois composants :

| Composant | Rôle |
| --- | --- |
| **odoo-server** | Le serveur. Stocke les données dans une base **PostgreSQL** |
| **odoo-client** | Le client installé sur le terminal de l'utilisateur |
| **odoo-web** | Le serveur web, pour l'utiliser depuis un navigateur |

<figure class="fig">
<svg viewBox="0 0 340 311" role="img" aria-label="Comment les parties d'Odoo communiquent">
<path class="f-line" d="M86.0,37.0 L86.0,88.0"/>
<polygon class="f-head" points="86.0,97.0 80.0,86.0 92.0,86.0"/>
<path class="f-line" d="M254.0,37.0 L222.1,171.2"/>
<polygon class="f-head" points="220.0,180.0 216.7,167.9 228.4,170.7"/>
<path class="f-line" d="M86.0,130.0 L124.1,173.2"/>
<polygon class="f-head" points="130.0,180.0 118.2,175.7 127.2,167.8"/>
<path class="f-line" d="M170.0,230.0 L170.0,265.0"/>
<polygon class="f-head" points="170.0,274.0 164.0,263.0 176.0,263.0"/>
<text class="f-c f-halo" x="94" y="72.0">HTTP/HTTPS</text>
<text class="f-c f-halo" x="250" y="97.0">XML-RPC</text>
<rect class="f-box" x="11" y="4" width="150" height="33" rx="6"/>
<text class="f-s f-ink" x="86" y="25.4">Navigateur web</text>
<rect class="f-box" x="179" y="4" width="150" height="33" rx="6"/>
<text class="f-s f-ink" x="254" y="25.4">odoo-client</text>
<rect class="f-a" x="11" y="97" width="150" height="33" rx="6"/>
<text class="f-s f-ink" x="86" y="118.4">odoo-web</text>
<rect class="f-a" x="85" y="180" width="170" height="50" rx="6"/>
<text class="f-s f-ink f-b" x="170" y="201.4">odoo-server</text>
<text class="f-s f-ink" x="170" y="218.4">ORM</text>
<rect class="f-g" x="85" y="274" width="170" height="33" rx="18"/>
<text class="f-s f-ink" x="170" y="295.4">PostgreSQL</text>
</svg>
</figure>
<p class="caption">Les clients parlent au serveur, qui stocke tout dans PostgreSQL via un ORM.</p>

Un **module** est un dossier à structure prédéfinie. Il contient du **code Python** (objets métier, l'ORM, workflows, assistants, rapports) et des **fichiers XML** (vues, menus, actions, données, démo). Les vues peuvent être formulaire, arbre (liste), graphe, calendrier, Gantt ou diagramme.

<figure class="fig">
<svg viewBox="0 0 340 222" role="img" aria-label="Structure d'un module Odoo">
<path class="f-hol" d="M4,26 L4,218 L336,218 L336,26 L196,26 L182,8 L18,8 L4,26 Z"/>
<text class="f-b f-xs" x="98" y="22">Module = un dossier</text>
<rect class="f-a" x="16" y="40" width="146" height="166" rx="8"/>
<text class="f-b f-m" x="89" y="62">Code Python</text>
<text class="f-xs" x="89" y="88">objets métier</text>
<text class="f-xs" x="89" y="108">ORM, workflows</text>
<text class="f-xs" x="89" y="128">assistants</text>
<text class="f-xs" x="89" y="148">rapports</text>
<rect class="f-p" x="178" y="40" width="146" height="166" rx="8"/>
<text class="f-b f-m" x="251" y="62">Fichiers XML</text>
<text class="f-xs" x="251" y="88">vues : form, tree,</text>
<text class="f-xs" x="251" y="108">graph, calendar,</text>
<text class="f-xs" x="251" y="128">Gantt, diagram</text>
<text class="f-xs" x="251" y="148">menus, actions</text>
<text class="f-xs" x="251" y="168">données, démo</text>
</svg>
</figure>
<p class="caption">Le Python porte la logique, le XML porte ce que l'utilisateur voit. Tous les modules Odoo ont cette même structure.</p>

### Utiliser Odoo

- Créer un compte sur odoo.com, puis créer une base de données et ouvrir les applications.
- **Installer une application** : menu principal, Applications, choisir l'application, Installer, puis Confirmer.
- **Importer** : dans l'application, Favoris, puis Importer des enregistrements. **Exporter** : vue liste, sélectionner, Tout exporter.
- **Contacts** : Créer, choisir Particulier ou Société, remplir tous les champs, Sauvegarder.

Le **CRM** (Customer Relationship Management, GRC en français) centralise toutes les interactions avec les clients : les **pistes**, les **prospects** (pistes qualifiées) et les clients existants. Son **pipeline** fait passer chaque opportunité par des étapes (Nouveau, Qualifié, Proposition…) jusqu'à ce qu'elle soit gagnée.

### Les flux de vente et d'achat

<figure class="fig">
<svg viewBox="0 0 340 378" role="img" aria-label="Les flux de vente et d’achat dans Odoo">
<text class="f-b" x="144" y="18">Ventes</text>
<text class="f-b" x="274" y="18">Achats</text>
<text class="f-xs f-l" x="2" y="47.5">CRM</text>
<text class="f-xs f-l" x="2" y="62.5">Achats</text>
<rect class="f-a" x="82" y="28" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="144" y="55">Opportunité</text>
<path class="f-line" d="M144,72 L144.0,76.0"/>
<polygon class="f-head" points="144,86 138.5,76.0 149.5,76.0"/>
<rect class="f-p" x="212" y="28" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="274" y="47">Demande</text>
<text class="f-xs" x="274" y="64">de prix</text>
<path class="f-line" d="M274,72 L274.0,76.0"/>
<polygon class="f-head" points="274,86 268.5,76.0 279.5,76.0"/>
<text class="f-xs f-l" x="2" y="105.5">Ventes</text>
<text class="f-xs f-l" x="2" y="120.5">Achats</text>
<rect class="f-a" x="82" y="86" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="144" y="105">Devis →</text>
<text class="f-xs" x="144" y="122">bon de commande</text>
<path class="f-line" d="M144,130 L144.0,134.0"/>
<polygon class="f-head" points="144,144 138.5,134.0 149.5,134.0"/>
<rect class="f-p" x="212" y="86" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="274" y="113">Bon de commande</text>
<path class="f-line" d="M274,130 L274.0,134.0"/>
<polygon class="f-head" points="274,144 268.5,134.0 279.5,134.0"/>
<text class="f-xs f-l" x="2" y="171.0">Stock</text>
<rect class="f-a" x="82" y="144" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="144" y="171">Bon de livraison</text>
<path class="f-line" d="M144,188 L144.0,192.0"/>
<polygon class="f-head" points="144,202 138.5,192.0 149.5,192.0"/>
<rect class="f-p" x="212" y="144" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="274" y="171">Bon de réception</text>
<path class="f-line" d="M274,188 L274.0,192.0"/>
<polygon class="f-head" points="274,202 268.5,192.0 279.5,192.0"/>
<text class="f-xs f-l" x="2" y="221.5">Factu-</text>
<text class="f-xs f-l" x="2" y="236.5">ration</text>
<rect class="f-a" x="82" y="202" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="144" y="221">Facture</text>
<text class="f-xs" x="144" y="238">brouillon, validée</text>
<path class="f-line" d="M144,246 L144.0,250.0"/>
<polygon class="f-head" points="144,260 138.5,250.0 149.5,250.0"/>
<rect class="f-p" x="212" y="202" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="274" y="221">Facture du</text>
<text class="f-xs" x="274" y="238">fournisseur</text>
<path class="f-line" d="M274,246 L274.0,250.0"/>
<polygon class="f-head" points="274,260 268.5,250.0 279.5,250.0"/>
<text class="f-xs f-l" x="2" y="279.5">Factu-</text>
<text class="f-xs f-l" x="2" y="294.5">ration</text>
<rect class="f-a" x="82" y="260" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="144" y="287">Paiement</text>
<path class="f-line" d="M144,304 L144.0,308.0"/>
<polygon class="f-head" points="144,318 138.5,308.0 149.5,308.0"/>
<rect class="f-p" x="212" y="260" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="274" y="287">Paiement</text>
<path class="f-line" d="M274,304 L274.0,308.0"/>
<polygon class="f-head" points="274,318 268.5,308.0 279.5,308.0"/>
<text class="f-xs f-l" x="2" y="337.5">Compta-</text>
<text class="f-xs f-l" x="2" y="352.5">bilité</text>
<rect class="f-g" x="82" y="318" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="144" y="345">Écriture comptable</text>
<rect class="f-g" x="212" y="318" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="274" y="345">Écriture comptable</text>
</svg>
</figure>
<p class="caption">Lis chaque colonne de haut en bas. Les deux flux sont en miroir : livraison côté ventes, réception côté achats, et les deux finissent par un paiement et une écriture comptable.</p>

- Un **devis** est établi quand une proposition commerciale est acceptée. Il est envoyé par e-mail au client, puis confirmé en bon de commande, ce qui permet la livraison.
- La **facture** est créée une fois le devis confirmé. Elle est validée et comptabilisée après la livraison et le paiement. L'opportunité est alors payée et gagnée.
- Un **acompte** peut être facturé avant la facture finale, en pourcentage ou en montant fixe, à partir du devis confirmé.

Les achats suivent le chemin miroir : demande de prix → bon de commande fournisseur → réception → facture → paiement → écriture comptable.

<details><summary>Vérifie-toi</summary>

Pourquoi la base de données unique compte-t-elle plus que le nombre de modules ?

Parce que c'est elle qui permet de saisir les données une seule fois et de les partager partout en temps réel, sans redondance ni incohérence.

</details>

### Dans les TP : les mêmes flux, clic par clic

Les TP 1 et 2 te font dérouler ces flux toi-même. Le TP appelle tout client, fournisseur ou employé un **partenaire** : un tiers en relation avec l'entreprise.

| Tâche | Chemin dans le TP |
| --- | --- |
| Créer un client | Vente > Commandes > Clients > Créer |
| Créer un fournisseur | Achat > Commandes > Fournisseurs > Créer, ou Comptabilité > Fournisseurs > Créer |
| Créer un article | Achat, Vente ou Stock > Articles > Créer |
| Demande de prix | Achats > Commandes > Demande de prix > Créer, puis Envoyer par email |
| Bon de commande d'achat | Achats > Commandes > Bons de commande > Créer > Confirmer la commande |
| Réceptionner | Stock > Réceptions à traiter > choisir la référence > saisir la quantité dans Fait > Valider |
| Facture fournisseur | Achats > Commandes > Bons de commande > choisir le bon > Créer une facture > Confirmer |
| Payer le fournisseur | Comptabilité > Factures fournisseur > la facture > Enregistrer un paiement > Créer un paiement |
| Devis de vente | Ventes > Commandes > Devis > Créer > Sauvegarder, puis Envoyer par email |
| Bon de commande client | Confirmer le devis (ou Ventes > Commandes > Commandes > Créer) |
| Livrer | Stock > Livraisons à traiter > choisir le bon de livraison > Valider |
| Facture client | Ventes > Commandes > choisir le bon > Créer une facture > Confirmer |
| Encaisser le client | Comptabilité > Clients > Factures clients > la facture > Enregistrer un paiement > Créer un paiement |

Trois détails sur lesquels les TP insistent :

- Un article a un **type** : consommable, stockable ou service. La fiche dit aussi s'il peut être vendu et acheté, son prix de vente, son coût, son fournisseur et son stock minimum.
- Si on reçoit moins que la quantité commandée, Odoo propose de créer un **reliquat** pour le reste. C'est pareil pour une livraison partielle.
- Une facture est créée en **brouillon**. Elle ne compte qu'une fois **confirmée** (validée), et elle est payée quand on enregistre un paiement.

<details><summary>Vérifie-toi : dans le TP 2, tu vends 20 chaises à 100,00 l'une, avec une TVA de 20 %. Que montre le devis ?</summary>

Montant HT 20 × 100 = 2 000,00. TVA 20 % de 2 000 = 400,00. Total TTC 2 400,00.

</details>

### Exemple résolu : suivre une vente dans Odoo

**Énoncé** (type examen) : Café Atlas s'intéresse à 10 machines à café à 1 200 DT pièce. Suis la vente dans Odoo, du premier contact à l'écriture comptable. Le client verse un acompte de 30 %. Donne son montant et ce qui reste sur la facture finale.

**Étape 1 : le CRM.** Le premier contact est une **piste**. Une fois l'intérêt confirmé par le commercial, elle devient un **prospect** (piste qualifiée). Elle passe par les étapes du pipeline : Nouveau, Qualifié, Proposition.

**Étape 2 : le devis.** La proposition commerciale est acceptée, donc le commercial établit un **devis** de 10 × 1 200 = **12 000 DT** et l'envoie par e-mail au client.

**Étape 3 : le bon de commande.** Le client accepte. Le devis est **confirmé** et devient un **bon de commande**. Cela permet la livraison.

**Étape 4 : l'acompte.** À partir du devis confirmé, le commercial facture un **acompte** de 30 % : 12 000 × 0,30 = **3 600 DT**.

**Étape 5 : livraison, facture, paiement.** Les machines sont livrées. La facture finale indique 12 000 − 3 600 = **8 400 DT** restant à payer. Elle est validée et comptabilisée après la livraison et le paiement.

**Étape 6 : l'écriture comptable.** Le paiement produit l'**écriture comptable**, et l'opportunité est marquée gagnée.

Chaque étape lit et écrit dans la **même base de données**. Le client saisi dans le CRM est le client de la facture. Personne ne le saisit deux fois.

**Réponse :** opportunité, devis (12 000 DT), bon de commande, acompte (3 600 DT), livraison, facture finale (8 400 DT), paiement, écriture comptable.

### Erreurs fréquentes

- **Définir un ERP comme « beaucoup de modules ».** L'essentiel est la **base de données unique** partagée par les modules.
- **Oublier le moteur de workflow.** C'est le deuxième principe : une donnée enregistrée est propagée automatiquement aux autres modules.
- **Confondre les trois tiers et les trois composants d'Odoo.** Les tiers sont présentation, applications, base de données. Les composants d'Odoo sont odoo-server, odoo-client et odoo-web.
- **Donner la mauvaise base de données pour Odoo.** odoo-server stocke ses données dans PostgreSQL.
- **Dire qu'open source veut dire gratuit.** Il n'y a pas de licence, mais la maintenance et le support coûtent quand même.
- **Inverser devis et bon de commande.** Le devis vient d'abord. Une fois confirmé, il devient le bon de commande.
- **Mettre la réception dans le flux de vente.** La réception appartient aux achats. Les ventes ont une livraison.

### En une phrase

Un ERP, ce sont des modules compatibles sur une base unique avec un moteur de workflow, et Odoo est un ERP open source construit sur PostgreSQL.

## Learn (beginner)

### Ce que tu sauras faire

- Définir un ERP et donner ses deux principes fondateurs.
- Expliquer pourquoi une base de données unique compte.
- Distinguer les trois tiers des trois composants d'Odoo.
- Donner des exemples d'ERP propriétaires et open source.
- Écrire dans l'ordre les flux de vente et d'achat d'Odoo.

### Étape 1 : une seule base pour toute l'entreprise

Imagine une école où le secrétariat, la comptabilité et la bibliothèque gardent chacun leur liste d'étudiants. Un étudiant change d'adresse et une seule liste est mise à jour. Les listes ne disent plus la même chose.

Un **ERP** (Enterprise Resource Planning, **PGI** en français) règle ce problème. C'est **un groupe de modules fonctionnels reliés à une base de données unique**. Ventes, stock, comptabilité et paie lisent et écrivent les mêmes données. C'est la **colonne vertébrale** de l'entreprise.

<details><summary>Essaie : que signifie PGI ?</summary>

Progiciel de Gestion Intégré.

</details>

### Étape 2 : les deux principes

1. Des **modules indépendants mais parfaitement compatibles** sur **une base de données unique et partagée**.
2. Un **moteur de workflow** : quand une donnée est enregistrée, elle est envoyée automatiquement aux modules qui en ont besoin, selon des règles fixées.

Exemple : une vente confirmée prévient le module de stock de préparer une livraison, sans que personne ne la ressaisisse.

<details><summary>Essaie : quelle partie d'un ERP diffuse une nouvelle donnée aux autres modules ?</summary>

Le moteur de workflow.

</details>

### Étape 3 : ce qu'on y gagne

Les données sont saisies **une seule fois** et partagées partout en **temps réel**. Tout le monde voit la même version. De là viennent les avantages :

- **intégrité et unicité** : pas de données en double ;
- **cohérence** : tout le monde utilise la même information ;
- **meilleure coordination** entre services ;
- **coûts réduits** : un seul système à maintenir et à apprendre ;
- **maîtrise des stocks** et **suivi financier** ;
- **sécurité** : règles centralisées, chaque transaction traçable.

<details><summary>Essaie : nomme l'avantage qui veut dire « pas d'information en double ».</summary>

L'intégrité et l'unicité du système d'information.

</details>

### Étape 4 : trois tiers

Un ERP est client-serveur sur trois niveaux :

- **Présentation** : les écrans que voit l'utilisateur.
- **Applications** : les traitements.
- **Base de données** : les données stockées.

<details><summary>Essaie : quel tier dépend du système d'exploitation de l'utilisateur ?</summary>

La présentation, l'interface utilisateur.

</details>

### Étape 5 : propriétaire ou open source

| Type | Coût | Exemples |
| --- | --- | --- |
| **Propriétaire** | Acheter une licence | SAP, Oracle, Sage, Microsoft Dynamics NAV |
| **Open source** | Pas de licence, mais payer la maintenance et le support | Odoo, Compiere, Openbravo, ERP5 |

<details><summary>Essaie : Sage est-il propriétaire ou open source ?</summary>

Propriétaire.

</details>

### Étape 6 : découvrir Odoo

**Odoo** a été fondé en **2005** en **Belgique** par **Fabien Pinckaers**. Ses anciens noms sont **Tiny ERP** et **OpenERP**. Il est open source et s'utilise par une **interface web**.

Ses trois composants :

- **odoo-server** : le serveur, qui stocke les données dans **PostgreSQL** ;
- **odoo-client** : le client sur la machine de l'utilisateur ;
- **odoo-web** : le serveur web, pour l'utiliser depuis un navigateur.

Un **module** est un dossier avec du code **Python** (objets métier, ORM, workflows, rapports) et des fichiers **XML** (vues, menus, actions, données).

<details><summary>Essaie : quelle base de données Odoo utilise-t-il ?</summary>

PostgreSQL.

</details>

### Étape 7 : utiliser Odoo

- **Installer une application** : menu principal, Applications, choisir l'application, Installer, Confirmer.
- **Importer** : dans l'application, Favoris, Importer des enregistrements. **Exporter** : vue liste, sélectionner, Tout exporter.
- **Ajouter un contact** : Créer, choisir Particulier ou Société, remplir tous les champs, Sauvegarder.

Le **CRM** garde chaque échange avec les clients. Une **piste** devient un **prospect** (piste qualifiée), puis passe par les étapes du **pipeline** jusqu'à être gagnée.

<details><summary>Essaie : comment appelle-t-on une piste qualifiée ?</summary>

Un prospect.

</details>

### Étape 8 : les flux de vente et d'achat

**Ventes :** opportunité CRM → devis → bon de commande → livraison → facture → paiement → écriture comptable.

**Achats**, en miroir : demande de prix → bon de commande fournisseur → réception → facture → paiement → écriture comptable.

<figure class="fig">
<svg viewBox="0 0 340 378" role="img" aria-label="Les flux de vente et d’achat dans Odoo">
<text class="f-b" x="144" y="18">Ventes</text>
<text class="f-b" x="274" y="18">Achats</text>
<text class="f-xs f-l" x="2" y="47.5">CRM</text>
<text class="f-xs f-l" x="2" y="62.5">Achats</text>
<rect class="f-a" x="82" y="28" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="144" y="55">Opportunité</text>
<path class="f-line" d="M144,72 L144.0,76.0"/>
<polygon class="f-head" points="144,86 138.5,76.0 149.5,76.0"/>
<rect class="f-p" x="212" y="28" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="274" y="47">Demande</text>
<text class="f-xs" x="274" y="64">de prix</text>
<path class="f-line" d="M274,72 L274.0,76.0"/>
<polygon class="f-head" points="274,86 268.5,76.0 279.5,76.0"/>
<text class="f-xs f-l" x="2" y="105.5">Ventes</text>
<text class="f-xs f-l" x="2" y="120.5">Achats</text>
<rect class="f-a" x="82" y="86" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="144" y="105">Devis →</text>
<text class="f-xs" x="144" y="122">bon de commande</text>
<path class="f-line" d="M144,130 L144.0,134.0"/>
<polygon class="f-head" points="144,144 138.5,134.0 149.5,134.0"/>
<rect class="f-p" x="212" y="86" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="274" y="113">Bon de commande</text>
<path class="f-line" d="M274,130 L274.0,134.0"/>
<polygon class="f-head" points="274,144 268.5,134.0 279.5,134.0"/>
<text class="f-xs f-l" x="2" y="171.0">Stock</text>
<rect class="f-a" x="82" y="144" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="144" y="171">Bon de livraison</text>
<path class="f-line" d="M144,188 L144.0,192.0"/>
<polygon class="f-head" points="144,202 138.5,192.0 149.5,192.0"/>
<rect class="f-p" x="212" y="144" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="274" y="171">Bon de réception</text>
<path class="f-line" d="M274,188 L274.0,192.0"/>
<polygon class="f-head" points="274,202 268.5,192.0 279.5,192.0"/>
<text class="f-xs f-l" x="2" y="221.5">Factu-</text>
<text class="f-xs f-l" x="2" y="236.5">ration</text>
<rect class="f-a" x="82" y="202" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="144" y="221">Facture</text>
<text class="f-xs" x="144" y="238">brouillon, validée</text>
<path class="f-line" d="M144,246 L144.0,250.0"/>
<polygon class="f-head" points="144,260 138.5,250.0 149.5,250.0"/>
<rect class="f-p" x="212" y="202" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="274" y="221">Facture du</text>
<text class="f-xs" x="274" y="238">fournisseur</text>
<path class="f-line" d="M274,246 L274.0,250.0"/>
<polygon class="f-head" points="274,260 268.5,250.0 279.5,250.0"/>
<text class="f-xs f-l" x="2" y="279.5">Factu-</text>
<text class="f-xs f-l" x="2" y="294.5">ration</text>
<rect class="f-a" x="82" y="260" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="144" y="287">Paiement</text>
<path class="f-line" d="M144,304 L144.0,308.0"/>
<polygon class="f-head" points="144,318 138.5,308.0 149.5,308.0"/>
<rect class="f-p" x="212" y="260" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="274" y="287">Paiement</text>
<path class="f-line" d="M274,304 L274.0,308.0"/>
<polygon class="f-head" points="274,318 268.5,308.0 279.5,308.0"/>
<text class="f-xs f-l" x="2" y="337.5">Compta-</text>
<text class="f-xs f-l" x="2" y="352.5">bilité</text>
<rect class="f-g" x="82" y="318" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="144" y="345">Écriture comptable</text>
<rect class="f-g" x="212" y="318" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="274" y="345">Écriture comptable</text>
</svg>
</figure>
<p class="caption">Colonne de gauche pour les ventes, de droite pour les achats, avec le module Odoo de chaque étape tout à gauche.</p>

Un **acompte** peut être facturé à partir du devis confirmé, en pourcentage ou en montant fixe, avant la facture finale.

<details><summary>Essaie : qu'est-ce qui vient juste après un devis confirmé dans le flux de vente ?</summary>

Le bon de commande, qui permet la livraison.

</details>

### Étape 9 : les clics des TP

Dans les TP, chaque document a un chemin de menu. Pas besoin de tout retenir, mais retiens la logique : le document vit dans le module de son étape.

- Les clients se créent dans **Vente**, les fournisseurs dans **Achat** (ou Comptabilité), les articles dans Achat, Vente ou Stock.
- Les réceptions et les livraisons se valident dans **Stock** : saisir la quantité faite, puis Valider.
- Les factures se créent depuis le bon de commande (**Créer une facture**), puis se confirment. Les paiements s'enregistrent dans **Comptabilité**.
- Un article est **consommable**, **stockable** ou **service**.
- S'il manque une partie de la marchandise, Odoo crée un **reliquat** pour le reste.

<details><summary>Essaie : tu as commandé 10 cartons et seulement 7 arrivent. Que saisis-tu, et que propose Odoo ?</summary>

Saisis 7 dans la colonne Fait de la réception et valide. Odoo propose un reliquat pour les 3 cartons manquants.

</details>

### Méthode pour l'examen : « définir un ERP et ses principes »

1. Définition : des modules fonctionnels reliés à une base de données unique, la colonne vertébrale de l'entreprise. Donne le nom PGI.
2. Principe 1 : des modules compatibles sur une base unique et partagée.
3. Principe 2 : un moteur de workflow qui propage les données.
4. Ajoute le résultat : saisie unique, partage en temps réel, pas de redondance.

### Méthode pour l'examen : « écrire le flux »

1. Ventes ou achats ? Les ventes ont une livraison, les achats une réception.
2. Pars du premier document : opportunité (ventes) ou demande de prix (achats).
3. Écris la chaîne avec des flèches, et termine par le paiement et l'écriture comptable.
4. S'il y a un acompte, calcule-le à partir du total du devis confirmé.

### Exercice type examen, résolu lentement

**Exercice.** Une petite entreprise gère les ventes dans un programme, le stock dans un tableur et la comptabilité dans un autre programme. Elle prévoit de passer à Odoo.

1. Donne deux problèmes de la situation actuelle et comment un ERP les règle.
2. Définis un ERP et donne ses deux principes.
3. Odoo est-il propriétaire ou open source ? Que doit encore prévoir l'entreprise dans son budget ?
4. Nomme les trois composants d'Odoo et sa base de données.
5. L'entreprise achète 200 cartons à un fournisseur. Écris le flux d'achat dans Odoo.

**Solution.**

1. **Problèmes.** Le même produit est saisi à trois endroits, ce qui fait perdre du temps et cause des erreurs de saisie. Les trois copies finissent par différer, donc les chiffres ne peuvent pas être analysés. Avec un ERP, chaque donnée est saisie une fois dans une base unique et partagée en temps réel.

2. **Définition.** Un ERP (PGI) est un groupe de modules fonctionnels reliés à une base de données unique. Principe 1 : des modules indépendants mais compatibles sur une base unique et partagée. Principe 2 : un moteur de workflow propage chaque donnée enregistrée aux modules qui en ont besoin.

3. **Type.** Odoo est open source, donc il n'y a pas de licence à acheter. L'entreprise doit quand même prévoir la maintenance et le support technique.

4. **Composants.** odoo-server, odoo-client et odoo-web. Les données sont stockées dans PostgreSQL.

5. **Flux d'achat.** Demande de prix → bon de commande fournisseur → réception des 200 cartons → facture → paiement → écriture comptable.

**Réponse :** la double saisie et les données incohérentes sont réglées par une base unique. Odoo est open source mais demande un budget de support, et l'achat va de la demande de prix à l'écriture comptable.

### À retenir

- ERP = PGI = modules fonctionnels sur une base de données unique.
- Deux principes : des modules compatibles sur une base partagée, et un moteur de workflow.
- Trois tiers : présentation, applications, base de données.
- Odoo : 2005, Belgique, Fabien Pinckaers, open source. odoo-server, odoo-client, odoo-web, PostgreSQL.
- Ventes : opportunité, devis, commande, livraison, facture, paiement, écriture. Achats : demande de prix, commande, réception, facture, paiement, écriture.

## Key points

- ERP = PGI = modules fonctionnels sur une base de données unique. La colonne vertébrale de l'entreprise.
- Deux principes : des modules compatibles sur une base partagée, et un moteur de workflow qui propage les données.
- Trois tiers : présentation, applications, base de données.
- Saisir une fois, partager partout, en temps réel.
- Propriétaire (SAP, Oracle : licence) ou open source (Odoo : pas de licence, support payant).
- Odoo : 2005, Belgique, Fabien Pinckaers. odoo-server avec PostgreSQL, odoo-client, odoo-web.
- Ventes : opportunité, devis, commande, livraison, facture, paiement, écriture comptable.

## Cards

Q: Que signifie ERP, et son nom français ?
A: Enterprise Resource Planning. En français : PGI, Progiciel de Gestion Intégré.

Q: Définition d'un ERP dans le cours ?
A: Un groupe de modules fonctionnels reliés à une base de données unique.

Q: Les deux principes fondamentaux d'un ERP ?
A: Des modules indépendants mais compatibles sur une base partagée, et un moteur de workflow qui propage les données enregistrées aux modules qui en ont besoin.

Q: Les trois tiers de l'architecture d'un ERP ?
A: Présentation, applications, base de données.

Q: Quels problèmes les ERP ont-ils résolus ?
A: La saisie répétée des mêmes données, les erreurs de saisie et les données incohérentes entre programmes non reliés.

Q: ERP propriétaire ou open source ?
A: Le propriétaire demande une licence payante (SAP, Oracle). L'open source n'a pas de coût de licence, mais la maintenance et le support se paient (Odoo).

Q: Qui a fondé Odoo, quand et où ?
A: Fabien Pinckaers, en 2005, en Belgique. Il s'appelait Tiny ERP, puis OpenERP.

Q: Les trois composants techniques d'Odoo ?
A: odoo-server (données dans PostgreSQL), odoo-client, odoo-web.

Q: Que contient un module Odoo ?
A: Du code Python et des fichiers XML qui définissent les structures de données, formulaires, rapports, menus, procédures et tableaux de bord.

Q: Que gère le module CRM ?
A: Toutes les interactions avec les pistes, les prospects qualifiés et les clients existants, avec un pipeline d'opportunités.

Q: Ordre du flux de vente Odoo ?
A: Opportunité, devis, bon de commande, livraison, facture, paiement, écriture comptable.

Q: Qu'est-ce qu'une facture d'acompte ?
A: Une facture pour une partie du montant (pourcentage ou montant fixe) établie à partir d'un devis confirmé, avant la facture finale.

Q: Dans les TP Odoo, qu'est-ce qu'un partenaire ?
A: Tout tiers en relation avec l'entreprise : un client, un fournisseur, un employé.

Q: Les trois types d'article dans Odoo (TP 1) ?
A: Consommable, stockable et service.

Q: Que propose Odoo quand on reçoit moins que la quantité commandée ?
A: De créer un reliquat pour la quantité manquante.

Q: Chemin du TP pour réceptionner la marchandise d'un fournisseur ?
A: Stock > Réceptions à traiter > choisir la référence > saisir la quantité dans Fait > Valider.

Q: Chemin du TP pour facturer un bon de commande livré ?
A: Ventes > Commandes > choisir le bon > Créer une facture > Confirmer.

## Quiz

### Quelle base de données odoo-server utilise-t-il ?
- [ ] MySQL
- [x] PostgreSQL
- [ ] Oracle

### Qu'est-ce qui propage une donnée enregistrée vers les autres modules ?
- [x] Le moteur de workflow
- [ ] Le tiers présentation
- [ ] La licence
> C'est le deuxième principe fondamental.

### Quel ERP est open source ?
- [ ] SAP
- [ ] Microsoft Dynamics NAV
- [x] Odoo

### Dans le flux de vente, qu'est-ce qui vient juste après la confirmation du devis ?
- [ ] Le paiement
- [x] Le bon de commande
- [ ] L'écriture comptable

## Practice

1. Une entreprise utilise des programmes séparés pour les ventes, le stock et la comptabilité. Explique trois problèmes et comment un ERP les résout.
   <details><summary>Solution</summary>

   Les mêmes données clients et produits sont saisies plusieurs fois, ce qui fait perdre du temps. Les erreurs de saisie rendent les données différentes d'un programme à l'autre. L'information de programmes non reliés est incohérente, donc l'analyse échoue. Un ERP garde une seule base : les données sont saisies une fois, diffusées automatiquement par le moteur de workflow, et tout le monde voit la même version en temps réel.

   </details>

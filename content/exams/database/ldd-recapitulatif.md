---
id: db-ldd-recapitulatif
subject: database
type: past-exam
kind: td
year: 2026
session: Exercice récapitulatif LDD
duration_min: 60
lang: fr
source: ISIMM L2 Info, "Exercice récapitulatif (avec correction)" posted on Classroom on 10 Oct 2026 (sheet dated 2025-2026). The solution follows the teacher's correction; every command was run on Oracle Database XE 21c and the outputs below are copied from those runs.
---

## Terms

exemplaire :: copy (of a book)
statut :: status
EN ATTENTE :: pending
définitivement :: for good, permanently
ventes :: sales
contrainte :: constraint
adaptée :: suitable

### Exercice récapitulatif : BookStore
topics: [create-tables, alter-drop]

Objectif : mettre en pratique toutes les commandes LDD : CREATE TABLE, ALTER TABLE, ADD, DROP, MODIFY, RENAME, ADD CONSTRAINT, DROP CONSTRAINT.

Contexte : l'entreprise BookStore gère la vente de livres en ligne. Elle souhaite créer une base de données relationnelle dans Oracle comportant trois tables principales : AUTEURS, LIVRES et COMMANDES.

**Étape 1 : création des tables.** Crée les trois tables suivantes avec les contraintes adaptées :

- Table AUTEURS : id_auteur : numéro unique (clé primaire) / nom : nom de l'auteur (obligatoire) / pays : pays d'origine
- Table LIVRES : id_livre : identifiant du livre (clé primaire) / titre : titre du livre / prix : prix du livre (doit être ≥ 0) / id_auteur : référence à l'auteur du livre
- Table COMMANDES : id_commande : identifiant unique de la commande (clé primaire) / date_commande : date de la commande / id_livre : référence au livre commandé / quantite : nombre d'exemplaires commandés (≥ 1)

**Étape 2 : modifications structurelles.**

- Ajouter à la table AUTEURS une colonne email (VARCHAR2(100)).
- Modifier la table LIVRES pour changer la taille de titre à 200 caractères et rendre la colonne prix obligatoire (NOT NULL).
- Supprimer la colonne pays de la table AUTEURS.
- Renommer la colonne quantite de la table COMMANDES en nb_exemplaires.
- Ajouter une colonne statut à la table COMMANDES avec la valeur par défaut 'EN ATTENTE'.

**Étape 3 : contraintes et relations.** Ajouter les contraintes suivantes :

- Sur LIVRES, contrainte chk_prix : le prix doit être ≥ 0.
- Sur COMMANDES, contrainte chk_nb : la quantité doit être ≥ 1.
- Clé étrangère fk_livres_auteurs reliant LIVRES(id_auteur) → AUTEURS(id_auteur).
- Clé étrangère fk_cmd_livres reliant COMMANDES(id_livre) → LIVRES(id_livre).

Supprimer la contrainte chk_nb de la table COMMANDES.

**Étape 4 : suppression et renommage.**

1. Renommer la table COMMANDES en VENTES.
2. Supprimer la table VENTES définitivement.

<details><summary>Solution</summary>

**Step 1: create the tables (teacher's correction).** Parents first: AUTEURS, then LIVRES (it points to AUTEURS), then COMMANDES (it points to LIVRES).

```sql
CREATE TABLE auteurs (
id_auteur NUMBER PRIMARY KEY,
nom VARCHAR2(50) NOT NULL,
pays VARCHAR2(30)
);
CREATE TABLE livres (
id_livre NUMBER PRIMARY KEY,
titre VARCHAR2(100),
prix NUMBER,
id_auteur NUMBER REFERENCES auteurs(id_auteur)
);
CREATE TABLE commandes (
id_commande NUMBER PRIMARY KEY,
date_commande DATE,
id_livre NUMBER REFERENCES livres(id_livre),
quantite NUMBER
);
```

Oracle answers `Table created.` three times. The two `≥` rules are left for Step 3, where the sheet asks for them by name.

**Step 2: structural changes (teacher's correction).** One command per bullet, in the sheet's order:

```sql
ALTER TABLE auteurs ADD (email VARCHAR2(100));
ALTER TABLE livres MODIFY (titre VARCHAR2(200), prix NUMBER NOT NULL);
ALTER TABLE auteurs DROP COLUMN pays;
ALTER TABLE commandes RENAME COLUMN quantite TO nb_exemplaires;
ALTER TABLE commandes ADD (statut VARCHAR2(20) DEFAULT 'EN ATTENTE');
```

All five give `Table altered.`. The second line changes two columns in one `MODIFY`: put both inside the brackets, separated by a comma. After the rename, the column is called `nb_exemplaires`, so Step 3 must use that name.

<figure class="fig">
<svg viewBox="0 0 340 352" role="img" aria-label="COMMANDES points to LIVRES, which points to AUTEURS">
<rect class="f-box" x="6" y="4" width="146" height="116" rx="6"/>
<path class="f-tree" d="M6,36 H152"/>
<text class="f-c f-b" x="79.0" y="25">AUTEURS</text>
<text class="f-c f-b" x="79.0" y="55">id_auteur</text>
<path class="f-rule" d="M38.5,59 H119.5"/>
<text class="f-c" x="79.0" y="83">nom</text>
<text class="f-c" x="79.0" y="111">email</text>
<rect class="f-box" x="188" y="4" width="146" height="144" rx="6"/>
<path class="f-tree" d="M188,36 H334"/>
<text class="f-c f-b" x="261.0" y="25">LIVRES</text>
<text class="f-c f-b" x="261.0" y="55">id_livre</text>
<path class="f-rule" d="M225.0,59 H297.0"/>
<text class="f-c" x="261.0" y="83">titre</text>
<text class="f-c" x="261.0" y="111">prix</text>
<rect class="f-a" x="189" y="120" width="144" height="28" rx="0"/>
<text class="f-c" x="261.0" y="139">id_auteur#</text>
<rect class="f-box" x="6" y="176" width="146" height="172" rx="6"/>
<path class="f-tree" d="M6,208 H152"/>
<text class="f-c f-b" x="79.0" y="197">COMMANDES</text>
<text class="f-c f-b" x="79.0" y="227">id_commande</text>
<path class="f-rule" d="M29.5,231 H128.5"/>
<text class="f-c" x="79.0" y="255">date_commande</text>
<rect class="f-a" x="7" y="264" width="144" height="28" rx="0"/>
<text class="f-c" x="79.0" y="283">id_livre#</text>
<text class="f-c" x="79.0" y="311">nb_exemplaires</text>
<text class="f-c" x="79.0" y="339">statut</text>
<path class="f-line" d="M188,134.0 H166 V50.0 H164"/>
<polygon class="f-head" points="153,50.0 164,44.0 164,56.0"/>
<circle class="f-ink" cx="188" cy="134.0" r="3"/>
<path class="f-line" d="M152,278.0 H176 V50.0 H176"/>
<polygon class="f-head" points="187,50.0 176,44.0 176,56.0"/>
<circle class="f-ink" cx="152" cy="278.0" r="3"/>
</svg>
</figure>

<p class="caption">The tables after Step 2, with the two foreign keys of Step 3 (fk_livres_auteurs and fk_cmd_livres). The arrows run from child to parent: create AUTEURS, then LIVRES, then COMMANDES, and drop them in the opposite order.</p>


**Step 3: constraints (teacher's correction).**

```sql
ALTER TABLE livres ADD CONSTRAINT chk_prix CHECK (prix >= 0);
ALTER TABLE commandes ADD CONSTRAINT chk_nb CHECK (nb_exemplaires >= 1);
ALTER TABLE commandes DROP CONSTRAINT chk_nb;
```

**The two named foreign keys.** The correction does not write `fk_livres_auteurs` and `fk_cmd_livres`, because Step 1 already made both foreign keys with `REFERENCES`. Oracle gave them its own names. Adding them again with the asked names is refused:

```text
ALTER TABLE livres ADD CONSTRAINT fk_livres_auteurs FOREIGN KEY (id_auteur) REFERENCES auteurs(id_auteur)
ORA-02275: such a referential constraint already exists in the table
```

The list of constraints after Step 3 shows the names Oracle chose (the numbers change from one database to another):

| Table | Constraint | Type |
| --- | --- | --- |
| AUTEURS | SYS_C008328 | C (the NOT NULL on nom) |
| AUTEURS | SYS_C008329 | P |
| COMMANDES | CHK_NB | C |
| COMMANDES | SYS_C008332 | P |
| COMMANDES | SYS_C008333 | R (foreign key) |
| LIVRES | CHK_PRIX | C |
| LIVRES | SYS_C008330 | P |
| LIVRES | SYS_C008331 | R (foreign key) |
| LIVRES | SYS_C008334 | C (the NOT NULL on prix) |

So if the exam asks for named foreign keys in Step 3, leave `REFERENCES` out of Step 1 (keep `id_auteur NUMBER` and `id_livre NUMBER`), then write in Step 3:

```sql
ALTER TABLE livres ADD CONSTRAINT fk_livres_auteurs
  FOREIGN KEY (id_auteur) REFERENCES auteurs(id_auteur);
ALTER TABLE commandes ADD CONSTRAINT fk_cmd_livres
  FOREIGN KEY (id_livre) REFERENCES livres(id_livre);
```

This version was also run: both commands give `Table altered.`.

**Step 4: rename, then drop (teacher's correction).**

```sql
ALTER TABLE commandes RENAME TO ventes;
DROP TABLE ventes;
```

`Table altered.` then `Table dropped.`. No other table points to VENTES, so a plain `DROP TABLE` works. Dropping LIVRES instead would need `CASCADE CONSTRAINTS` while a table still points to it.

The correction ends with this summary of the commands:

| Command | What it does |
| --- | --- |
| `ADD` | add a column |
| `MODIFY` | change a type or NOT NULL |
| `DROP COLUMN` | remove a column |
| `RENAME COLUMN ... TO ...` | rename a column |
| `ADD CONSTRAINT` | add a constraint |
| `DROP CONSTRAINT` | remove a constraint |
| `RENAME TO` | rename a table |
| `DROP TABLE` | remove a table |

The correction's summary writes "ADD COLUMN". In an Oracle command you write only `ADD`: `ALTER TABLE auteurs ADD COLUMN email VARCHAR2(100)` is refused with `ORA-00904: : invalid identifier`.

</details>

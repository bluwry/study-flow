---
id: db-ch4-lcd-exercice
subject: database
type: past-exam
kind: td
year: 2026
session: Chapitre 4 LCD
duration_min: 30
lang: fr
source: ISIMM L2 Info, "Exercice_LCD" and its "Correction" posted with chapter 4 on 4 Dec 2026. The solution follows the teacher's correction. Every command was run on Oracle Database XE 21c with the three users really created (as SYSTEM, tables owned by a user univ, with two test students), and the outputs below are copied from those runs. Question 3 of the correction is refused by Oracle; the working command is given.
---

## Terms

privilège :: right, permission
accorder :: to grant
retirer :: to revoke, take back
consulter :: to read (SELECT)
inscrit :: enrolled
politique :: policy, rule
vue :: view, a saved SELECT that looks like a table

### Exercice : droits sur la base de l'université
topics: [data-control]

L'université possède déjà trois utilisateurs :

- admin : administrateur système
- profA : enseignant
- etuB : étudiant

La base de données contient les tables :

- Etudiant(idEtu, nom, niveau)
- Cours(idCours, intitule, credit)
- Inscription(idEtu, idCours, note)

Questions :

1. Donner tous les privilèges sur toutes les tables à admin, avec la possibilité d'accorder ces privilèges à d'autres utilisateurs.
2. Attribuer à profA :
   a) le droit de consulter Etudiant, Cours et Inscription ;
   b) le droit de modifier uniquement la colonne note dans Inscription.
3. Retirer à profA le droit de modifier les notes.
4. Mettre en place une politique empêchant profA de voir les notes mais permettant de voir les étudiants inscrits.

<details><summary>Solution</summary>

All commands are typed by the owner of the tables. In the run below, that owner is the user `univ`, so the other users write `univ.Inscription`.

**1. All rights for admin, passable to others.** A `GRANT` names one object, so there is one command per table. `WITH GRANT OPTION` is the "possibility to give them to others".

```sql
GRANT ALL PRIVILEGES ON Etudiant TO admin WITH GRANT OPTION;
GRANT ALL PRIVILEGES ON Cours TO admin WITH GRANT OPTION;
GRANT ALL PRIVILEGES ON Inscription TO admin WITH GRANT OPTION;
```

Each answers `Grant succeeded.`. To check the option, admin passed a right on: `GRANT SELECT ON univ.Cours TO etuB;` also gave `Grant succeeded.`.

<figure class="fig">
<svg viewBox="0 0 340 538" role="img" aria-label="Revoking from admin also removes what admin passed on to etuB">
<rect class="f-a" x="90" y="4" width="160" height="46" rx="10"/>
<text class="f-c f-b" x="170.0" y="24">univ</text>
<text class="f-xs" x="170.0" y="42">owner of the tables</text>
<path class="f-line" d="M170,50 L170,66 L84,66 L84,89"/>
<polygon class="f-head" points="84,100 78,89 90,89"/>
<path class="f-line" d="M170,66 L256,66 L256,89"/>
<polygon class="f-head" points="256,100 250,89 262,89"/>
<rect class="f-box" x="8" y="100" width="152" height="46" rx="10"/>
<text class="f-c f-b" x="84.0" y="120">admin</text>
<text class="f-xs" x="84.0" y="138">WITH GRANT OPTION</text>
<rect class="f-box" x="186" y="100" width="140" height="46" rx="10"/>
<text class="f-c f-b" x="256.0" y="120">profA</text>
<text class="f-xs" x="256.0" y="138">from univ</text>
<path class="f-line" d="M84,146 L84,177"/>
<polygon class="f-head" points="84,188 78,177 90,177"/>
<text class="f-xs f-l" x="94" y="172">passed on by admin</text>
<rect class="f-box" x="8" y="188" width="152" height="46" rx="10"/>
<text class="f-c f-b" x="84.0" y="208">etuB</text>
<text class="f-xs" x="84.0" y="226">from admin</text>
<path class="f-tree" d="M10,250 H330"/>
<rect class="f-y" x="20" y="262" width="300" height="28" rx="14"/>
<text class="f-c f-s f-yt" x="170" y="281">REVOKE ... FROM admin</text>
<rect class="f-a" x="90" y="304" width="160" height="46" rx="10"/>
<text class="f-c f-b" x="170.0" y="324">univ</text>
<text class="f-xs" x="170.0" y="342">owner of the tables</text>
<path class="f-line-r f-dash" d="M170,350 L170,366 L84,366 L84,389"/>
<polygon class="f-head-r" points="84,400 78,389 90,389"/>
<path class="f-line" d="M170,366 L256,366 L256,389"/>
<polygon class="f-head" points="256,400 250,389 262,389"/>
<rect class="f-r" x="8" y="400" width="152" height="46" rx="10"/>
<text class="f-c f-b" x="84.0" y="420">admin</text>
<text class="f-xs" x="84.0" y="438">lost it</text>
<rect class="f-g" x="186" y="400" width="140" height="46" rx="10"/>
<text class="f-c f-b" x="256.0" y="420">profA</text>
<text class="f-xs" x="256.0" y="438">keeps it</text>
<path class="f-line-r f-dash" d="M84,446 L84,477"/>
<polygon class="f-head-r" points="84,488 78,477 90,477"/>
<text class="f-xs f-l" x="94" y="472">passed on by admin</text>
<rect class="f-r" x="8" y="488" width="152" height="46" rx="10"/>
<text class="f-c f-b" x="84.0" y="508">etuB</text>
<text class="f-xs" x="84.0" y="526">lost it too</text>
</svg>
</figure>

<p class="caption">Top: after questions 1 and 2a, admin got its rights from univ with the option and passed SELECT on Cours to etuB; profA got its rights straight from univ. Bottom: if univ later revokes admin's rights, Oracle also takes back what admin passed on, so etuB loses SELECT on Cours. profA keeps everything, because univ gave it directly. univ cannot revoke etuB's right itself (ORA-01927): only the user who granted a right can revoke it.</p>


**2a. profA may read the three tables.**

```sql
GRANT SELECT ON Etudiant TO profA;
GRANT SELECT ON Cours TO profA;
GRANT SELECT ON Inscription TO profA;
```

**2b. profA may change the column note only.** The column goes in brackets after `UPDATE`:

```sql
GRANT UPDATE (note) ON Inscription TO profA;
```

Run as profA, a change to `note` works and a change to another column is refused:

```text
UPDATE univ.Inscription SET note = 15 WHERE idEtu = 2 AND idCours = 10;
1 row updated.

UPDATE univ.Inscription SET idCours = 11 WHERE idEtu = 2;
ORA-01031: insufficient privileges
```

**3. Take back the right to change marks.** The correction writes:

```sql
REVOKE UPDATE (note) ON Inscription FROM profA;
```

Oracle refuses it. `REVOKE` takes no column list:

```text
ORA-01750: UPDATE/REFERENCES may only be REVOKEd from the whole table, not by column
```

The command that works takes `UPDATE` back on the whole table. profA only had it on `note`, so it removes exactly that right:

```sql
REVOKE UPDATE ON Inscription FROM profA;
```

```text
Revoke succeeded.
```

In the exam, write this second command. You can add one line saying that Oracle does not revoke by column.

**4. See the enrolled students, not the marks.** A view is a saved `SELECT` that looks like a table. This one keeps every column of Inscription except `note`. Give profA the view, then take away the table itself (the correction's commands):

```sql
CREATE VIEW InscriptionsSansNotes AS
SELECT idEtu, idCours FROM Inscription;

GRANT SELECT ON InscriptionsSansNotes TO profA;
REVOKE SELECT ON Inscription FROM profA;
```

The owner needs the right `CREATE VIEW` for the first command. Run as profA afterwards:

```text
SELECT * FROM univ.InscriptionsSansNotes;

     IDETU    IDCOURS
---------- ----------
         1         10
         2         10

SELECT note FROM univ.Inscription;
ORA-00942: table or view does not exist
```

profA sees who is enrolled in which course, and Inscription no longer exists for profA at all. The `REVOKE SELECT` matters: without it, profA could still read the marks in the table.

<figure class="fig">
<svg viewBox="0 0 340 280" role="img" aria-label="profA reads the view without the note column, not the table">
<text class="f-b f-l" x="14" y="20">Inscription (table)</text>
<rect class="f-box" x="14" y="30" width="216" height="34" rx="6"/>
<rect class="f-r" x="158" y="31" width="71" height="32"/>
<path class="f-tree" d="M86,30 V64"/><path class="f-tree" d="M158,30 V64"/>
<text class="f-c" x="50" y="52">idEtu</text>
<text class="f-c" x="122" y="52">idCours</text>
<text class="f-c" x="194" y="52">note</text>
<path class="f-line" d="M86,64 V122"/><polygon class="f-head" points="86,133 80,122 92,122"/>
<text class="f-xs f-l" x="94" y="92">CREATE VIEW ...</text>
<text class="f-xs f-l" x="94" y="110">SELECT idEtu, idCours</text>
<text class="f-b f-l" x="14" y="152">InscriptionsSansNotes (view)</text>
<rect class="f-a" x="14" y="162" width="144" height="34" rx="6"/>
<path class="f-tree" d="M86,162 V196"/>
<text class="f-c" x="50" y="184">idEtu</text>
<text class="f-c" x="122" y="184">idCours</text>
<rect class="f-box" x="246" y="230" width="84" height="40" rx="10"/><text class="f-c f-b" x="288" y="255">profA</text>
<path class="f-line" d="M266,230 V179 H170"/><polygon class="f-head" points="159,179 170,173 170,185"/>
<text class="f-xs f-e" x="258" y="212">GRANT SELECT</text>
<path class="f-line-r f-dash" d="M310,230 V47 H242"/><polygon class="f-head-r" points="231,47 242,41 242,53"/>
<text class="f-xs f-bad f-e" x="302" y="84">REVOKE</text><text class="f-xs f-bad f-e" x="302" y="102">SELECT</text>
<text class="f-s f-l" x="14" y="230">profA reads the view:</text><text class="f-s f-l" x="14" y="250">who is enrolled where,</text><text class="f-s f-l" x="14" y="270">never the marks</text>
</svg>
</figure>

<p class="caption">The view keeps two of the three columns. profA is given the view and loses the table, so the marks are out of reach.</p>


**Why not `GRANT SELECT (idEtu, idCours) ON Inscription TO profA`?** The chapter 4 slides show a column list after `SELECT` (`GRANT SELECT(nom, salaire) ON Employe TO user3`). Oracle accepts a column list only after `INSERT`, `UPDATE` and `REFERENCES`, and refuses it after `SELECT`:

```text
GRANT SELECT(nom, niveau) ON Etudiant TO etuB
ORA-00969: missing ON keyword
```

That is why question 4 uses a view.

</details>

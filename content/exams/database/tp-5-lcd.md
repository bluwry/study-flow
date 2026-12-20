---
id: db-tp-5-lcd
subject: database
type: past-exam
kind: td
year: 2026
session: TP 5 LCD
duration_min: 90
lang: fr
source: ISIMM L2 Info, TP N° 5 "Langage de Contrôle de Données (LCD)" 2026/2027 (statement tp5.pdf) and its correction correctiontp5.pdf posted on 8 Dec 2026. Solutions are the posted correction. Every command was run on Oracle Database XE 21c, with the TP 4 tables created in the SYSTEM schema as in the TP, and the results below are copied from those runs. Every result matched the correction.
---

## Terms

utilisateur :: user (an account that can connect)
droit, privilège :: right, privilege
rôle :: role, a named bundle of rights
alimenter un rôle :: to put rights into a role
activer un rôle :: to switch a role on (SET ROLE)
se connecter :: to log in (CONNECT)
justifiez :: explain why

### Exercice 1 : création des utilisateurs et attribution de droits
topics: [data-control]

Les exercices de ce TP utilisent les tables PILOTE, AVION et VOL du TP 4. Pour chacune des questions suivantes, exécutez les commandes SQL nécessaires. Précisez le résultat obtenu et justifiez votre réponse en cas d'erreur.

1. Créer les deux utilisateurs user1 et user2 identifiés respectivement par les mots de passe password1 et password2.
2. Donner tous les droits pour user1 sur la table AVION.
3. Donner le droit SELECT pour user1 sur la table PILOTE.
4. Se connecter en tant que user1.
5. Afficher la liste des avions.
6. Ajouter un nouvel avion.
7. Modifier le type de l'avion que nous venons d'insérer.
8. Supprimer cet avion.
9. Supprimer le droit d'insertion dans la table AVION pour user1.
10. Ajouter un nouvel avion.
11. Afficher la liste des pilotes.
12. Se connecter en tant que user2.
13. Afficher la liste des pilotes.
14. Supprimer le pilote DUPONT.

<details><summary>Solution</summary>

**Questions 1 to 3, as SYSTEM.** A new user cannot even log in: `CREATE SESSION` is the right to connect.

```sql
CREATE USER user1 IDENTIFIED BY password1;
GRANT CREATE SESSION TO user1;
CREATE USER user2 IDENTIFIED BY password2;
GRANT CREATE SESSION TO user2;

GRANT ALL ON SYSTEM.avion TO user1;
GRANT SELECT ON SYSTEM.pilote TO user1;
```

`User created.` twice, then `Grant succeeded.` four times.

**Question 4.** `CONNECT user1/password1` : connected. (In SQL Developer, open a new connection for user1.)

**Questions 5 to 8, as user1.** The table belongs to SYSTEM, so its name is written `SYSTEM.avion`. user1 has every right on it.

```sql
SELECT * FROM SYSTEM.avion;
INSERT INTO SYSTEM.avion VALUES (10, 'A321', 200, 'Airbus');
UPDATE SYSTEM.avion SET type = 'A380' WHERE idavion = 10;
DELETE FROM SYSTEM.avion WHERE idavion = 10;
```

The 9 planes are shown, then `1 row created.`, `1 row updated.`, `1 row deleted.`.

**Question 9.** Only the user who gave a right can take it back, so reconnect as SYSTEM first. Typed by user1, the command is refused:

```text
REVOKE INSERT ON SYSTEM.avion FROM user1
ORA-01749: you may not GRANT/REVOKE privileges to/from yourself
```

As SYSTEM:

```sql
REVOKE INSERT ON SYSTEM.avion FROM user1;
```

```text
Revoke succeeded.
```

**Who holds what after question 9** (as SYSTEM gave it):

| User | On AVION | On PILOTE | On VOL |
| --- | --- | --- | --- |
| user1 | every right except `INSERT` | `SELECT` | nothing |
| user2 | nothing | nothing | nothing |

Read each later question against this table. The right is in the cell: the command works. No right at all on the table (user2): ORA-00942. Some rights on the table, but not this one (user1 and `INSERT` on AVION): ORA-01031.

**Question 10, as user1 again.**

```text
INSERT INTO SYSTEM.avion VALUES (10, 'A321', 200, 'Airbus')
ORA-01031: insufficient privileges
```

Justification: `INSERT` was removed at question 9. user1 still has the other rights on AVION, so Oracle sees the table and says the right is missing.

**Question 11.** `SELECT * FROM SYSTEM.pilote;` works: the 8 pilots are shown, thanks to question 3.

**Questions 12 to 14, as user2.**

```text
SELECT * FROM SYSTEM.pilote
ORA-00942: table or view does not exist

DELETE FROM SYSTEM.pilote WHERE UPPER(nom) = 'DUPONT'
ORA-00942: table or view does not exist
```

Justification: user2 has no right at all on PILOTE, so for user2 the table does not exist. Compare with question 10: ORA-01031 means "you see the table but lack this right", ORA-00942 means "you have no right on it at all".

`UPPER(nom) = 'DUPONT'` finds the row stored as `'Dupont'`: text comparisons are case-sensitive.

</details>

### Exercice 2 : création et attribution des rôles
topics: [data-control]

Pour chacune des questions suivantes, exécutez les commandes SQL nécessaires. Précisez le résultat obtenu et justifiez votre réponse en cas d'erreur.

1. Créer les rôles voir_base et modif_supp_base identifiés respectivement par les mots de passe pass1 et pass2.
2. Alimenter le rôle voir_base par le droit de consultation des tables PILOTE, AVION et VOL.
3. Alimenter le rôle modif_supp_base par les droits de modification et de suppression pour les tables PILOTE, AVION et VOL.
4. Créer l'utilisateur user3 identifié par le mot de passe password3, et lui affecter le rôle voir_base.
5. Se connecter avec user3.
6. Activer le rôle voir_base.
7. Afficher tous les avions et tous les pilotes.
8. Supprimer le pilote MARTIN.

<details><summary>Solution</summary>

**Questions 1 to 4, as SYSTEM.** A role is filled with `GRANT ... TO role`, then the role itself is given like a right.

```sql
CREATE ROLE voir_base IDENTIFIED BY pass1;
CREATE ROLE modif_supp_base IDENTIFIED BY pass2;

GRANT SELECT ON SYSTEM.pilote TO voir_base;
GRANT SELECT ON SYSTEM.avion TO voir_base;
GRANT SELECT ON SYSTEM.vol TO voir_base;

GRANT UPDATE, DELETE ON SYSTEM.pilote TO modif_supp_base;
GRANT UPDATE, DELETE ON SYSTEM.avion TO modif_supp_base;
GRANT UPDATE, DELETE ON SYSTEM.vol TO modif_supp_base;

CREATE USER user3 IDENTIFIED BY password3;
GRANT CREATE SESSION TO user3;
GRANT voir_base TO user3;
```

`Role created.` twice, `Grant succeeded.` for each `GRANT`, `User created.`.

**Question 5.** `CONNECT user3/password3` : connected.

**Question 6. Why activate the role?** A role protected by a password is off when user3 logs in. Before `SET ROLE`, the run gave:

```text
SELECT role FROM session_roles;
no rows selected

SELECT COUNT(*) FROM SYSTEM.avion;
ORA-00942: table or view does not exist
```

```sql
SET ROLE voir_base IDENTIFIED BY pass1;
```

```text
Role set.
```

**Question 7.**

```sql
SELECT * FROM SYSTEM.avion;
SELECT * FROM SYSTEM.pilote;
```

Both work: the 9 planes and the 8 pilots are shown, through the `SELECT` rights of voir_base.

**Question 8.**

```text
DELETE FROM SYSTEM.pilote WHERE UPPER(nom) = 'MARTIN'
ORA-01031: insufficient privileges
```

Justification: voir_base holds only `SELECT`. `DELETE` is in modif_supp_base, which was never given to user3. Trying `SET ROLE modif_supp_base IDENTIFIED BY pass2` as user3 gives `ORA-01924: role 'MODIF_SUPP_BASE' not granted or does not exist`.

<figure class="fig">
<svg viewBox="0 0 340 306" role="img" aria-label="voir_base reaches user3, modif_supp_base does not">
<rect class="f-box" x="14" y="4" width="96" height="34" rx="6"/>
<text class="f-c f-b" x="62" y="27">PILOTE</text>
<path class="f-line" d="M62,38 V54"/>
<rect class="f-box" x="122" y="4" width="96" height="34" rx="6"/>
<text class="f-c f-b" x="170" y="27">AVION</text>
<path class="f-line" d="M170,38 V54"/>
<rect class="f-box" x="230" y="4" width="96" height="34" rx="6"/>
<text class="f-c f-b" x="278" y="27">VOL</text>
<path class="f-line" d="M278,38 V54"/>
<path class="f-line" d="M62,54 H278"/>
<path class="f-line" d="M89,54 V93"/>
<polygon class="f-head" points="89,104 83,93 95,93"/>
<path class="f-line" d="M250,54 V93"/>
<polygon class="f-head" points="250,104 244,93 256,93"/>
<text class="f-xs f-l" x="97" y="84">SELECT</text>
<text class="f-xs f-l" x="258" y="78">UPDATE,</text>
<text class="f-xs f-l" x="258" y="96">DELETE</text>
<rect class="f-a" x="14" y="104" width="150" height="48" rx="10"/>
<text class="f-c f-b" x="89.0" y="124">voir_base</text>
<text class="f-xs" x="89.0" y="143">password pass1</text>
<rect class="f-p" x="170" y="104" width="160" height="48" rx="10"/>
<text class="f-c f-b" x="250.0" y="124">modif_supp_base</text>
<text class="f-xs" x="250.0" y="143">password pass2</text>
<path class="f-line" d="M89,152 V203"/>
<polygon class="f-head" points="89,214 83,203 95,203"/>
<text class="f-xs f-l" x="97" y="178">GRANT voir_base</text>
<text class="f-xs f-l" x="97" y="196">TO user3</text>
<rect class="f-box" x="14" y="214" width="150" height="48" rx="10"/>
<text class="f-c f-b" x="89" y="234">user3</text>
<text class="f-xs" x="89" y="253">after SET ROLE</text>
<path class="f-line-r f-dash" d="M250,152 V238 H176"/>
<polygon class="f-head-r" points="165,238 176,232 176,244"/>
<text class="f-xs f-bad f-l" x="184" y="262">never granted</text>
<text class="f-s" x="170" y="296">Q8 DELETE as user3: ORA-01031</text>
</svg>
</figure>

<p class="caption">The rights go from the tables into the two roles, and only voir_base goes on to user3. modif_supp_base holds DELETE but never reaches user3, so question 8 is refused with ORA-01031: user3 sees PILOTE through voir_base, but lacks the right to delete.</p>


</details>

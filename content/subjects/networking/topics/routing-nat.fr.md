---
id: routing-nat
title: Routage, NAT, PAT et ACL
lang: fr
---

## Learn

### Ce que fait un routeur

Quand un paquet doit passer d'un réseau à un autre, un **routeur** choisit le meilleur chemin. Un routeur :

- connaît les réseaux auxquels il est **directement connecté** ;
- apprend les autres réseaux par des routes configurées ou apprises (statiques ou dynamiques) ;
- utilise sa **table de routage** pour transférer les paquets.

À chaque routeur, l'IP source et l'IP de destination sont lues, la bonne route est trouvée, les adresses MAC sont réécrites, et les adresses IP restent les mêmes. Le champ TTL de l'en-tête IP est aussi décrémenté à chaque saut.

### La table de routage

Une ligne de la table de routage contient : le protocole (comment la route a été apprise), le réseau de destination, le prochain saut, le coût et l'interface de sortie.

| Protocole | Destination | Prochain saut | Interface |
| --- | --- | --- | --- |
| C (connecté) | 1.0.0.0/8 | aucun | if1 |
| RIP | 3.0.0.0/8 | 2.0.0.2 | if2 |

- Route **connectée** : le réseau est directement sur une interface locale.
- Route **statique (configurée)** : ajoutée à la main par un administrateur.
- Route **dynamique** : apprise par un protocole de routage comme RIP ou OSPF.

### La passerelle par défaut

La **passerelle par défaut** est la route `0.0.0.0/0`. Elle sert quand la destination n'est trouvée nulle part ailleurs dans la table. Chaque hôte est configuré avec : adresse IP, masque, passerelle par défaut (et un serveur DNS). Les interfaces des routeurs sont configurées à la main.

### Choisir entre plusieurs routes

Le routeur choisit la route la **plus spécifique**, c'est-à-dire celle qui a le masque le plus long.

Exemple : les routes `10.0.0.0/8` et `10.0.1.0/24` correspondent toutes deux à `10.0.1.5`. Le `/24` l'emporte, car il couvre moins d'adresses, donc il est plus précis.

### Routage statique ou dynamique

| | Statique | Dynamique |
| --- | --- | --- |
| Routes | Écrites à la main | Mises à jour par un protocole |
| Adapté à | Petits réseaux | Grands réseaux |
| Avantage | Simple, stable | Tolère les pannes (bascule sur une autre route) |
| Inconvénient | Pas d'adaptation automatique (une route morte reste) | Plus complexe |

### RIP ou OSPF (en bref)

- **RIP** : vecteur de distance. Chaque routeur envoie périodiquement sa table à ses voisins. Simple, lent.
- **OSPF** : état de liens. Chaque routeur connaît l'état de tous les liens et calcule le plus court chemin. Plus rapide, meilleur pour les grands réseaux.

Les protocoles IGP (RIP, OSPF) fonctionnent à l'intérieur d'un système autonome. Les EGP (BGP) relient les systèmes autonomes. La leçon sur RIP va plus loin.

### NAT

Un réseau privé ne peut pas aller tel quel sur Internet. Un routeur **NAT** traduit entre les adresses privées du LAN et une adresse publique du routeur.

1. Un client privé `192.168.0.10` contacte un serveur sur Internet.
2. Le routeur remplace l'adresse source privée par sa propre adresse publique.
3. Le serveur répond à cette adresse publique, donc la réponse arrive au routeur.
4. Le routeur inverse la traduction et envoie la réponse à la bonne machine interne.

### PAT

Si deux machines utilisent le même port source, le routeur ne pourrait pas distinguer leurs réponses. Le **PAT** (traduction d'adresse et de port) change aussi le **port**, pour que chaque connexion ait une paire (IP, port) publique unique.

| (IP, port) privé | (IP, port) public |
| --- | --- |
| 10.0.0.1, 10 | 1.0.0.1, 100 |
| 172.10.0.5, 10 | 1.0.0.1, 101 |

Ce tableau est l'exemple du cours. Attention : `172.10.0.5` n'est pas vraiment une adresse privée, car le bloc privé va de `172.16.0.0` à `172.31.255.255`. Sur un vrai LAN tu verrais plutôt `172.16.0.5`.

**Trois types de NAT** (question classique : « quel type de NAT est utilisé ? ») :

- **NAT statique** : une adresse privée est toujours traduite vers la même adresse publique (1 pour 1). Sert pour un serveur interne qui doit être joignable de l'extérieur.
- **NAT dynamique** : les adresses privées prennent une adresse publique libre dans un **pool**, une adresse publique par machine active.
- **PAT** (NAT overload) : beaucoup d'adresses privées partagent **une seule** adresse publique, et le routeur distingue les connexions par le **port** public. Tu le reconnais dans une table où la même IP publique apparaît avec des ports publics différents.

Exemple complet : `192.168.1.10:4567` envoie du HTTP à `200.0.0.1`. Le routeur NAT/PAT réécrit la source en `41.226.10.5:40001`. Le serveur répond à `41.226.10.5:40001`. Le routeur consulte sa table et livre la réponse à `192.168.1.10:4567`.

<figure class="fig">
<svg viewBox="0 0 340 294" role="img" aria-label="PAT réécrit l'adresse et le port source">
<rect class="f-a" x="3" y="2" width="107" height="62" rx="4"/>
<text class="f-s f-ink f-b" x="57" y="29.7">Hôte</text>
<text class="f-xs" x="57" y="45.7">192.168.1.10</text>
<rect class="f-a" x="116" y="2" width="107" height="62" rx="4"/>
<text class="f-s f-ink f-b" x="170" y="21.7">Routeur</text>
<text class="f-xs" x="170" y="37.7">NAT/PAT</text>
<text class="f-xs" x="170" y="53.7">41.226.10.5</text>
<rect class="f-a" x="230" y="2" width="107" height="62" rx="4"/>
<text class="f-s f-ink f-b" x="283" y="29.7">Serveur</text>
<text class="f-xs" x="283" y="45.7">200.0.0.1</text>
<path class="f-conn f-dash" d="M57,64 V292 M170,64 V292 M283,64 V292"/>
<text class="f-s f-ink f-halo" x="113" y="95.0">src 192.168.1.10:4567</text>
<text class="f-s f-ink f-halo" x="113" y="112.0">dst 200.0.0.1</text>
<path class="f-line" d="M57,124 L160.0,124"/>
<polygon class="f-head" points="168.0,124 157.0,118 157.0,130"/>
<text class="f-s f-ink f-halo" x="227" y="155.0">src 41.226.10.5:40001</text>
<text class="f-s f-ink f-halo" x="227" y="172.0">dst 200.0.0.1</text>
<path class="f-line" d="M170,184 L273.3,184"/>
<polygon class="f-head" points="281.3,184 270.3,178 270.3,190"/>
<text class="f-s f-ink f-halo" x="227" y="215.0">dst 41.226.10.5:40001</text>
<path class="f-line" d="M283,227 L180.0,227"/>
<polygon class="f-head" points="172.0,227 183.0,221 183.0,233"/>
<text class="f-s f-ink f-halo" x="113" y="258.0">dst 192.168.1.10:4567</text>
<path class="f-line" d="M170,270 L66.7,270"/>
<polygon class="f-head" points="58.7,270 69.7,264 69.7,276"/>
</svg>
</figure>

### Les listes d'accès (ACL)

*Cette partie vient des exercices de révision postés par le prof le 16 décembre (exercices.pdf, exercice 2 C). Les chapitres ne couvrent pas les ACL, donc les règles ci-dessous sont celles de Cisco.*

Une **ACL** (liste de contrôle d'accès) est une liste de règles sur un routeur. Chaque règle dit **permit** (autoriser) ou **deny** (interdire) pour les paquets qui la vérifient. Le routeur lit la liste **de haut en bas** et s'arrête à la **première règle qui correspond**. À la fin de chaque liste, il y a une règle invisible, **deny any** : un paquet qui n'a rien vérifié est jeté.

| Type | Numéros | Ce qu'elle regarde | Où la placer |
| --- | --- | --- | --- |
| **Standard** | 1 à 99 | L'IP source seulement | Près de la **destination** |
| **Étendue** | 100 à 199 | Protocole, source, destination, port | Près de la **source** |

Une ACL standard ne connaît que l'émetteur. Mets-la près de la destination, sinon elle bloque l'émetteur partout. Une ACL étendue sait exactement quoi arrêter, donc arrête le trafic le plus tôt possible.

**Écrire les adresses.** Une ACL utilise un **masque générique** (wildcard), l'inverse d'un masque de sous-réseau : un bit à 0 doit correspondre, un bit à 1 peut valoir n'importe quoi.

- `193.48.29.0 0.0.0.255`, c'est tout le réseau 193.48.29.0/24.
- `host 193.48.29.2`, c'est une seule machine (pareil que `193.48.29.2 0.0.0.0`).
- `any`, c'est toutes les adresses (pareil que `0.0.0.0 255.255.255.255`).

**Format d'une règle** (étendue) :

```
access-list 101 permit tcp host 193.48.29.2 any eq 80
                 action proto  source        dest port
```

Ports à connaître : Telnet 23, SMTP 25, DNS 53 (UDP et TCP), HTTP 80.

**L'appliquer.** Une liste ne fait rien tant que tu ne la mets pas sur une interface, dans un sens :

```
interface g0/0
 ip access-group 101 in
```

`in` filtre les paquets qui entrent dans le routeur par cette interface, `out` ceux qui en sortent. Une seule ACL par interface et par sens. Pour filtrer le Telnet vers le routeur lui-même, mets une ACL standard sur les lignes virtuelles : `line vty 0 4`, puis `access-class 10 in`.

<details><summary>Vérifie-toi : une ACL n'a que des règles deny. Qu'est-ce qui passe ?</summary>

Rien. Le trafic que tes règles n'interdisent pas est quand même jeté par le **deny any** invisible de la fin. C'est pour ça que les listes qui bloquent quelques choses finissent par `permit ip any any`.

</details>

## Learn (beginner)

### Le routeur est un bureau de poste

Un colis arrive. Le guichetier regarde l'**adresse de destination** et consulte un gros livre (la table de routage) pour choisir la route. Il n'ouvre pas le colis. Il change seulement l'étiquette de transport (MAC), et l'adresse finale (IP) reste.

### Où va le colis si je ne connais pas la route ?

Il y a une règle à la fin du livre : « Si tu ne trouves rien, envoie-le à la grande ville. » C'est la **passerelle par défaut**. Chaque machine en a une.

### La règle la plus précise gagne

Deux règles : « tout ce qui commence par 10 va sur la route A » et « tout ce qui commence par 10.0.1 va sur la route B ». Un colis pour `10.0.1.5` correspond aux deux. La seconde est plus précise, donc c'est la route B. Masque plus long veut dire plus précis.

### Statique ou dynamique ?

- Le **statique**, c'est une carte dessinée à la main. Facile, mais si un pont s'effondre, la carte est fausse.
- Le **dynamique**, c'est un GPS qui apprend les routes fermées et trouve un autre chemin. Plus malin, mais plus lourd.

### NAT, c'est l'accueil de l'immeuble

Dans un immeuble, beaucoup de personnes ont des numéros de poste privés. Quand elles appellent l'extérieur, l'accueil utilise le **seul numéro public** de l'immeuble. La personne à l'extérieur ne voit que le numéro de l'immeuble. Quand la réponse arrive, l'accueil sait à qui la passer.

### PAT, c'est le détail en plus

Deux personnes ont appelé l'extérieur en même temps et ont toutes deux utilisé « la ligne 10 ». L'accueil ne peut pas savoir qui est qui. Alors il donne à chaque appel un **nouveau numéro de ligne** (le port) et le note dans un carnet. C'est le PAT.

### La liste du gardien (ACL)

Un routeur peut tenir une **liste du gardien**, appelée ACL. Chaque ligne dit « laisse entrer » (**permit**) ou « refuse » (**deny**) pour un type de paquet. Le gardien lit les lignes dans l'ordre et suit la **première** ligne qui correspond. Si aucune ligne ne correspond, la réponse est **non** : chaque liste finit par un « tout interdire » caché.

- Une liste **standard** (numéros 1 à 99) regarde seulement qui envoie. Mets-la près de la destination.
- Une liste **étendue** (numéros 100 à 199) regarde aussi le protocole, la destination et le port. Mets-la près de la source.
- `host 10.0.0.5` veut dire une machine, `any` veut dire tout le monde, et `10.0.0.0 0.0.0.255` veut dire tout le réseau 10.0.0.x.

<details><summary>Essaie : pourquoi une liste qui bloque finit par <code>permit ip any any</code> ?</summary>

À cause du « tout interdire » caché à la fin. Sans cette dernière ligne, tout le trafic que tu ne voulais pas bloquer serait jeté aussi.

</details>

### Vérifie-toi

Qu'est-ce qu'une route connectée ?

<details><summary>Réponse</summary>

Un réseau directement joignable par une interface locale du routeur.

</details>

### En une phrase

Les routeurs transfèrent les paquets selon la route la plus spécifique de leur table, et le NAT/PAT permet à beaucoup de machines privées de partager une adresse publique en mémorisant des paires (IP, port).

## Key points

- Le routeur utilise sa table, réécrit les MAC, garde les IP, décrémente le TTL.
- Types de routes : connectée, statique, dynamique (RIP, OSPF).
- Passerelle par défaut = 0.0.0.0/0.
- La route la plus spécifique (masque le plus long) gagne.
- Statique : simple, pas d'adaptation. Dynamique : tolérant aux pannes, plus complexe.
- NAT : adresse privée vers adresse publique. PAT : traduit aussi le port.
- Les adresses privées ne sont pas routables sur Internet.

## Cards

Q: Que fait un routeur des adresses MAC et IP ?
A: Il réécrit les adresses MAC à chaque saut et garde les adresses IP inchangées.

Q: Qu'est-ce qu'une route connectée ?
A: Un réseau directement joignable par une interface locale du routeur.

Q: Qu'est-ce qu'une route statique ?
A: Une route ajoutée à la main par un administrateur.

Q: Qu'est-ce que la passerelle par défaut ?
A: La route 0.0.0.0/0, utilisée quand aucune autre route ne correspond.

Q: Quelle route est choisie quand plusieurs correspondent ?
A: La plus spécifique : celle au masque le plus long.

Q: Routage statique ou dynamique, différence principale ?
A: Le statique est manuel et simple mais ne s'adapte pas. Le dynamique se met à jour seul et tolère les pannes mais est plus complexe.

Q: Que fait le NAT ?
A: Il traduit les adresses privées d'un LAN en une adresse publique du routeur, et inversement.

Q: Pourquoi le PAT est-il nécessaire ?
A: Deux machines peuvent utiliser le même port source. Le PAT change le port pour distinguer les réponses.

Q: Que stocke la table NAT ?
A: La correspondance entre (IP privée, port) et (IP publique, port).

Q: Type de RIP et d'OSPF ?
A: RIP est à vecteur de distance. OSPF est à état de liens.

Q: NAT statique, NAT dynamique, PAT ?
A: Statique : une adresse privée toujours traduite vers une adresse publique. Dynamique : adresses publiques prises dans un pool. PAT : beaucoup d'adresses privées partagent une adresse publique, distinguées par le port.

Q: Dans quel ordre un routeur lit une ACL, et que devient un paquet qui ne vérifie aucune règle ?
A: De haut en bas, et la première règle qui correspond décide. Un paquet qui ne vérifie rien est jeté par le deny any caché de la fin.

Q: ACL standard ou étendue : numéros, ce qu'elles regardent, où les placer ?
A: Standard 1 à 99, IP source seulement, près de la destination. Étendue 100 à 199, protocole, source, destination et port, près de la source.

## Quiz

### Les routes 10.0.0.0/8 et 10.0.1.0/24 correspondent toutes deux. Laquelle est utilisée ?
- [ ] 10.0.0.0/8
- [x] 10.0.1.0/24
- [ ] Les deux
> Le masque le plus long est le plus spécifique.

### Qu'est-ce qu'un routeur change à chaque saut ?
- [ ] L'IP de destination
- [x] Les MAC source et destination
- [ ] Les données
> Les adresses IP restent.

### Pourquoi le PAT ?
- [ ] Pour accélérer le routage
- [x] Pour distinguer des connexions qui utilisent le même port
- [ ] Pour bloquer des ports
> Le port est aussi traduit.

### Lequel est un inconvénient du routage statique ?
- [ ] Il est complexe
- [x] Il ne s'adapte pas automatiquement quand un routeur tombe en panne
- [ ] Il consomme trop de bande passante
> Une route morte reste dans la table.

## Practice

1. Un routeur a les routes `0.0.0.0/0 via R9`, `10.0.0.0/8 via R1`, `10.5.0.0/16 via R2`. Où va un paquet pour `10.5.3.4` ?
   <details><summary>Solution</summary>

   Il correspond aux trois. Le `/16` est le plus spécifique, donc il passe par R2.

   </details>

2. Deux hôtes du LAN, `10.0.0.1:10` et `172.10.0.5:10`, envoient vers `2.0.0.1:20`. L'IP publique du routeur est `1.0.0.1`. Remplis la table PAT.
   <details><summary>Solution</summary>

   Par exemple `10.0.0.1:10` devient `1.0.0.1:100` et `172.10.0.5:10` devient `1.0.0.1:101`. Les réponses à `1.0.0.1:100` reviennent à `10.0.0.1:10`, et celles à `1.0.0.1:101` vont à `172.10.0.5:10`.

   </details>

3. Exercices de révision du 16 décembre (exercices.pdf, exercice 2 C). Le LAN est 193.48.29.0/24 et l'adresse du routeur sur ce LAN est 193.48.29.40 (la figure manque ; cette adresse vient de la correction du prof). Écris des ACL qui :
   (1) n'autorisent que les machines 193.48.29.2 et 193.48.29.4 à se connecter en Telnet sur le routeur ;
   (2) interdisent aux machines du réseau de sortir en UDP et TCP sur les ports 135, 139 et 445 ;
   (3) n'autorisent depuis l'extérieur que les services web, SMTP et DNS de la machine 193.48.29.100.
   <details><summary>Solution</summary>

   **(1) Telnet vers le routeur.** Telnet, c'est TCP port 23. Autorise les deux machines, interdis le Telnet vers le routeur pour tous les autres, puis laisse passer le reste du trafic (sinon le deny any caché le bloquerait) :

   ```
   access-list 101 permit tcp host 193.48.29.2 host 193.48.29.40 eq telnet
   access-list 101 permit tcp host 193.48.29.4 host 193.48.29.40 eq telnet
   access-list 101 deny tcp any host 193.48.29.40 eq telnet
   access-list 101 permit ip any any
   interface g0/0
    ip access-group 101 in
   ```

   C'est la réponse du prof, appliquée en entrée sur l'interface du LAN. Une façon plus courte, qui marche quelle que soit l'interface par où arrive le Telnet : une liste standard sur les lignes virtuelles.

   ```
   access-list 10 permit host 193.48.29.2
   access-list 10 permit host 193.48.29.4
   line vty 0 4
    access-class 10 in
   ```

   **(2) Bloquer les ports 135, 139 et 445 en sortie.** Un deny par protocole et par port (6 lignes), puis `permit ip any any` pour que le reste sorte quand même. La source est tout le LAN, écrite avec un masque générique :

   ```
   access-list 102 deny udp 193.48.29.0 0.0.0.255 any eq 135
   access-list 102 deny udp 193.48.29.0 0.0.0.255 any eq 139
   access-list 102 deny udp 193.48.29.0 0.0.0.255 any eq 445
   access-list 102 deny tcp 193.48.29.0 0.0.0.255 any eq 135
   access-list 102 deny tcp 193.48.29.0 0.0.0.255 any eq 139
   access-list 102 deny tcp 193.48.29.0 0.0.0.255 any eq 445
   access-list 102 permit ip any any
   ```

   C'est une liste étendue, donc place-la près de la source : en entrée sur l'interface du LAN. C'est la même chose que la correction du prof.

   **(3) Seulement web, SMTP et DNS de 193.48.29.100 depuis l'extérieur.** Les clients de l'extérieur ouvrent des connexions **vers** le serveur, donc la destination est le serveur et le port est le service. Le DNS utilise UDP et TCP 53 :

   ```
   access-list 103 permit tcp any host 193.48.29.100 eq 80
   access-list 103 permit tcp any host 193.48.29.100 eq 25
   access-list 103 permit udp any host 193.48.29.100 eq 53
   access-list 103 permit tcp any host 193.48.29.100 eq 53
   access-list 103 deny ip any any
   interface g0/1
    ip access-group 103 in
   ```

   Mets-la en entrée sur l'interface tournée vers l'extérieur. La dernière ligne est facultative (le deny any caché fait pareil), mais l'écrire montre que tu le sais.

   La correction du prof écrit cette liste avec `host 193.48.29.2` comme source et `deny any any` à la fin. La question parle de 193.48.29.100, et une règle étendue a besoin d'un protocole (`deny ip any any`), donc utilise la version ci-dessus. Si tu lis la question comme « le serveur peut joindre ces services à l'extérieur », inverse source et destination : `permit tcp host 193.48.29.100 any eq 80`, etc.

   </details>

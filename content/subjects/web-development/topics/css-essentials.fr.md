---
id: css-essentials
title: Les bases de CSS
lang: fr
---

## Learn

### Ce que fait CSS

CSS contrôle la présentation. Trois façons de l'ajouter : un fichier externe (le mieux, il sépare le contenu de la mise en page), un bloc `<style>`, ou des attributs en ligne `style="..."`.

### Les sélecteurs

| Sélecteur | Sens |
| --- | --- |
| `p` | chaque élément `<p>` |
| `.menu` | chaque élément avec class="menu" |
| `#top` | l'unique élément avec id="top" |
| `p.menu` | les éléments `<p>` qui ont la classe menu |
| `ul > li` | les `<li>` enfants directs d'un `<ul>` |
| `#menu li:first-child` | le premier `<li>` dans l'élément d'id menu |

Un id est unique. Une classe peut être réutilisée.

### Pseudo-classes des liens

- `:link` non visité, `:visited` visité, `:hover` survolé par la souris, `:focus` a le focus, `:active` **au moment du clic**.

### Les unités

`px` est fixe. `em` est **relatif à la taille de police du parent**. `%` est relatif à la taille du parent. `pt` est un point d'impression.

### Propriétés utiles

- `font-weight: bold;` pour du texte en gras.
- `border-radius: 10px;` arrondit les coins.
- `display` : `block` prend une ligne entière, `inline` suit le texte, `inline-block` suit le texte mais accepte une largeur et une hauteur. Pour transformer un élément bloc en élément en ligne, utilise `display: inline`.

### Le modèle de boîte

Chaque élément est une boîte : le contenu, puis le `padding` (marge intérieure), puis la `border` (bordure), puis la `margin` (marge extérieure) à l'extérieur.

<figure class="fig">
<svg viewBox="0 0 340 220" role="img" aria-label="Modèle de boîte CSS : le contenu dans le padding, dans la bordure, dans la marge">
<rect class="f-box f-dash" x="4" y="4" width="332" height="212" rx="6"/>
<text class="f-xs f-l" x="12" y="24">margin 20px</text>
<rect class="f-p" x="30" y="34" width="280" height="156" rx="4"/>
<text class="f-xs f-l" x="38" y="54">border 2px</text>
<rect class="f-a" x="52" y="64" width="236" height="100" rx="4"/>
<text class="f-xs f-l" x="60" y="84">padding 10px</text>
<rect class="f-g" x="90" y="94" width="160" height="50" rx="4"/>
<text class="f-m" x="170" y="124">contenu 200 × 50</text>
</svg>
</figure>
<p class="caption">Avec box-sizing: content-box (par défaut), width: 200px ne fixe que le contenu. La boîte visible fait 200 + 2 × 10 + 2 × 2 = 224 px de large. Avec ses marges, elle occupe 224 + 2 × 20 = 264 px.</p>

### Le positionnement

- `static` : flux normal (par défaut).
- `relative` : décalé par rapport à sa place normale.
- `absolute` : placé par rapport à l'**ancêtre positionné le plus proche** (pas par rapport à la fenêtre du navigateur, sauf s'il n'y en a aucun).
- `fixed` : placé par rapport à la fenêtre.

## Learn (beginner)

### La peinture de la maison

Si HTML est la maison, CSS est la peinture. Une règle dit « quelles choses » (le sélecteur) et « quel style » (les propriétés) :

```css
p { color: blue; }
```

Lis-la ainsi : tous les paragraphes ont un texte bleu.

### Classe et id

Un id est comme un numéro de passeport : un seul élément l'a. Une classe est comme un badge de club : beaucoup d'éléments peuvent le porter.

### La boîte

Imagine un cadeau : le cadeau lui-même est le contenu, le papier bulle est le padding, le carton est la bordure, et l'espace jusqu'au cadeau suivant est la marge.

### Vérifie-toi

Différence entre `#id`, `.class` et `element` ?

<details><summary>Réponse</summary>

`#id` sélectionne l'unique élément qui a cet id, `.class` sélectionne tous les éléments qui ont cette classe, et un simple nom d'élément sélectionne tous les éléments de ce type.

</details>

### En une phrase

CSS sélectionne des éléments et fixe leur apparence, avec une boîte autour de chaque élément.

## Key points

- Bonne pratique : un fichier CSS externe.
- `#id` unique, `.class` réutilisable, `a > b` enfants directs.
- `em` est relatif à la taille de police du parent.
- `:active` est le moment du clic.
- `position: absolute` est relatif au parent positionné le plus proche.
- `border-radius` arrondit les coins.

## Cards

Q: Quelle est la façon recommandée de séparer le contenu de la mise en page ?
A: Mettre le CSS dans une feuille de style externe reliée avec `<link>`.

Q: Différence entre `#id`, `.class` et `element` ?
A: `#id` sélectionne l'unique élément qui a cet id, `.class` sélectionne tous les éléments qui ont cette classe, et un simple nom d'élément sélectionne tous les éléments de ce type.

Q: Que sélectionne `element.class` ?
A: Les éléments de ce type qui ont la classe, par exemple `p.menu`.

Q: Que sélectionne `a > b` ?
A: Chaque `b` qui est un enfant direct de `a`.

Q: Que fait `#menu li:first-child { font-weight: bold; }` ?
A: Il met en gras le premier `<li>` dans l'élément qui a l'id menu.

Q: Quelle unité est relative à la taille de police du parent ?
A: `em`.

Q: Quelle pseudo-classe cible un lien au moment du clic ?
A: `:active`.

Q: Que veut dire `position: absolute` ?
A: L'élément est placé par rapport à son ancêtre positionné le plus proche.

Q: Quelle propriété arrondit les coins ?
A: `border-radius`.

Q: Quel est l'ordre du modèle de boîte de l'intérieur vers l'extérieur ?
A: Contenu, padding, bordure, marge.

## Quiz

### Quelle unité dépend de la taille de police du parent ?
- [ ] px
- [ ] pt
- [x] em
> `em` est relative.

### Quelle pseudo-classe correspond à un lien pendant le clic ?
- [ ] :hover
- [ ] :visited
- [x] :active
- [ ] :focus
> :hover, c'est seulement le survol de la souris.

### `position: absolute` place un élément par rapport à...
- [ ] Toujours la fenêtre du navigateur
- [x] Son ancêtre positionné le plus proche
- [ ] Le centre de la page
> Si aucun ancêtre n'est positionné, c'est la page qui sert de repère.

## Practice

1. Différences entre `#id`, `.class`, `element`, `element.class` et `element > element` ?
   <details><summary>Solution</summary>

   `#id` : l'élément unique qui a cet id. `.class` : tous les éléments qui ont la classe. `element` : tous les éléments de cette balise. `element.class` : seulement les éléments de cette balise qui ont aussi la classe. `element > element` : le second seulement quand il est un enfant direct du premier (pas un descendant plus profond).

   </details>

2. Écris du CSS qui met en gras chaque lien dans l'élément d'id "menu", avec une bordure bleue arrondie de 5px.
   <details><summary>Solution</summary>

   ```css
   #menu a {
     font-weight: bold;
     border: 2px solid blue;
     border-radius: 5px;
   }
   ```

   </details>

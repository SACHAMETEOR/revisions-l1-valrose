/* ==========================================================================
   SPUF100 — Cours détaillé fidèle aux CM d'Olivier Baldellon (Chapitres 5 à 9)
   Priorité Examen Terminal : schémas SVG adaptatifs et traces pas à pas
   ========================================================================== */
(function () {
  "use strict";
  const S = (window.SPUF100 = window.SPUF100 || {});
  S.CHAPTER_DEEP = S.CHAPTER_DEEP || {};

  S.CHAPTER_DEEP[5] = {
    intro:
      "Le Chapitre 5 ouvre la deuxième partie du semestre (Priorité Examen Terminal) : **portée des variables**, **graphismes Tkinter**, conversion entre repère mathématique et repère informatique, et **création de ses propres types (classes & objets)**.",
    sections: [
      {
        title: "1. Variables locales, `global`, fonctions locales & procédures",
        paragraphs: [
          "Une variable créée dans un `def` (ou en paramètre) est **locale** : elle n'existe que pendant l'appel. Une variable créée hors de toute fonction est **globale** : toute fonction peut la **lire** directement (`Largeur`, `Hauteur`, `Dessin`), mais pour la **réaffecter** (`x = ...`), le mot-clé **`global x`** est obligatoire en début de fonction (sinon `UnboundLocalError`). On peut aussi imbriquer une courte fonction locale `def X(t):` dans une autre fonction.",
          "Distingue bien **fonction** (`return` d'une valeur, sans modifier l'état extérieur) et **procédure** (aucun `return`, modifie l'état : affichage, dessin Tkinter, fichier, variable globale). Bonne pratique : séparer les fonctions de calcul des procédures de dessin."
        ]
      },
      {
        title: "2. Repère informatique (Tkinter) vs repère mathématique",
        paragraphs: [
          "En informatique graphique, l'écran est une grille de **pixels entiers** dont l'origine **`(0, 0)` est en haut à gauche**. L'axe `x` croît vers la **droite**, mais l'axe `y` croît vers le **bas** !",
          "Pour afficher une figure mathématique centrée au milieu d'un canevas `(Largeur, Hauteur)`, on utilise la fonction de traduction : **`X = x + Largeur // 2`** et **`Y = -y + Hauteur // 2`**. Les équations cartésiennes implicites (`x² + y² = R²`) sont inexploitables directement sur grille entière : on préfère les **courbes paramétriques** (`x(t) = x0 + R cos(t)`, `y(t) = y0 + R sin(t)`), qui servent aussi à tracer des **polygones réguliers** à `n` côtés (pas `2*pi / n`)."
        ]
      },
      {
        title: "3. Les 4 primitives Tkinter (`Canvas`) à maîtriser",
        paragraphs: [
          "Squelette minimal : `import tkinter as tk`, `root = tk.Tk()`, `Dessin = tk.Canvas(root, width=Largeur, height=Hauteur, bg='white')`, `Dessin.pack()`, puis `root.mainloop()` tout à la fin. Les 4 primitives du cours :"
        ],
        bullets: [
          "`Dessin.create_line(p, q, width=..., fill=..., cap='round')` : trace un segment entre `p` et `q`.",
          "`Dessin.create_rectangle(p, q, width=..., fill=..., outline=...)` : rectangle défini par **2 coins opposés**.",
          "`Dessin.create_oval(p, q, ...)` : ellipse inscrite dans le rectangle `(p, q)`. Encapsulée en `cercle(x, y, r, ep, col)` (`outline=col`) et `disque(x, y, r, col)` (`width=0, fill=col`) avec **`p = (x-r, y-r)`** et **`q = (x+r, y+r)`**.",
          "`Dessin.create_text(p, text=..., anchor='c', font=..., fill=...)` : ancrages `'nw'`, `'n'`, `'ne'`, `'w'`, `'c'`, `'e'`, `'sw'`, `'s'`, `'se'`."
        ]
      },
      {
        title: "4. Classes, objets, `self`, polymorphisme & tortue de Koch",
        paragraphs: [
          "En Python, tous les types sont des **classes** (`<class 'int'>`, etc.). Pour créer ton propre type (ex. `Point`, `Etudiant`, `Crayon`), tu écris `class Nom:` avec un constructeur **`def __init__(self, ...):`** qui initialise les **attributs** (`self.x = x`). Les **méthodes** sont des fonctions internes à la classe recevant toujours **`self`** en 1er paramètre (omis à l'appel : `p.distance()`).",
          "Lorsque deux classes distinctes (ex. `Etudiant` et `Enseignant`) possèdent une méthode de même nom (ex. `courriel(self)`), on parle de **polymorphisme**. Le CM 5 conclut sur la **tortue géomètre** (`class Crayon`, où `tourne(alpha)` *soustrait* l'angle car `y` descend !) permettant de tracer récursivement la **fractale de Koch**."
        ]
      }
    ],
    diagram: {
      title: "Repère mathématique vs Repère Tkinter & boîte englobante de `create_oval`",
      caption: "À gauche : origine au centre et axe y vers le haut. À droite : origine (0, 0) en haut à gauche et axe y vers le bas. `create_oval` prend deux coins opposés.",
      svg: `<svg viewBox="0 0 640 215" role="img" aria-label="Repère mathématique versus repère Tkinter">
  <rect x="8" y="8" width="624" height="199" rx="10" fill="var(--surface-2)" stroke="var(--border-strong)"/>
  <!-- Math coords -->
  <rect x="26" y="34" width="250" height="145" rx="6" fill="var(--surface)" stroke="var(--border-strong)"/>
  <text x="151" y="25" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--accent)">Repère mathématique</text>
  <line x1="46" y1="106" x2="256" y2="106" stroke="var(--text-muted)" stroke-width="1.5"/>
  <polygon points="256,102 264,106 256,110" fill="var(--text-muted)"/>
  <line x1="151" y1="168" x2="151" y2="48" stroke="var(--text-muted)" stroke-width="1.5"/>
  <polygon points="147,48 151,40 155,48" fill="var(--text-muted)"/>
  <text x="264" y="118" font-size="11" fill="var(--text)">x</text>
  <text x="160" y="50" font-size="11" fill="var(--ok-text)">+y ↑</text>
  <circle cx="151" cy="106" r="3.5" fill="var(--accent)"/>
  <text x="115" y="121" font-family="monospace" font-size="10.5" fill="var(--text-muted)">(0, 0)</text>
  <circle cx="206" cy="70" r="4.5" fill="var(--warn-text)"/>
  <text x="176" y="62" font-family="monospace" font-size="10.5" fill="var(--warn-text)">P(50, 35)</text>

  <!-- Arrow between -->
  <text x="320" y="98" text-anchor="middle" font-family="monospace" font-size="10.5" fill="var(--text-muted)">x + L/2</text>
  <text x="320" y="114" text-anchor="middle" font-family="monospace" font-size="10.5" fill="var(--err-text)">-y + H/2</text>
  <line x1="286" y1="106" x2="352" y2="106" stroke="var(--accent)" stroke-width="2"/>
  <polygon points="352,101 362,106 352,111" fill="var(--accent)"/>

  <!-- Tk coords + create_oval -->
  <rect x="366" y="34" width="248" height="145" rx="6" fill="var(--surface)" stroke="var(--border-strong)"/>
  <text x="490" y="25" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--err-text)">Repère Tkinter (L × H)</text>
  <line x1="366" y1="34" x2="600" y2="34" stroke="var(--text-muted)" stroke-width="1.5"/>
  <polygon points="600,30 608,34 600,38" fill="var(--text-muted)"/>
  <line x1="366" y1="34" x2="366" y2="165" stroke="var(--err-text)" stroke-width="1.8"/>
  <polygon points="362,165 366,173 370,165" fill="var(--err-text)"/>
  <text x="374" y="48" font-family="monospace" font-size="10.5" fill="var(--text)">(0, 0)</text>
  <text x="572" y="49" font-size="11" fill="var(--text)">+x →</text>
  <text x="374" y="168" font-size="11" fill="var(--err-text)">+y ↓</text>

  <!-- Oval bounding box -->
  <rect x="462" y="74" width="68" height="68" fill="none" stroke="var(--accent)" stroke-dasharray="4,3" stroke-width="1.5"/>
  <circle cx="496" cy="108" r="34" fill="var(--accent-bg)" stroke="var(--accent)" stroke-width="1.8"/>
  <circle cx="496" cy="108" r="3" fill="var(--text)"/>
  <circle cx="462" cy="74" r="3.5" fill="var(--ok-text)"/>
  <circle cx="530" cy="142" r="3.5" fill="var(--ok-text)"/>
  <text x="415" y="69" font-family="monospace" font-size="10" fill="var(--ok-text)">(x-r, y-r)</text>
  <text x="524" y="156" font-family="monospace" font-size="10" fill="var(--ok-text)">(x+r, y+r)</text>
  <text x="320" y="196" text-anchor="middle" font-size="11" fill="var(--text-muted)">Pour un disque centré en (x, y) de rayon r, create_oval utilise les coins opposés.</text>
</svg>`
    },
    trace: {
      title: "Trace pas à pas : traduction vers `Canvas(width=400, height=300)`",
      code: `def coordonnees(x, y, largeur, hauteur):
    return (x + largeur // 2, -y + hauteur // 2)`,
      headers: ["Point math `(x, y)`", "Position visuelle", "`x + 200`", "`-y + 150`", "Point Tk `(X, Y)`"],
      rows: [
        ["`(0, 0)`", "Centre", "`200`", "`150`", "`(200, 150)`"],
        ["`(50, 0)`", "À droite du centre", "`250`", "`150`", "`(250, 150)`"],
        ["`(0, 80)`", "**En haut** du centre", "`200`", "`70`", "`(200, 70)`"],
        ["`(-40, -20)`", "En bas à gauche", "`160`", "`170`", "`(160, 170)`"]
      ],
      takeaway: "Test réflexe en examen : un point mathématique au-dessus de l'axe (`y = +80`) doit toujours donner un `Y` Tkinter **plus petit** que `Hauteur // 2` (`70 < 150`)."
    }
  };

  S.CHAPTER_DEEP[6] = {
    intro:
      "C'est le chapitre clé pour comprendre **ce qui se passe réellement dans la RAM** quand Python manipule des listes et des objets : **références (pointeurs)**, **aliasing**, **copie superficielle vs profonde**, et mécanisme complet des **exceptions (`try / except`, `raise`)**.",
    sections: [
      {
        title: "1. Séquences avancées : indices négatifs, boucles et méthodes de `list`",
        paragraphs: [
          "Les indices négatifs vont de `-1` (dernier élément) à `-len(L)` (`L[-k]` équivaut à `L[len(L) - k]`). La hiérarchie d'expressivité des boucles vue en CM : **`while` > `for i in range(len(L))` > `for x in L`** (tout ce qu'on fait en `for x in L` peut se faire en `while`, mais l'inverse est faux !).",
          "En mode **Examen terminal**, les listes mutables offrent : `append(x)` (ajout fin en place, renvoie `None`), `extend(L2)`, `insert(i, x)`, `remove(x)`, `pop(i)`, `count(x)`, `sort()`, `reverse()`. Les compréhensions `[f(x) for x in E if P(x)]` existent mais restent déconseillées/interdites dans les sujets SPUF100."
        ]
      },
      {
        title: "2. Modèle mémoire en 3 zones : Global, Pile et Tas",
        paragraphs: [
          "En Python, **tout est objet** ! La mémoire se découpe en **3 zones** : **(1) la zone Global** (variables globales), **(2) la Pile d'appels** (un *cadre* par appel de fonction contenant ses variables locales, libéré au retour), et **(3) le Tas** (contient les vrais objets : listes, objets de classes, fonctions, à des adresses `@1`, `@2`...).",
          "Une variable **ne contient jamais directement une liste** : elle contient l'**adresse (référence / pointeur)** de cette liste dans le Tas ! Voilà pourquoi une fonction peut modifier le contenu d'une liste passée en paramètre (ex. `swap(i, j, L)`) **sans** mot-clé `global`."
        ]
      },
      {
        title: "3. Aliasing, `==` vs `is`, `append` vs `+`, `copy` vs `deepcopy`",
        paragraphs: [
          "Faire `m = l` copie uniquement l'**adresse** : `l` et `m` sont des **alias** du même objet. **`==`** compare le *contenu*, tandis que **`is`** teste l'identité d'*adresse mémoire*. Attention à la différence décisive entre **`l.append(3)`** (modifie la liste *en place* : l'alias `m` voit aussi `3` !) et **`l = l + [3]`** (construit une *nouvelle liste* à une autre adresse et détache `l` de `m`).",
          "Pour dupliquer une liste contenant des sous-listes (ou objets), `from copy import copy, deepcopy` : **`copy(L)`** fait une copie *superficielle* (les sous-listes internes restent partagées !), tandis que **`deepcopy(L)`** duplique récursivement tous les niveaux."
        ]
      },
      {
        title: "4. Exceptions : `try / except`, `assert`, `raise` et propagation",
        paragraphs: [
          "Une exception interrompt immédiatement l'exécution normale et affiche une trace (**`Traceback`**). Exceptions courantes : `IndexError`, `ValueError`, `ZeroDivisionError`, `TypeError`, `AssertionError`, `UnboundLocalError`, `NameError`.",
          "Pour **rattraper** une erreur : `try: ... except ValueError: ...`. Pour **lancer** une erreur : `assert cond` (tests développeur) ou **`raise ValueError(\"msg\")`** (consigne du prof : utiliser `ValueError` et `TypeError`, éviter les autres). Si une exception n'est pas rattrapée dans `h()`, elle **remonte la pile d'appels** (`h → g → f`) jusqu'au `try / except` englobant : ce sont les **exceptions longue distance**."
        ]
      }
    ],
    diagram: {
      title: "Mémoire Python (Pile/Global → Tas) : `l1 = l1 + [3]` vs `l2.append(3)`",
      caption: "`l1 = l1 + [3]` crée une nouvelle liste `@3` et laisse `m1` sur `@1`. À l'inverse, `l2.append(3)` modifie `@2` en place : `m2` voit aussi le `3` !",
      svg: `<svg viewBox="0 0 640 215" role="img" aria-label="Diagramme mémoire aliasing et append">
  <rect x="8" y="8" width="624" height="199" rx="10" fill="var(--surface-2)" stroke="var(--border-strong)"/>
  <!-- Zones -->
  <rect x="28" y="28" width="190" height="162" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/>
  <text x="123" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent)">Variables (Global / Pile)</text>

  <rect x="300" y="28" width="312" height="162" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/>
  <text x="456" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="var(--warn-text)">Tas (Objets listes en mémoire)</text>

  <!-- Variable slots -->
  <g font-family="monospace" font-size="12.5">
    <rect x="48" y="64" width="150" height="24" rx="4" fill="var(--accent-bg)" stroke="var(--accent)"/>
    <text x="58" y="81" fill="var(--text)">l1 → @3</text>
    <rect x="48" y="96" width="150" height="24" rx="4" fill="var(--surface-2)" stroke="var(--border-strong)"/>
    <text x="58" y="113" fill="var(--text)">m1 → @1</text>
    <rect x="48" y="132" width="150" height="24" rx="4" fill="var(--err-bg)" stroke="var(--err)"/>
    <text x="58" y="149" fill="var(--err-text)">l2 → @2</text>
    <rect x="48" y="160" width="150" height="24" rx="4" fill="var(--err-bg)" stroke="var(--err)"/>
    <text x="58" y="177" fill="var(--err-text)">m2 → @2</text>

    <!-- Heap objects -->
    <rect x="328" y="60" width="256" height="30" rx="5" fill="var(--accent-bg)" stroke="var(--accent)"/>
    <text x="340" y="80" fill="var(--accent)">@3 : [0, 1, 2, 3]  (nouvelle)</text>

    <rect x="328" y="98" width="256" height="30" rx="5" fill="var(--surface-2)" stroke="var(--border-strong)"/>
    <text x="340" y="118" fill="var(--text-muted)">@1 : [0, 1, 2]     (inchangée)</text>

    <rect x="328" y="140" width="256" height="36" rx="5" fill="var(--err-bg)" stroke="var(--err)" stroke-width="1.4"/>
    <text x="340" y="163" fill="var(--err-text)">@2 : [0, 1, 2, 3]  (modifiée en place)</text>
  </g>

  <!-- Arrows -->
  <line x1="198" y1="76" x2="322" y2="75" stroke="var(--accent)" stroke-width="1.8"/>
  <polygon points="322,71 329,75 322,79" fill="var(--accent)"/>
  <line x1="198" y1="108" x2="322" y2="112" stroke="var(--text-muted)" stroke-width="1.5"/>
  <polygon points="322,108 329,112 322,116" fill="var(--text-muted)"/>
  <line x1="198" y1="144" x2="322" y2="154" stroke="var(--err-text)" stroke-width="1.8"/>
  <polygon points="322,150 329,154 322,158" fill="var(--err-text)"/>
  <line x1="198" y1="172" x2="322" y2="162" stroke="var(--err-text)" stroke-width="1.8"/>
  <polygon points="322,158 329,162 322,166" fill="var(--err-text)"/>
</svg>`
    },
    trace: {
      title: "Trace mémoire exacte du CM 6 : égalité (`==`) vs identité (`is`)",
      code: `l1 = [0, 1, 2]
l2 = [0, 1, 2]
m1 = l1
m2 = l2
l1 = l1 + [3]
l2.append(3)`,
      headers: ["Instruction", "`l1`", "`m1`", "`l2`", "`m2`", "Constat"],
      rows: [
        ["`l1 = [0,1,2]; l2 = [0,1,2]`", "`@1`", "—", "`@2`", "—", "`l1 == l2` (`True`), `l1 is l2` (`False`)"],
        ["`m1 = l1; m2 = l2`", "`@1`", "`@1`", "`@2`", "`@2`", "`m1 is l1` et `m2 is l2`"],
        ["`l1 = l1 + [3]`", "`@3`", "`@1`", "`@2`", "`@2`", "`l1` vaut `[0,1,2,3]`, `m1` vaut `[0,1,2]`"],
        ["`l2.append(3)`", "`@3`", "`@1`", "`@2`", "`@2`", "`l2` **et** `m2` valent `[0,1,2,3]` !"]
      ],
      takeaway: "`l1 = l1 + [3]` change l'adresse pointée par `l1` ; `l2.append(3)` modifie directement la boîte mémoire partagée avec `m2`."
    }
  };

  S.CHAPTER_DEEP[7] = {
    intro:
      "Le Chapitre 7 apprend à organiser de gros programmes grâce aux **modules**, à cacher la représentation interne grâce aux **types abstraits de données (TAD)**, et à manipuler **piles**, **matrices** et **arbres binaires abstraits** (très présents à l'examen terminal).",
    sections: [
      {
        title: "1. Modules Python : script vs bibliothèque & imports",
        paragraphs: [
          "Un **module** est un simple fichier `.py` (minuscules, chiffres, `_`). On distingue un **script** (exécuté directement) d'une **bibliothèque** (définitions importées ailleurs). Les 4 formes d'import : `import tva` (accès `tva.COEF`, évite les conflits de noms), `import tkinter as tk` (alias court), `from tva import TVA`, et `from tva import *` (**à éviter** car pollue l'espace de noms).",
          "La garde **`if __name__ == '__main__':`** placée en fin de fichier permet de lancer les tests ou le programme principal *uniquement* quand le fichier est exécuté directement, et pas lorsqu'il est importé comme bibliothèque."
        ]
      },
      {
        title: "2. Types Abstraits de Données (TAD) : Interface vs Implémentation",
        paragraphs: [
          "L'idée centrale de l'abstraction est de séparer **l'interface** (noms des fonctions, contrat, types attendus — *ne change jamais*) de la **représentation interne** (tuple, liste, objet — *peut changer à tout moment sans casser le code utilisateur*).",
          "Exemples du CM 7 : une **matrice `2 × 2`** peut être codée en tuple `(a, b, c, d)` ou en liste `[[a, b], [c, d]]`, tant qu'on y accède via `matrice(...)` et `acces(M, li, co)`. Des **nombres rationnels** (`p/q`, `q > 0`, fraction irréductible) peuvent même devenir un type intégré grâce aux **méthodes spéciales** : `__init__`, `__repr__`, `__getitem__`, `__add__`, `__radd__` (ex. `1 + r`)."
        ]
      },
      {
        title: "3. Piles (LIFO) et Matrices (`m × n`)",
        paragraphs: [
          "Une **pile** fonctionne en **LIFO** (*dernier entré, premier sorti*, comme une pile d'assiettes). Interface : `nouvelle_pile()`, `empile(L, e)`, `depile(L)`, `sommet(L)`, `est_vide(L)`. Elle sert à gérer les appels récursifs, l'historique d'annulation, l'évaluation d'expressions et les parcours d'arbres/graphes.",
          "Une **matrice `n × m`** est une liste de `n` lignes de longueur `m` (allouée ligne par ligne dans une boucle pour éviter l'aliasing !). **`M[li][co]`** désigne la ligne `li` et la colonne `co`, `dimensions(M)` renvoie `(len(M), len(M[0]))`. Le CM 7 traite : extraction de colonne, `est_matrice`, matrice identité, opposé, **trace** (`sum` de la diagonale), somme et produit matriciel."
        ]
      },
      {
        title: "4. Arbres binaires abstraits (TD/TP 7 & Examens)",
        paragraphs: [
          "En TD/TP 7 et dans presque tous les examens terminaux, un **arbre binaire** est fourni comme type abstrait via 5 fonctions : **`arbre(r, Ag, Ad)`** (construit un nœud), **`est_feuille(A)`**, **`racine(A)`**, **`fg(A)`** (fils gauche), et **`fd(A)`** (fils droit). Interdiction absolue d'écrire `A[0]` ou `A[1]` !",
          "Toute fonction sur un arbre suit le **même schéma récursif** : d'abord le cas de base **`if est_feuille(A): return ...`** (jamais `fg`/`fd` sur une feuille !), puis la combinaison récursive de `racine(A)`, de l'appel sur `fg(A)` et de l'appel sur `fd(A)`."
        ]
      }
    ],
    diagram: {
      title: "Principe du TAD & arbre d'expression binaire `(2 * 3) + 5`",
      caption: "L'utilisateur manipule l'arbre uniquement par `racine(A)`, `fg(A)`, `fd(A)` et `est_feuille(A)` — sans jamais regarder la structure interne.",
      svg: `<svg viewBox="0 0 640 215" role="img" aria-label="Boîte TAD et arbre binaire (2 * 3) + 5">
  <rect x="8" y="8" width="624" height="199" rx="10" fill="var(--surface-2)" stroke="var(--border-strong)"/>
  <!-- Left: TAD boundary -->
  <rect x="26" y="34" width="230" height="148" rx="8" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="141" y="57" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--accent)">Interface publique (immuable)</text>
  <g font-family="monospace" font-size="11.5" text-anchor="middle" fill="var(--ok-text)">
    <text x="141" y="79">arbre(r, Ag, Ad)</text>
    <text x="141" y="96">est_feuille(A) · racine(A)</text>
    <text x="141" y="113">fg(A) · fd(A)</text>
  </g>
  <line x1="42" y1="125" x2="240" y2="125" stroke="var(--border-strong)" stroke-dasharray="4,3"/>
  <rect x="44" y="135" width="194" height="34" rx="5" fill="var(--err-bg)" stroke="var(--err)"/>
  <text x="141" y="156" text-anchor="middle" font-size="11" font-weight="600" fill="var(--err-text)">Représentation cachée (A[0] interdit)</text>

  <!-- Right: Tree (2*3)+5 -->
  <text x="456" y="33" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--text)">Arbre d'expression : (2 * 3) + 5</text>
  <line x1="456" y1="68" x2="386" y2="118" stroke="var(--border-strong)" stroke-width="2"/>
  <line x1="456" y1="68" x2="526" y2="118" stroke="var(--border-strong)" stroke-width="2"/>
  <line x1="386" y1="118" x2="342" y2="168" stroke="var(--border-strong)" stroke-width="2"/>
  <line x1="386" y1="118" x2="430" y2="168" stroke="var(--border-strong)" stroke-width="2"/>

  <circle cx="456" cy="68" r="21" fill="var(--accent-bg)" stroke="var(--accent)" stroke-width="1.8"/>
  <text x="456" y="73" text-anchor="middle" font-family="monospace" font-size="16" font-weight="700" fill="var(--accent)">+</text>
  <text x="515" y="62" font-size="10.5" fill="var(--text-muted)">racine(A)</text>

  <circle cx="386" cy="118" r="20" fill="var(--warn-bg)" stroke="var(--warn)" stroke-width="1.6"/>
  <text x="386" y="123" text-anchor="middle" font-family="monospace" font-size="16" font-weight="700" fill="var(--warn-text)">*</text>
  <text x="350" y="102" font-size="10.5" fill="var(--text-muted)">fg(A)</text>

  <circle cx="526" cy="118" r="20" fill="var(--ok-bg)" stroke="var(--ok)" stroke-width="1.6"/>
  <text x="526" y="123" text-anchor="middle" font-family="monospace" font-size="15" font-weight="700" fill="var(--ok-text)">5</text>
  <text x="556" y="122" font-size="10.5" fill="var(--ok-text)">feuille</text>

  <circle cx="342" cy="168" r="19" fill="var(--ok-bg)" stroke="var(--ok)" stroke-width="1.6"/>
  <text x="342" y="173" text-anchor="middle" font-family="monospace" font-size="14" font-weight="700" fill="var(--ok-text)">2</text>

  <circle cx="430" cy="168" r="19" fill="var(--ok-bg)" stroke="var(--ok)" stroke-width="1.6"/>
  <text x="430" y="173" text-anchor="middle" font-family="monospace" font-size="14" font-weight="700" fill="var(--ok-text)">3</text>
  <text x="386" y="198" text-anchor="middle" font-size="10.5" fill="var(--ok-text)">feuilles (cas de base)</text>
</svg>`
    },
    trace: {
      title: "Trace récursive : `evaluer(A)` sur l'arbre `(2 * 3) + 5`",
      code: `def evaluer(A):
    if est_feuille(A):
        return A
    vg = evaluer(fg(A))
    vd = evaluer(fd(A))
    op = racine(A)
    if op == "+":
        return vg + vd
    elif op == "*":
        return vg * vd`,
      headers: ["Appel", "`est_feuille` ?", "Action / sous-appels", "Valeur renvoyée"],
      rows: [
        ["`evaluer((2*3)+5)`", "`False`", "Appelle `fg = (2*3)` puis `fd = 5`", "Attend `vg` et `vd`"],
        ["`evaluer(2*3)`", "`False`", "Appelle `fg = 2` puis `fd = 3`", "Attend `vg` et `vd`"],
        ["`evaluer(2)` & `evaluer(3)`", "`True`", "Cas de base (feuilles)", "`2` et `3`"],
        ["retour `evaluer(2*3)`", "—", "`racine = '*'` → `2 * 3`", "`6`"],
        ["`evaluer(5)`", "`True`", "Cas de base (feuille)", "`5`"],
        ["retour `evaluer((2*3)+5)`", "—", "`racine = '+'` → `6 + 5`", "**`11`**"]
      ],
      takeaway: "Tout algorithme récursif sur un arbre se lit comme une descente vers les feuilles suivie d'une remontée qui combine `vg`, `vd` et `racine(A)`."
    }
  };

  S.CHAPTER_DEEP[8] = {
    intro:
      "Probablement le **chapitre le plus rentable à l'examen terminal** : **ensembles (`set`)**, **fonctions de hachage**, **dictionnaires (`dict`)**, **mémoïsation**, module `os` et **lecture/écriture de fichiers texte UTF-8**.",
    sections: [
      {
        title: "1. Ensembles (`set`) & fonctions de hachage",
        paragraphs: [
          "Un **ensemble (`set`)** est une collection finie **sans doublons** et **sans ordre** (ce n'est pas une séquence : `E[0]` est interdit !). L'ensemble vide s'écrit **`set()`** (car `{}` est un dictionnaire vide). Opérations : `x in E`, `E.add(x)`, `E.remove(x)` (`KeyError` si absent), `len(E)`, union `A | B`, intersection `A & B`, différence `A - B`, inclusion `A <= B`.",
          "En interne, ensembles et dictionnaires utilisent des **tables de hachage** : une fonction de hachage (ex. `md5`) calcule une empreinte numérique qui permet de tester `x in E` en temps quasi-constant, quelle que soit la taille de `E`. Conséquence : **les éléments d'un `set` (et les clés d'un `dict`) doivent être immuables / hashables** (`int`, `str`, `tuple` OK ; `list` et `set` interdits !)."
        ]
      },
      {
        title: "2. Dictionnaires (`dict`) et mémoïsation",
        paragraphs: [
          "Un **dictionnaire** associe des **clés uniques** à des valeurs (`d = {}`, `d[cle] = val`, `d.pop(cle)`). La recherche est **unidirectionnelle** (`cle → valeur`). Lire `d[cle]` quand `cle` est absente lève `KeyError` : teste toujours **`if cle in d:`** (ou utilise `d.get(cle, defaut)`). `for k in d:` parcourt les clés.",
          "La **mémoïsation** consiste à mémoriser les résultats déjà calculés dans un dictionnaire cache (`mem = {}`). Pour Fibonacci, la version naïve effectue `2 * fib(n) - 1` appels (explosion exponentielle !), alors qu'avec mémoïsation l'arbre devient un simple **« peigne » linéaire** (`201` appels seulement pour `fib(100)`)."
        ]
      },
      {
        title: "3. Chaînes avancées (`f-strings`) & système de fichiers (`os`)",
        paragraphs: [
          "Les **f-strings** (`f\"{x:.2f}\"`, `f\"{nom:<15}\"`) facilitent le formatage des flottants et l'alignement (utile pour les tableaux écrits en fichier). Pour manipuler les dossiers, le module `os` fournit `os.getcwd()`, `os.listdir()`, `os.path.join()`, `os.path.isfile()`, `os.path.isdir()`, `os.path.getsize()` et distingue chemins **absolus** (`/home/...` ou `C:\\...`) et **relatifs** (`../data`)."
        ]
      },
      {
        title: "4. Fichiers texte UTF-8 : lecture, écriture & `close()`",
        paragraphs: [
          "Ouvrir un fichier : **`f = open(nom, mode, encoding='utf-8')`** avec `mode = 'r'` (lecture), `'w'` (écriture : crée ou **écrase** !), ou `'a'` (ajout à la fin). Le CM 8 utilise systématiquement `open(...)` puis **`f.close()` explicite** (indispensable en écriture car les données passent par un tampon mémoire !).",
          "En lecture : `f.read()` renvoie tout le texte d'un coup, tandis que **`for ligne in f:`** lit ligne par ligne en conservant le `\"\\n\"` final (à retirer proprement, sans slice si interdit). En écriture : **`f.write(chaine)`** n'accepte que des `str` et n'ajoute **pas** de saut de ligne automatiquement. Exceptions classiques : `FileNotFoundError`, `PermissionError`, `ValueError: I/O operation on closed file`."
        ]
      }
    ],
    diagram: {
      title: "Mémoïsation : `fib(5)` naïf (exponentiel) vs cache `dict` (linéaire)",
      caption: "Sans cache, `fib(3)` et `fib(2)` sont recalculés encore et encore. Avec un dictionnaire `mem`, chaque valeur n'est calculée qu'une seule fois.",
      svg: `<svg viewBox="0 0 640 205" role="img" aria-label="Arbre fib naif versus peigne memoise">
  <rect x="8" y="8" width="624" height="189" rx="10" fill="var(--surface-2)" stroke="var(--border-strong)"/>
  <!-- Left: Naive tree -->
  <text x="178" y="31" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--err-text)">Naïf : calculs redondants (15 appels)</text>
  <line x1="178" y1="58" x2="112" y2="100" stroke="var(--border-strong)" stroke-width="1.5"/>
  <line x1="178" y1="58" x2="244" y2="100" stroke="var(--border-strong)" stroke-width="1.5"/>
  <line x1="112" y1="100" x2="68" y2="144" stroke="var(--border-strong)" stroke-width="1.5"/>
  <line x1="112" y1="100" x2="156" y2="144" stroke="var(--border-strong)" stroke-width="1.5"/>
  <line x1="244" y1="100" x2="210" y2="144" stroke="var(--border-strong)" stroke-width="1.5"/>
  <line x1="244" y1="100" x2="280" y2="144" stroke="var(--border-strong)" stroke-width="1.5"/>

  <g font-family="monospace" font-size="11" text-anchor="middle">
    <circle cx="178" cy="58" r="16" fill="var(--surface)" stroke="var(--err)"/><text x="178" y="62" fill="var(--text)">f(5)</text>
    <circle cx="112" cy="100" r="16" fill="var(--surface)" stroke="var(--border-strong)"/><text x="112" y="104" fill="var(--text)">f(4)</text>
    <circle cx="244" cy="100" r="16" fill="var(--err-bg)" stroke="var(--err)"/><text x="244" y="104" fill="var(--err-text)">f(3)</text>
    <circle cx="68" cy="144" r="15" fill="var(--err-bg)" stroke="var(--err)"/><text x="68" y="148" fill="var(--err-text)">f(3)</text>
    <circle cx="156" cy="144" r="15" fill="var(--warn-bg)" stroke="var(--warn)"/><text x="156" y="148" fill="var(--warn-text)">f(2)</text>
    <circle cx="210" cy="144" r="15" fill="var(--warn-bg)" stroke="var(--warn)"/><text x="210" y="148" fill="var(--warn-text)">f(2)</text>
    <circle cx="280" cy="144" r="15" fill="var(--surface)" stroke="var(--border-strong)"/><text x="280" y="148" fill="var(--text-muted)">f(1)</text>
  </g>
  <text x="178" y="182" text-anchor="middle" font-size="10.5" fill="var(--err-text)">f(3) et f(2) sont recalculés plusieurs fois !</text>

  <!-- Separator -->
  <line x1="330" y1="24" x2="330" y2="184" stroke="var(--border-strong)" stroke-dasharray="4,3"/>

  <!-- Right: Memoized comb -->
  <text x="485" y="31" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ok-text)">Mémoïsé : « peigne » linéaire (9 appels)</text>
  <line x1="422" y1="58" x2="422" y2="160" stroke="var(--ok-text)" stroke-width="1.8"/>
  <line x1="422" y1="58" x2="510" y2="58" stroke="var(--accent)" stroke-dasharray="3,2" stroke-width="1.5"/>
  <line x1="422" y1="92" x2="510" y2="92" stroke="var(--accent)" stroke-dasharray="3,2" stroke-width="1.5"/>
  <line x1="422" y1="126" x2="510" y2="126" stroke="var(--accent)" stroke-dasharray="3,2" stroke-width="1.5"/>

  <g font-family="monospace" font-size="11" text-anchor="middle">
    <circle cx="422" cy="58" r="15" fill="var(--ok-bg)" stroke="var(--ok)"/><text x="422" y="62" fill="var(--ok-text)">f(5)</text>
    <circle cx="422" cy="92" r="15" fill="var(--ok-bg)" stroke="var(--ok)"/><text x="422" y="96" fill="var(--ok-text)">f(4)</text>
    <circle cx="422" cy="126" r="15" fill="var(--ok-bg)" stroke="var(--ok)"/><text x="422" y="130" fill="var(--ok-text)">f(3)</text>
    <circle cx="422" cy="160" r="15" fill="var(--ok-bg)" stroke="var(--ok)"/><text x="422" y="164" fill="var(--ok-text)">f(2)</text>

    <rect x="510" y="45" width="90" height="24" rx="4" fill="var(--accent-bg)" stroke="var(--accent)"/><text x="555" y="61" fill="var(--accent)">mem[3] lu</text>
    <rect x="510" y="79" width="90" height="24" rx="4" fill="var(--accent-bg)" stroke="var(--accent)"/><text x="555" y="95" fill="var(--accent)">mem[2] lu</text>
    <rect x="510" y="113" width="90" height="24" rx="4" fill="var(--accent-bg)" stroke="var(--accent)"/><text x="555" y="129" fill="var(--accent)">mem[1] lu</text>
  </g>
  <text x="485" y="182" text-anchor="middle" font-size="10.5" fill="var(--ok-text)">fib(100) passe de siècles à 201 appels !</text>
</svg>`
    },
    trace: {
      title: "Trace pas à pas : comptage dans un dictionnaire sur \"aba!\"",
      code: `def compter_lettres(texte):
    freq = {}
    for c in texte:
        if c.isalpha():
            l = c.lower()
            if l in freq:
                freq[l] = freq[l] + 1
            else:
                freq[l] = 1
    return freq`,
      headers: ["`c`", "`c.isalpha()`", "`l in freq` ?", "Action", "`freq`"],
      rows: [
        ["init", "—", "—", "Création vide", "`{}`"],
        ["`'a'`", "`True`", "`False`", "`freq['a'] = 1`", "`{'a': 1}`"],
        ["`'b'`", "`True`", "`False`", "`freq['b'] = 1`", "`{'a': 1, 'b': 1}`"],
        ["`'a'`", "`True`", "`True`", "`freq['a'] = 2`", "`{'a': 2, 'b': 1}`"],
        ["`'!'`", "`False`", "—", "Ignoré", "`{'a': 2, 'b': 1}`"]
      ],
      takeaway: "Toujours tester `if l in freq:` avant d'incrémenter pour éviter `KeyError`, et normaliser (`c.lower()`) *avant* ce test."
    }
  };

  S.CHAPTER_DEEP[9] = {
    intro:
      "Ce dernier chapitre assemble tout ce qui précède pour créer de vraies **applications graphiques interactives et animées** en Tkinter (architecture `Etat` + `after` + `bind`), puis résume les **règles d'or du code propre** d'Olivier Baldellon.",
    sections: [
      {
        title: "1. Programmation événementielle : modèle d'évolution de l'`Etat`",
        paragraphs: [
          "Dans une interface graphique, on **ne modifie pas l'image directement**. On maintient un unique objet global **`etat = Etat()`** qui regroupe toutes les variables de la scène (`self.x`, `self.y`, `self.rayon`, `self.couleur`, `self.temps`, `self.pause`).",
          "À chaque événement (clic, touche, ou tick d'horloge), le programme suit toujours la même suite `E_0 → E_1 → E_2 ...` : **(1)** mettre à jour les attributs de `etat`, **(2)** appeler `etat.affichage()`, qui commence impérativement par **`Dessin.delete('all')`** (sinon la mémoire sature et l'ancienne image reste dessous !) puis redessine toute la scène."
        ]
      },
      {
        title: "2. Widgets (`Button`, `Scale`) & événements (`root.bind`)",
        paragraphs: [
          "Fais très attention au **nombre de paramètres** attendu par chaque fonction de rappel (*callback*) :"
        ],
        bullets: [
          "`tk.Button(root, text='...', command=fn)` : **`fn()` ne prend AUCUN paramètre**.",
          "`tk.Scale(..., command=fn, from_=1, to=200)` : **`fn(val)` prend 1 paramètre**, reçu en **chaîne `str`** (pense à `int(val)` !).",
          "`root.bind('<Evenement>', fn)` : **`fn(event)` prend 1 paramètre `event`** (`event.x`, `event.y`, `event.num` pour la souris ; `event.keysym` pour le clavier).",
          "Événements du CM 9 : `<Button-1>` (gauche), `<Button-3>` (droit), `<Motion>`, `<ButtonRelease>`, `<Up>`, `<Down>`, `<Left>`, `<Right>`, `<space>`, `<Return>`, `<Key-a>`."
        ]
      },
      {
        title: "3. Boucle temporelle `tictac()` et `Dessin.after`",
        paragraphs: [
          "Ne jamais utiliser `while True:` ou `time.sleep()` avec Tkinter : cela bloque `root.mainloop()` et gèle la fenêtre ! On utilise l'horloge non bloquante **`Dessin.after(ms, tictac)`** *(sans parenthèses après `tictac` !)*.",
          "La fonction `tictac()` incrémente `etat.temps` (et positions/rebonds), appelle `etat.affichage()`, puis se replanifie elle-même toutes les `10` à `40` ms (~24 images/s pour un mouvement fluide). Elle est lancée **une première fois juste avant `root.mainloop()`**. Exemple signature du CM 9 : **Soleil, Terre et Lune** calculés par rotations hiérarchiques `rotation(x, y, r, w, t)`."
        ]
      },
      {
        title: "4. Écrire du code propre (Partie III du CM 9)",
        paragraphs: [
          "Pour le dernier TP et l'examen : choisis des **noms explicites** (qui évitent les commentaires triviaux), réserve les commentaires aux astuces non évidentes et aux interfaces de TAD, ajoute des **docstrings**, privilégie les **fonctions pures courtes** (~10 lignes, ≤ 5 niveaux d'indentation), et limite les variables globales au strict nécessaire (commentées en haut du fichier).",
          "Maxime finale du cours : **« Un code non testé est un code faux ! »** Simplifie dès que ça fonctionne et vérifie chaque cas limite."
        ]
      }
    ],
    diagram: {
      title: "Cycle complet d'une animation Tkinter non bloquante (`Etat` + `after` + `bind`)",
      caption: "`mainloop()` reste toujours réactif aux clics et touches entre deux appels de `tictac()` grâce à `Dessin.after(dt, tictac)`.",
      svg: `<svg viewBox="0 0 640 205" role="img" aria-label="Boucle d'animation Tkinter avec Etat et after">
  <rect x="8" y="8" width="624" height="189" rx="10" fill="var(--surface-2)" stroke="var(--border-strong)"/>
  <!-- Top row: Main animation loop -->
  <rect x="30" y="42" width="128" height="58" rx="8" fill="var(--accent-bg)" stroke="var(--accent)" stroke-width="1.6"/>
  <text x="94" y="66" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--accent)">etat = Etat()</text>
  <text x="94" y="85" text-anchor="middle" font-family="monospace" font-size="10.5" fill="var(--text-muted)">x, y, dx, pause</text>

  <line x1="158" y1="71" x2="196" y2="71" stroke="var(--text-muted)" stroke-width="1.8"/>
  <polygon points="196,67 204,71 196,75" fill="var(--text-muted)"/>

  <rect x="206" y="42" width="150" height="58" rx="8" fill="var(--warn-bg)" stroke="var(--warn)" stroke-width="1.6"/>
  <text x="281" y="66" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--warn-text)">tictac()</text>
  <text x="281" y="84" text-anchor="middle" font-size="10.5" fill="var(--text)">rebonds + mise à jour</text>

  <line x1="356" y1="71" x2="394" y2="71" stroke="var(--text-muted)" stroke-width="1.8"/>
  <polygon points="394,67 402,71 394,75" fill="var(--text-muted)"/>

  <rect x="404" y="42" width="206" height="58" rx="8" fill="var(--ok-bg)" stroke="var(--ok)" stroke-width="1.6"/>
  <text x="507" y="65" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ok-text)">etat.affichage()</text>
  <text x="507" y="83" text-anchor="middle" font-family="monospace" font-size="10.5" fill="var(--text)">delete("all") + redessin</text>

  <!-- Return arrow via after() -->
  <path d="M 507 100 L 507 132 L 281 132 L 281 107" fill="none" stroke="var(--accent)" stroke-width="2"/>
  <polygon points="276,108 281,100 286,108" fill="var(--accent)"/>
  <rect x="315" y="119" width="166" height="24" rx="12" fill="var(--surface)" stroke="var(--accent)"/>
  <text x="398" y="135" text-anchor="middle" font-family="monospace" font-size="10.5" font-weight="700" fill="var(--accent)">after(20, tictac)</text>

  <!-- Side input: bind/event -->
  <rect x="30" y="134" width="174" height="46" rx="7" fill="var(--err-bg)" stroke="var(--err)"/>
  <text x="117" y="154" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--err-text)">root.bind(touche, fn)</text>
  <text x="117" y="170" text-anchor="middle" font-family="monospace" font-size="10.2" fill="var(--text)">def fn(event): modifie etat</text>
  <line x1="94" y1="134" x2="94" y2="107" stroke="var(--err-text)" stroke-width="1.6"/>
  <polygon points="89,108 94,100 99,108" fill="var(--err-text)"/>

  <text x="415" y="176" text-anchor="middle" font-size="11" fill="var(--text-muted)">Appeler tictac() une fois avant root.mainloop() · Pas de () dans after()</text>
</svg>`
    },
    trace: {
      title: "Trace pas à pas : 5 ticks d'un carré rebondissant (`Largeur = 200`, `cote = 40`)",
      code: `def tictac():
    if etat.x + etat.cote >= Largeur or etat.x <= 0:
        etat.dx = -etat.dx
    etat.x = etat.x + etat.dx
    etat.affichage()
    Dessin.after(20, tictac)`,
      headers: ["Tick", "`x` avant", "`x + 40 >= 200` ?", "`dx` après test", "`x` après"],
      rows: [
        ["init", "`145`", "—", "`+10`", "`145`"],
        ["1", "`145`", "`185 >= 200` (`False`)", "`+10`", "`155`"],
        ["2", "`155`", "`195 >= 200` (`False`)", "`+10`", "`165`"],
        ["3", "`165`", "`205 >= 200` (**`True`**)", "**`-10`** (rebond !)", "`155`"],
        ["4", "`155`", "`195 >= 200` (`False`)", "`-10`", "`145`"],
        ["5", "`145`", "`185 >= 200` (`False`)", "`-10`", "`135`"]
      ],
      takeaway: "Le test `etat.x + etat.cote >= Largeur` (et non `etat.x >= Largeur`) évite que le carré ne sorte de `40` pixels à droite avant de rebondir."
    }
  };
})();

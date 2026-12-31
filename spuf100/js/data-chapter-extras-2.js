/* ==========================================================================
   SPUF100 — Méthodes de réflexion, pièges détaillés et exercices corrigés
   Chapitres 5 à 9 (Mode Examen terminal — Priorité Terminal)
   ========================================================================== */
(function () {
  "use strict";
  const S = (window.SPUF100 = window.SPUF100 || {});
  S.CHAPTER_EXTRAS = S.CHAPTER_EXTRAS || {};

  S.CHAPTER_EXTRAS[5] = {
    methods: [
      {
        title: "Faire un croquis du repère Tkinter avant toute formule",
        body: "En Tkinter, `(0, 0)` est **en haut à gauche** et **`y` descend**. Trace un petit carré sur ton brouillon avec les 4 coins `(0,0)`, `(Largeur,0)`, `(0,Hauteur)`, `(Largeur,Hauteur)` et place ton point test (ex. `(0, 10)` mathématique → au-dessus du centre, donc `y_tk < Hauteur / 2`)."
      },
      {
        title: "Séparer la géométrie (`Point`) de l'affichage (`Canvas`)",
        body: "Fais tous tes calculs (distance, milieu, rotation, translation) dans le **repère mathématique** avec des objets `Point(x, y)`. Ne convertis vers Tkinter (`x + L/2`, `-y + H/2`) qu'au tout dernier moment dans `create_line` / `create_oval`."
      },
      {
        title: "Concevoir une classe proprement (`__init__` & `self`)",
        body: "Liste tous les attributs à stocker dans `def __init__(self, ...):` sous la forme `self.nom = ...`. Dans toute méthode, préfixe chaque lecture et écriture d'attribut par **`self.`**."
      },
      {
        title: "Limiter `global` aux seules réaffectations",
        body: "Lire une constante globale (`Largeur`, `Hauteur`, `Dessin`) ne demande **pas** de mot-clé `global`. Écris `global compteur` uniquement si la fonction fait `compteur = ...` (réaffectation)."
      }
    ],
    pitfallsDetailed: [
      {
        trap: "Passer `(x, y, r)` à `create_oval` ou oublier de centrer autour de `(x, y)`.",
        fix: "`create_oval` prend les **deux coins opposés** du carré englobant : **`(x - r, y - r, x + r, y + r)`**."
      },
      {
        trap: "Oublier le signe moins dans `y_tk = -y + Hauteur / 2` (ce qui retourne le dessin à l'envers).",
        fix: "Vérifie mentalement : quand `y` mathématique augmente, `y_tk` doit **diminuer** (monter vers le bord haut)."
      },
      {
        trap: "Écrire `x = 0` au lieu de `self.x = 0` dans une méthode de classe.",
        fix: "Sans `self.`, tu crées une simple variable locale qui disparaît immédiatement à la fin de la méthode."
      },
      {
        trap: "Inverser `width` et `height` dans `tk.Canvas(root, width=Largeur, height=Hauteur)`.",
        fix: "Retiens **`width` = Largeur (axe `x`)** et **`height` = Hauteur (axe `y`)**."
      },
      {
        trap: "Mettre à jour les coordonnées d'un `Point` en passant des degrés à `cos()`/`sin()`.",
        fix: "Les fonctions `cos` et `sin` du module `math` attendent toujours des **radians** (ex. `2 * pi / n`)."
      }
    ],
    exercises: [
      {
        id: "ch5-ex1",
        title: "Classe `Point`, distance à l'origine & milieu",
        difficulty: "Facile",
        lintMode: "terminal",
        statement: `Écris une classe \`Point\` avec les attributs \`x\` et \`y\`, ainsi que :
1. Une méthode \`distance_origine(self)\` renvoyant la distance euclidienne entre \`self\` et \`(0, 0)\`.
2. Une fonction \`milieu(p1, p2)\` qui renvoie un **nouvel objet \`Point\`** situé au milieu du segment \`[p1, p2]\`.`,
        hint: "Importe `sqrt` depuis `math`. Pour `distance_origine`, calcule `sqrt(self.x * self.x + self.y * self.y)`. Pour `milieu`, renvoie `Point((p1.x + p2.x) / 2, (p1.y + p2.y) / 2)`.",
        starter: `from math import sqrt

class Point:
    def __init__(self, x, y):
        pass

    def distance_origine(self):
        pass

def milieu(p1, p2):
    pass`,
        solution: `from math import sqrt

class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def distance_origine(self):
        return sqrt(self.x * self.x + self.y * self.y)

def milieu(p1, p2):
    return Point((p1.x + p2.x) / 2, (p1.y + p2.y) / 2)

a = Point(3, 4)
b = Point(5, 0)
m = milieu(a, b)
assert a.distance_origine() == 5.0
assert m.x == 4.0 and m.y == 2.0`,
        explanation: "Note la différence entre une **méthode** (définie *dans* la classe, reçoit `self`, appelée par `a.distance_origine()`) et une **fonction** (définie *hors* de la classe, appelée par `milieu(a, b)`)."
      },
      {
        id: "ch5-ex2",
        title: "Dessiner un damier `n × n` sur un `Canvas`",
        difficulty: "Moyen",
        lintMode: "terminal",
        statement: `Écris \`dessiner_damier(Dessin, n, taille)\` qui trace une grille carrée de \`n\` lignes par \`n\` colonnes de cases carrées de côté \`taille\` pixels, en alternant \`"black"\` et \`"white"\` (la case en haut à gauche \`(ligne=0, col=0)\` est noire).`,
        hint: "Utilise deux boucles imbriquées `for lig in range(n):` et `for col in range(n):`. La couleur dépend de `(lig + col) % 2 == 0`. Attention : `x0 = col * taille` et `y0 = lig * taille` !",
        starter: `def dessiner_damier(Dessin, n, taille):
    pass`,
        solution: `def dessiner_damier(Dessin, n, taille):
    for lig in range(n):
        for col in range(n):
            x0 = col * taille
            y0 = lig * taille
            x1 = x0 + taille
            y1 = y0 + taille
            if (lig + col) % 2 == 0:
                couleur = "black"
            else:
                couleur = "white"
            Dessin.create_rectangle(x0, y0, x1, y1, fill=couleur)`,
        explanation: "Le grand piège est d'inverser `lig` et `col` : **`col`** déplace horizontalement (**`x`**) et **`lig`** déplace verticalement (**`y`**). L'astuce `(lig + col) % 2 == 0` fonctionne pour toute parité de `n`."
      },
      {
        id: "ch5-ex3",
        title: "Segment mathématique → Tkinter & polygone régulier",
        difficulty: "Classique examen",
        lintMode: "terminal",
        statement: `En supposant l'origine mathématique \`(0, 0)\` placée au **centre** d'un canevas de dimensions \`(largeur, hauteur)\` :
1. Écris \`vers_tk(p, largeur, hauteur)\` renvoyant le couple \`(x_tk, y_tk)\`.
2. Écris \`polygone_regulier(Dessin, n, rayon, largeur, hauteur)\` qui trace les \`n\` côtés d'un polygone régulier centré en \`(0, 0)\` (sommets d'angle \`2 * pi * i / n\`).`,
        hint: "Utilise `cos` et `sin` pour obtenir le point `i` et le point `(i + 1) % n` (ainsi le dernier côté referme le polygone jusqu'au sommet `0` !).",
        starter: `from math import cos, sin, pi

def vers_tk(p, largeur, hauteur):
    pass

def polygone_regulier(Dessin, n, rayon, largeur, hauteur):
    pass`,
        solution: `from math import cos, sin, pi

class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

def vers_tk(p, largeur, hauteur):
    return (p.x + largeur / 2, -p.y + hauteur / 2)

def polygone_regulier(Dessin, n, rayon, largeur, hauteur):
    for i in range(n):
        a1 = 2 * pi * i / n
        a2 = 2 * pi * ((i + 1) % n) / n
        p1 = Point(rayon * cos(a1), rayon * sin(a1))
        p2 = Point(rayon * cos(a2), rayon * sin(a2))
        (x1, y1) = vers_tk(p1, largeur, hauteur)
        (x2, y2) = vers_tk(p2, largeur, hauteur)
        Dessin.create_line(x1, y1, x2, y2, fill="black")`,
        explanation: "La déstructuration `(x1, y1) = vers_tk(...)` est explicitement autorisée par M. Baldellon. Utiliser `(i + 1) % n` garantit que le polygone est fermé sans dupliquer de code après la boucle."
      }
    ]
  };

  S.CHAPTER_EXTRAS[6] = {
    methods: [
      {
        title: "Trancher dès l'énoncé : en place ou nouvelle liste ?",
        body: "Si l'énoncé dit **« modifie la liste `L` »** ou **« procédure »**, modifie `L[i]` directement et ne renvoie rien (`None`). S'il dit **« renvoie une nouvelle liste »**, construis un nouveau tableau sans toucher au paramètre `L`."
      },
      {
        title: "Dessiner les flèches en mémoire (aliasing)",
        body: "Face à un exercice de trace mémoire (`a = [1, 2]; b = a; b[0] = 9`), dessine la **boîte liste** et une flèche depuis chaque variable qui y pointe. Une affectation `b = a` copie la **flèche**, jamais la liste."
      },
      {
        title: "Réussir un parcours en un seul passage",
        body: "Quand on te demande un maximum/deuxième maximum/gagnant **en un seul passage**, n'initialise jamais `maximum = 0` ! Utilise un booléen `trouve = False` (ou les premiers éléments valides) et mets à jour tes variables d'état dans le même tour."
      },
      {
        title: "Gérer les cas impossibles avec `raise` et `try / except`",
        body: "Dans la fonction de calcul, lève une exception explicite (`raise ValueError(\"...\")`) si l'entrée ne permet pas de répondre (liste vide, division par zéro). Dans la fonction d'affichage/appelante, encadre l'appel par `try: ... except ValueError: ...`."
      }
    ],
    pitfallsDetailed: [
      {
        trap: "Écrire `L = L.append(x)` ou `L = L.pop()` en pensant récupérer la liste modifiée.",
        fix: "`L.append(x)` modifie **`L` en place** et renvoie **`None`** : écris simplement `L.append(x)` !"
      },
      {
        trap: "Croire que `copie = L` crée une copie indépendante de `L`.",
        fix: "Pour une vraie copie indépendante, crée un nouveau tableau `[None] * len(L)` (ou `.append` dans `res = []`) et recopie chaque élément."
      },
      {
        trap: "Initialiser `maximum = 0` avant de parcourir une liste pouvant contenir des négatifs.",
        fix: "Initialise avec `trouve = False` / `maximum = None`, ou `maximum = L[0]` après avoir vérifié `len(L) > 0`."
      },
      {
        trap: "Dans `inverser_en_place(L)`, boucler jusqu'à `len(L)` au lieu de `len(L) // 2`.",
        fix: "Boucler sur tout `len(L)` échange chaque paire **deux fois**, ce qui remet la liste exactement dans l'ordre initial !"
      },
      {
        trap: "Confondre `return ValueError(...)` et `raise ValueError(...)`.",
        fix: "Pour déclencher une exception, il faut impérativement le mot-clé **`raise`** (ex. `raise ValueError(\"msg\")`)."
      }
    ],
    exercises: [
      {
        id: "ch6-ex1",
        title: "Inverser une liste en place (sans nouvelle liste)",
        difficulty: "Facile",
        lintMode: "terminal",
        statement: `Écris une **procédure** \`inverser_en_place(L)\` qui renverse l'ordre des éléments de \`L\` directement en mémoire, **sans créer de nouvelle liste ni utiliser \`.reverse()\` ou de slice**.
Exemple : si \`t = [10, 20, 30, 40]\`, après \`inverser_en_place(t)\`, \`t\` vaut \`[40, 30, 20, 10]\`.`,
        hint: "Parcours `i` de `0` à `len(L) // 2` exclu. À chaque tour, échange `L[i]` et `L[len(L) - 1 - i]` à l'aide d'une variable temporaire `tmp`.",
        starter: `def inverser_en_place(L):
    pass`,
        solution: `def inverser_en_place(L):
    n = len(L)
    for i in range(n // 2):
        tmp = L[i]
        L[i] = L[n - 1 - i]
        L[n - 1 - i] = tmp

t = [10, 20, 30, 40]
inverser_en_place(t)
assert t == [40, 30, 20, 10]
t2 = [1, 2, 3]
inverser_en_place(t2)
assert t2 == [3, 2, 1]`,
        explanation: "Pour une liste de taille impaire (ex. `3`), `3 // 2 = 1` : seul l'indice `0` est échangé avec `2`, l'élément central reste naturellement à sa place. Note qu'il n'y a pas de `return` car c'est une procédure en place."
      },
      {
        id: "ch6-ex2",
        title: "Deuxième maximum en un seul passage",
        difficulty: "Classique examen",
        lintMode: "terminal",
        statement: `Écris \`deuxieme_maximum(L)\` qui renvoie la **deuxième plus grande valeur distincte** de \`L\` en **un seul passage**, sans \`max()\` ni \`.sort()\`.
Si \`L\` ne contient pas au moins deux valeurs distinctes, lève \`ValueError\`.
Exemples :
\`>>> deuxieme_maximum([5, 9, 9, 2, 7])\` → \`7\`
\`>>> deuxieme_maximum([-10, -2, -5])\` → \`-5\``,
        hint: "Maintiens `max1`, `max2` et deux booléens `a_max1 = False`, `a_max2 = False`. Quand `x > max1`, l'ancien `max1` devient `max2` ! Quand `x < max1`, teste si `x` bat `max2` (ou si `not a_max2`).",
        starter: `def deuxieme_maximum(L):
    pass`,
        solution: `def deuxieme_maximum(L):
    a_max1 = False
    a_max2 = False
    max1 = None
    max2 = None
    for x in L:
        if not a_max1:
            max1 = x
            a_max1 = True
        elif x > max1:
            max2 = max1
            a_max2 = True
            max1 = x
        elif x < max1 and (not a_max2 or x > max2):
            max2 = x
            a_max2 = True
    if not a_max2:
        raise ValueError("Moins de deux valeurs distinctes")
    return max2

assert deuxieme_maximum([5, 9, 9, 2, 7]) == 7
assert deuxieme_maximum([-10, -2, -5]) == -5`,
        explanation: "La condition `x < max1` (et non `x <= max1`) est indispensable pour gérer les doublons `[5, 9, 9, 2, 7]`. Et grâce à `a_max1` / `a_max2`, la fonction marche aussi avec des nombres tous négatifs sans jamais poser `max1 = 0`."
      },
      {
        id: "ch6-ex3",
        title: "Moyenne des valeurs positives avec `raise` & `try/except`",
        difficulty: "Moyen",
        lintMode: "terminal",
        statement: `1. Écris \`moyenne_positives(L)\` qui renvoie la moyenne des éléments **strictement positifs** de \`L\` (sans \`sum()\`). S'il n'y en a aucun, lève \`ValueError("Aucune valeur positive")\`.
2. Écris \`afficher_moyenne(L)\` qui appelle \`moyenne_positives(L)\` dans un bloc \`try / except ValueError\` et affiche soit la moyenne, soit \`"Impossible : aucune valeur positive"\`.`,
        hint: "Pense à compter `nb` et accumuler `total` dans la même boucle. Teste `if nb == 0: raise ValueError(...)` avant de diviser `total / nb`.",
        starter: `def moyenne_positives(L):
    pass

def afficher_moyenne(L):
    pass`,
        solution: `def moyenne_positives(L):
    total = 0.0
    nb = 0
    for x in L:
        if x > 0:
            total = total + x
            nb = nb + 1
    if nb == 0:
        raise ValueError("Aucune valeur positive")
    return total / nb

def afficher_moyenne(L):
    try:
        m = moyenne_positives(L)
        print("Moyenne :", m)
    except ValueError:
        print("Impossible : aucune valeur positive")

assert moyenne_positives([-3, 4, 0, 6]) == 5.0`,
        explanation: "Séparer le calcul (`return` / `raise`) de l'affichage (`try / except` + `print`) est la bonne architecture Python demandée en TD 6 et en examen."
      }
    ]
  };

  S.CHAPTER_EXTRAS[7] = {
    methods: [
      {
        title: "Respecter aveuglément l'interface du type abstrait",
        body: "Sur les **arbres binaires**, utilise **uniquement** `arbre(r, Ag, Ad)`, `est_feuille(A)`, `racine(A)`, `fg(A)` et `fd(A)`. Ne touche jamais aux crochets `A[0]` ou `A[1]`, même si tu devines comment c'est implémenté en interne."
      },
      {
        title: "Patron récursif universel sur un arbre binaire",
        body: "Écris toujours d'abord **`if est_feuille(A): return ...`** (cas de base). Ensuite, dans le cas général, traite récursivement **`fg(A)`** et **`fd(A)`** et combine-les avec **`racine(A)`**."
      },
      {
        title: "Construire une matrice 2D sans aliasing de lignes",
        body: "Pour une matrice de `n` lignes et `m` colonnes : **`M = [None] * n`**, puis une boucle **`for i in range(n): M[i] = [val] * m`**. Jamais `[[val] * m] * n` !"
      },
      {
        title: "Vérifier l'inversion d'indices dans les matrices",
        body: "Dans `M[i][j]`, **`i`** est la **ligne** (`0 .. len(M)-1`) et **`j`** est la **colonne** (`0 .. len(M[0])-1`). Pour une transposée d'une matrice `n × m`, le résultat a dimension **`m × n`** et `T[j][i] = M[i][j]`."
      }
    ],
    pitfallsDetailed: [
      {
        trap: "Allouer une matrice avec `M = [[0] * m] * n` (toutes les lignes partagent le même tableau !).",
        fix: "Alloue **chaque ligne dans une boucle** : `M = [None] * n`, puis `for i in range(n): M[i] = [0] * m`."
      },
      {
        trap: "Appeler `fg(A)` ou `fd(A)` *avant* d'avoir vérifié `if est_feuille(A):`.",
        fix: "Une feuille n'a pas de fils : **`est_feuille(A)` est toujours la toute première ligne** de la fonction."
      },
      {
        trap: "Utiliser `A[0]`, `A[1]` ou `len(A)` sur un arbre abstrait au lieu de l'interface fournie.",
        fix: "Si l'énoncé fournit `racine`, `fg`, `fd`, `est_feuille`, `arbre`, utilise exclusivement ces 5 fonctions."
      },
      {
        trap: "Écrire `max(hauteur(fg(A)), hauteur(fd(A)))` dans un examen où `max()` est interdit.",
        fix: "Stocke `hg = hauteur(fg(A))` et `hd = hauteur(fd(A))` puis compare avec `if hg > hd: return 1 + hg` / `return 1 + hd` !"
      },
      {
        trap: "Dans la transposée d'une matrice rectangulaire, oublier d'inverser `n` et `m`.",
        fix: "Calcule `nb_lig = len(M)` et `nb_col = len(M[0])`, puis crée une matrice de `nb_col` lignes et `nb_lig` colonnes."
      }
    ],
    exercises: [
      {
        id: "ch7-ex1",
        title: "Hauteur et nombre de feuilles d'un arbre abstrait",
        difficulty: "Facile",
        lintMode: "terminal",
        statement: `On dispose de l'interface d'arbre binaire : \`est_feuille(A)\`, \`racine(A)\`, \`fg(A)\`, \`fd(A)\`.
1. Écris \`nb_feuilles(A)\` qui renvoie le nombre de feuilles de \`A\` (une feuille seule en compte \`1\`).
2. Écris \`hauteur(A)\` qui renvoie la hauteur de \`A\` (convention : une feuille seule a hauteur \`0\`), **sans utiliser \`max()\`**.`,
        hint: "Dans `hauteur(A)`, pense à stocker `hg = hauteur(fg(A))` et `hd = hauteur(fd(A))` pour éviter de rappeler deux fois chaque sous-arbre !",
        starter: `def nb_feuilles(A):
    pass

def hauteur(A):
    pass`,
        solution: `def nb_feuilles(A):
    if est_feuille(A):
        return 1
    return nb_feuilles(fg(A)) + nb_feuilles(fd(A))

def hauteur(A):
    if est_feuille(A):
        return 0
    hg = hauteur(fg(A))
    hd = hauteur(fd(A))
    if hg > hd:
        return 1 + hg
    return 1 + hd`,
        explanation: "Deux pièges évités dans `hauteur` : (1) pas d'appel à `max()`, (2) stocker `hg` et `hd` évite de recalculer deux fois le même sous-arbre (ce qui exploserait le temps d'exécution !)."
      },
      {
        id: "ch7-ex2",
        title: "Évaluer un arbre d'expression arithmétique",
        difficulty: "Classique examen",
        lintMode: "terminal",
        statement: `On représente une expression arithmétique par un arbre binaire abstrait :
- Chaque **feuille** est un nombre (on obtient sa valeur directement avec \`val_feuille(A)\`, ou \`A\` selon la convention — utilise ici \`A\` directement comme dans le cours).
- Chaque **nœud interne** a pour \`racine(A)\` l'opérateur \`"+"\` , \`"-"\` ou \`"*"\`.
Écris \`evaluer(A)\` qui calcule la valeur numérique de l'arbre.`,
        hint: "Cas de base : si `est_feuille(A)`, renvoie `A`. Sinon, évalue `vg = evaluer(fg(A))` et `vd = evaluer(fd(A))`, récupère `op = racine(A)`, puis applique `+`, `-` ou `*`.",
        starter: `def evaluer(A):
    pass`,
        solution: `def evaluer(A):
    if est_feuille(A):
        return A
    vg = evaluer(fg(A))
    vd = evaluer(fd(A))
    op = racine(A)
    if op == "+":
        return vg + vd
    elif op == "-":
        return vg - vd
    elif op == "*":
        return vg * vd
    raise ValueError("Operateur inconnu : " + str(op))`,
        explanation: "C'est l'exercice type `Session 1` sur les arbres ! Note l'ordre `vg - vd` (important pour la soustraction qui n'est pas commutative) et la sécurité `raise ValueError` si un opérateur inattendu apparaît."
      },
      {
        id: "ch7-ex3",
        title: "Transposée d'une matrice (sans aliasing)",
        difficulty: "Moyen",
        lintMode: "terminal",
        statement: `Écris \`transposee(M)\` qui renvoie la **nouvelle matrice** transposée de \`M\` (si \`M\` est de taille \`n × m\`, la transposée est de taille \`m × n\` avec \`T[j][i] == M[i][j]\`), sans aliasing de lignes.
Exemple : \`transposee([[1, 2, 3], [4, 5, 6]])\` → \`[[1, 4], [2, 5], [3, 6]]\`.`,
        hint: "Gère le cas `len(M) == 0` en renvoyant `[]`. Sinon pose `n = len(M)`, `m = len(M[0])`, alloue `T` ligne par ligne (`m` lignes de taille `n`), puis remplis `T[j][i] = M[i][j]`.",
        starter: `def transposee(M):
    pass`,
        solution: `def transposee(M):
    if len(M) == 0:
        return []
    n = len(M)
    m = len(M[0])
    T = [None] * m
    for j in range(m):
        T[j] = [None] * n
        for i in range(n):
            T[j][i] = M[i][j]
    return T

assert transposee([[1, 2, 3], [4, 5, 6]]) == [[1, 4], [2, 5], [3, 6]]
assert transposee([]) == []`,
        explanation: "Allouer `T[j] = [None] * n` à l'intérieur de la boucle garantit `m` lignes totalement indépendantes en mémoire. On peut vérifier ensuite que modifier `T[0][0]` ne modifie ni les autres lignes ni `M`."
      }
    ]
  };

  S.CHAPTER_EXTRAS[8] = {
    methods: [
      {
        title: "Choisir la bonne structure : `set` ou `dict` ?",
        body: "Besoin de **dédoublonner** ou de tester rapidement si un élément existe ? Choisis un **ensemble** (`set()`). Besoin d'**associer** une information à chaque clé (compteur, traduction, liste de valeurs) ? Choisis un **dictionnaire** (`{}`)."
      },
      {
        title: "Le réflexe `if cle in d:` avant toute lecture/incrémentation",
        body: "Lire `d[cle]` quand `cle` est absente provoque un crash `KeyError`. Pour compter ou regrouper : `if cle in d: d[cle] = ...` / `else: d[cle] = valeur_initiale`."
      },
      {
        title: "Anticiper les collisions lors d'une inversion de dictionnaire",
        body: "Demande-toi : *deux clés peuvent-elles avoir la même valeur ?* Si oui, la valeur du dictionnaire inversé doit être une **liste** (`res[val] = [cle]` puis `res[val].append(cle)`), sinon une clé écraserait l'autre !"
      },
      {
        title: "Respecter le cycle de vie d'un fichier texte UTF-8",
        body: "1) `open(chemin, \"r\"/\"w\", encoding=\"utf-8\")`, 2) lire ligne par ligne (`for ligne in f:`) et **retirer le `\"\\n\"` final** (sans slice si interdit), 3) écrire avec `+ \"\\n\"`, 4) **`f.close()`** systématiquement."
      }
    ],
    pitfallsDetailed: [
      {
        trap: "Écrire `E = {}` pour créer un ensemble vide (en Python, `{}` est un **dictionnaire** vide !).",
        fix: "Un ensemble vide s'écrit toujours **`E = set()`** (et `E.add(x)`, jamais `E.append(x)`)."
      },
      {
        trap: "Faire `d[mot] = d[mot] + 1` sans tester si `mot` est déjà présent (`KeyError`).",
        fix: "Teste toujours **`if mot in d:`** avant d'incrémenter ; sinon initialise **`d[mot] = 1`**."
      },
      {
        trap: "Inverser un dictionnaire avec `inv[v] = k` quand plusieurs clés partagent la même valeur.",
        fix: "Regroupe les clés dans des **listes** (`inv[v] = [k]` si nouvelle, sinon `inv[v].append(k)`)."
      },
      {
        trap: "Oublier `f.close()` après une écriture ou oublier de retirer `\"\\n\"` en fin de ligne lue.",
        fix: "Ferme toujours le fichier avec **`f.close()`** (ou `with open(...) as f:`) et nettoie le `\"\\n\"` final."
      },
      {
        trap: "Utiliser `ligne.split(\",\")` ou `ligne[:-1]` alors que `.split()` et les slices sont interdits.",
        fix: "Retire le `\"\\n\"` avec une petite boucle `for i in range(n - 1):` et découpe manuellement si nécessaire."
      }
    ],
    exercises: [
      {
        id: "ch8-ex1",
        title: "Comptage de fréquences de lettres (dictionnaire)",
        difficulty: "Facile",
        lintMode: "terminal",
        statement: `Écris \`compter_lettres(texte)\` qui renvoie un dictionnaire associant chaque **lettre** (convertie en minuscule) à son nombre d'occurrences dans \`texte\`. Les espaces, chiffres et ponctuations sont ignorés.
*(En mode Terminal, \`.lower()\` et \`.isalpha()\` sont autorisés.)*
Exemple : \`compter_lettres("Bonjour !")\` → \`{'b': 1, 'o': 2, 'n': 1, 'j': 1, 'u': 1, 'r': 1}\`.`,
        hint: "Parcours `for c in texte:`. Si `c.isalpha()`, convertis `lettre = c.lower()`, puis incrémente `freq[lettre]` en testant d'abord `if lettre in freq:`.",
        starter: `def compter_lettres(texte):
    pass`,
        solution: `def compter_lettres(texte):
    freq = {}
    for c in texte:
        if c.isalpha():
            lettre = c.lower()
            if lettre in freq:
                freq[lettre] = freq[lettre] + 1
            else:
                freq[lettre] = 1
    return freq

assert compter_lettres("Bonjour !") == {"b": 1, "o": 2, "n": 1, "j": 1, "u": 1, "r": 1}
assert compter_lettres("Aa1 b") == {"a": 2, "b": 1}`,
        explanation: "Attention à l'ordre : convertis bien `c.lower()` *avant* de tester `if lettre in freq:`, sinon `'A'` et `'a'` seraient comptés dans deux entrées séparées !"
      },
      {
        id: "ch8-ex2",
        title: "Ensembles & regroupement de mots par longueur",
        difficulty: "Moyen",
        lintMode: "terminal",
        statement: `1. Écris \`elements_communs(L1, L2)\` qui renvoie l'**ensemble** (\`set\`) des éléments présents à la fois dans \`L1\` et dans \`L2\`.
2. Écris \`regrouper_par_longueur(mots)\` qui renvoie un dictionnaire associant chaque longueur \`k\` à la liste des mots de longueur \`k\` (sans perte en cas de mots de même longueur).`,
        hint: "Pour (1), crée `e1 = set()` puis remplis-le avec `e1.add(x)`, puis construis `communs = set()` avec les éléments de `L2` présents dans `e1`. Pour (2), crée `[mot]` si la clé est absente, sinon `.append(mot)`.",
        starter: `def elements_communs(L1, L2):
    pass

def regrouper_par_longueur(mots):
    pass`,
        solution: `def elements_communs(L1, L2):
    e1 = set()
    for x in L1:
        e1.add(x)
    communs = set()
    for y in L2:
        if y in e1:
            communs.add(y)
    return communs

def regrouper_par_longueur(mots):
    groupes = {}
    for mot in mots:
        k = len(mot)
        if k in groupes:
            groupes[k].append(mot)
        else:
            groupes[k] = [mot]
    return groupes

assert elements_communs([1, 2, 2, 3], [2, 3, 4]) == {2, 3}
assert regrouper_par_longueur(["un", "de", "trois"]) == {2: ["un", "de"], 5: ["trois"]}`,
        explanation: "Utiliser un ensemble `e1` rend chaque test `if y in e1:` instantané (en temps constant) même sur de très grandes listes, et garantit l'absence de doublons dans `communs`."
      },
      {
        id: "ch8-ex3",
        title: "Filtrer les lignes d'un fichier texte UTF-8",
        difficulty: "Classique examen",
        lintMode: "terminal",
        statement: `Écris \`filtrer_fichier(src, dst, mot_cle)\` qui lit le fichier texte UTF-8 \`src\` ligne par ligne, retire le \`"\\n"\` final (**sans slice ni \`.strip()\`**), et écrit dans le fichier \`dst\` toutes les lignes contenant \`mot_cle\`, suivies de \`"\\n"\`. N'oublie pas de fermer les deux fichiers !`,
        hint: "Définis d'abord `retirer_saut_ligne(ligne)` qui recopie les `len(ligne) - 1` premiers caractères si le dernier vaut `\"\\n\"`. Ensuite ouvre `src` en `\"r\"` et `dst` en `\"w\"`, parcours `for ligne in f_src:`, teste `if mot_cle in propre:` et écris `propre + \"\\n\"`.",
        starter: `def retirer_saut_ligne(ligne):
    pass

def filtrer_fichier(src, dst, mot_cle):
    pass`,
        solution: `def retirer_saut_ligne(ligne):
    n = len(ligne)
    if n > 0 and ligne[n - 1] == "\\n":
        res = ""
        for i in range(n - 1):
            res = res + ligne[i]
        return res
    return ligne

def filtrer_fichier(src, dst, mot_cle):
    f_src = open(src, "r", encoding="utf-8")
    f_dst = open(dst, "w", encoding="utf-8")
    for ligne in f_src:
        propre = retirer_saut_ligne(ligne)
        if mot_cle in propre:
            f_dst.write(propre + "\\n")
    f_src.close()
    f_dst.close()`,
        explanation: "Retirer `\"\\n\"` avant de réécrire avec `+ \"\\n\"` évite les doubles retours à la ligne, et évite aussi qu'une dernière ligne sans `\"\\n\"` se retrouve collée à la suivante."
      }
    ]
  };

  S.CHAPTER_EXTRAS[9] = {
    methods: [
      {
        title: "Structurer l'animation autour de `class Etat`",
        body: "Range **toutes** les variables qui évoluent dans le temps (`x`, `y`, `dx`, `dy`, `pause`, `ticks`) dans un unique objet global `etat = Etat()`. Cela évite une cascade de `global x, y, dx, dy` dans chaque fonction."
      },
      {
        title: "Appliquer la boucle temporelle en 4 étapes dans `tictac()`",
        body: "1) **Si pas en pause** : tester les rebonds, puis mettre à jour la position. 2) Appeler **`etat.affichage()`**. 3) Replanifier avec **`Dessin.after(dt, tictac)`** *(jamais `tictac()` avec parenthèses !)*. 4) Appeler `tictac()` **une fois** avant `root.mainloop()`."
      },
      {
        title: "Toujours effacer avant de redessiner",
        body: "La toute première ligne de `affichage(self)` doit être **`Dessin.delete(\"all\")`**. Ensuite seulement tu redessines la scène complète à partir des attributs courants de `self`."
      },
      {
        title: "Respecter la signature des événements `root.bind` vs `Button`",
        body: "Une fonction liée par **`root.bind(\"<space>\", fn)`** reçoit **obligatoirement** un paramètre `event` : `def fn(event):`. Une fonction liée par `tk.Button(..., command=fn)` ne prend **aucun** paramètre : `def fn():`."
      }
    ],
    pitfallsDetailed: [
      {
        trap: "Écrire `Dessin.after(20, tictac())` avec des parenthèses après `tictac`.",
        fix: "Passe le **nom de la fonction sans parenthèses** : **`Dessin.after(20, tictac)`** ! Sinon elle s'appelle immédiatement à l'infini."
      },
      {
        trap: "Utiliser `while True:` et `time.sleep(...)` pour animer une fenêtre Tkinter.",
        fix: "Cela bloque la boucle graphique `mainloop()` et gèle la fenêtre ! Utilise toujours **`Dessin.after(ms, tictac)`**."
      },
      {
        trap: "Oublier `Dessin.delete(\"all\")` dans `affichage(self)` (l'objet laisse une traînée).",
        fix: "Efface systématiquement le canevas en début de `affichage(self)` avant de redessiner."
      },
      {
        trap: "Oublier le paramètre `event` dans un callback `root.bind(...)` (`TypeError` au 1er clic/touche).",
        fix: "Écris toujours **`def action(event):`** pour tout événement clavier ou souris."
      },
      {
        trap: "Oublier d'appeler `tictac()` une première fois avant `root.mainloop()`.",
        fix: "Sans appel initial à `tictac()`, le chronomètre `after` n'est jamais lancé et la scène reste figée."
      }
    ],
    exercises: [
      {
        id: "ch9-ex1",
        title: "Carré rebondissant horizontalement (`Etat` + `tictac`)",
        difficulty: "Facile",
        lintMode: "terminal",
        statement: `On suppose \`Largeur = 600\`, \`Hauteur = 300\`, \`root\` et \`Dessin\` déjà créés.
Écris la classe \`Etat\` et la fonction \`tictac()\` pour animer un carré de côté \`c = 40\` qui se déplace horizontalement à la vitesse \`dx = 4\` et rebondit sur les bords gauche (\`0\`) et droit (\`Largeur\`), toutes les \`20\` ms.`,
        hint: "Stocke `self.x`, `self.y`, `self.cote`, `self.dx`. Le carré touche le bord gauche quand `etat.x <= 0` et le bord droit quand `etat.x + etat.cote >= Largeur` : inverse alors `etat.dx = -etat.dx`.",
        starter: `class Etat:
    def __init__(self):
        pass

    def affichage(self):
        pass

etat = Etat()

def tictac():
    pass`,
        solution: `class Etat:
    def __init__(self):
        self.x = 100
        self.y = Hauteur // 2 - 20
        self.cote = 40
        self.dx = 4
        self.affichage()

    def affichage(self):
        Dessin.delete("all")
        Dessin.create_rectangle(
            self.x, self.y,
            self.x + self.cote, self.y + self.cote,
            fill="cyan"
        )

etat = Etat()

def tictac():
    if etat.x + etat.cote >= Largeur or etat.x <= 0:
        etat.dx = -etat.dx
    etat.x = etat.x + etat.dx
    etat.affichage()
    Dessin.after(20, tictac)

tictac()
root.mainloop()`,
        explanation: "Attention à la condition du bord droit : comme `x` est le coin **gauche** du carré, le bord droit vaut **`x + cote`**. Ne pas oublier `tictac()` avant `root.mainloop()` et pas de parenthèses dans `after(20, tictac)` !"
      },
      {
        id: "ch9-ex2",
        title: "Contrôles clavier (`accelerer`, `ralentir`, `inverser`)",
        difficulty: "Moyen",
        lintMode: "terminal",
        statement: `En reprenant \`etat\` (qui possède \`etat.dx\`), écris trois fonctions liées au clavier via \`root.bind\` :
- \`<Up>\` : \`accelerer(event)\` double la vitesse \`etat.dx\` (plafonnée en magnitude à \`20\`).
- \`<Down>\` : \`ralentir(event)\` divise la vitesse \`etat.dx\` par \`2\` (sauf si elle deviendrait entre \`-1\` et \`1\`).
- \`<space>\` : \`inverser(event)\` inverse le sens de déplacement.`,
        hint: "Pense que `etat.dx` peut être négatif ! Teste sans `abs()` avec `-20 < etat.dx * 2 and etat.dx * 2 < 20` (ou `<= 20`) pour garder le signe exact.",
        starter: `def accelerer(event):
    pass

def ralentir(event):
    pass

def inverser(event):
    pass`,
        solution: `def accelerer(event):
    nouveau = etat.dx * 2
    if -20 <= nouveau and nouveau <= 20:
        etat.dx = nouveau
    elif etat.dx > 0:
        etat.dx = 20
    else:
        etat.dx = -20

def ralentir(event):
    nouveau = etat.dx / 2
    if nouveau <= -1 or nouveau >= 1:
        etat.dx = nouveau

def inverser(event):
    etat.dx = -etat.dx

root.bind("<Up>", accelerer)
root.bind("<Down>", ralentir)
root.bind("<space>", inverser)`,
        explanation: "Traiter le signe de `etat.dx` évite deux bugs fréquents : (1) comparer `etat.dx * 2 <= 20` sans traiter les négatifs, (2) ralentir jusqu'à `0` et ne plus jamais pouvoir redémarrer avec `* 2`."
      },
      {
        id: "ch9-ex3",
        title: "Chronomètre graphique 10e de seconde (`Button` + `after`)",
        difficulty: "Classique examen",
        lintMode: "terminal",
        statement: `Écris un chronomètre Tkinter minimal qui affiche le temps écoulé au format \`"X.Y s"\` (au centre du canevas via \`Dessin.create_text\`), mis à jour toutes les \`100\` ms par \`tictac()\`.
Ajoute deux callbacks de boutons (\`tk.Button\`) :
- \`basculer_pause()\` (démarre/met en pause)
- \`reinitialiser()\` (remet \`etat.ticks\` à \`0\` et met en pause).`,
        hint: "Les fonctions passées à `Button(..., command=...)` ne prennent **pas** `event`. Stocke un entier `etat.ticks` (dixièmes de seconde) : les secondes valent `etat.ticks // 10` et les dixièmes `etat.ticks % 10` (évite les imprécisions des flottants !).",
        starter: `class Etat:
    def __init__(self):
        pass

    def affichage(self):
        pass

etat = Etat()

def tictac():
    pass

def basculer_pause():
    pass

def reinitialiser():
    pass`,
        solution: `class Etat:
    def __init__(self):
        self.ticks = 0
        self.pause = True
        self.affichage()

    def affichage(self):
        Dessin.delete("all")
        sec = self.ticks // 10
        dix = self.ticks % 10
        texte = str(sec) + "." + str(dix) + " s"
        Dessin.create_text(Largeur // 2, Hauteur // 2, text=texte)

etat = Etat()

def tictac():
    if not etat.pause:
        etat.ticks = etat.ticks + 1
        etat.affichage()
    Dessin.after(100, tictac)

def basculer_pause():
    etat.pause = not etat.pause

def reinitialiser():
    etat.ticks = 0
    etat.pause = True
    etat.affichage()

tictac()
root.mainloop()`,
        explanation: "Stocker un entier `ticks` plutôt qu'un flottant `temps += 0.1` évite les erreurs d'arrondi binaire (`0.30000000000000004 s`) ! Et remarque que `basculer_pause()` et `reinitialiser()` n'ont pas de paramètre `event` car elles sont liées à des `Button`."
      }
    ]
  };
})();

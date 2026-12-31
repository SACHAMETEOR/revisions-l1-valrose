/* ==========================================================================
   SPUF100 — Fiches de cours synthétiques (Chapitres 0 à 9)
   Fidèles aux CM sans animations et corrigés TD/TP d'Olivier Baldellon
   ========================================================================== */
(function () {
  "use strict";
  const S = (window.SPUF100 = window.SPUF100 || {});

  S.CHAPTERS = [
    {
      id: 0,
      num: "0",
      title: "Expressions, écriture binaire et logique",
      shortTitle: "Binaire & logique",
      priority: "partiel",
      priorityLabel: "Partiel (Ch. 0–4)",
      summary:
        "Conversions entre décimal et binaire (entiers positifs et négatifs signés sur 8 bits en complément à 2), évaluation d'expressions booléennes et négation sans `not` grâce aux lois de De Morgan.",
      sources: [
        "Chapitre 0/Cours/CM_0_Expressions_Binaire_Logique.pdf",
        "Chapitre 0/Exercices/TD_0_Sujet.pdf & TD_0_Corrige.py"
      ],
      concepts: [
        {
          title: "Entier positif → Binaire (divisions successives par 2)",
          body: "On divise successivement par 2 en notant le reste (`0` ou `1`) jusqu'à obtenir un quotient nul. On lit ensuite les restes **de bas en haut** (du dernier reste vers le premier)."
        },
        {
          title: "Binaire positif → Décimal (algorithme du cours)",
          body: "Chaque bit à la position `k` (en partant de `0` à droite) vaut `bit × 2^k`. On peut aussi dérouler par schéma de Horner : partir de `0`, et pour chaque bit faire `n = 2 * n + bit`."
        },
        {
          title: "Binaire signé sur 8 bits (complément à 2)",
          body: "Plage représentable : **-128 à +127**. Bit de poids fort (à gauche) = `0` pour positif, `1` pour négatif. Pour coder `-n` (`n > 0`) : écrire `n` sur 8 bits, **inverser tous les bits** (`0↔1`), puis **ajouter 1**. Même opération pour décoder un nombre commençant par `1`."
        },
        {
          title: "Logique booléenne & lois de De Morgan",
          body: "`not (A and B)` équivaut à `(not A) or (not B)`, et `not (A or B)` équivaut à `(not A) and (not B)`. La négation d'une comparaison retourne son opposé strict/large : `<` ↔ `>=`, `>` ↔ `<=`, `==` ↔ `!=`."
        }
      ],
      table: {
        headers: ["Expression initiale", "Négation sans `not` (De Morgan)", "Piège fréquent"],
        rows: [
          ["`a > b and b != c`", "`a <= b or b == c`", "Oublier de remplacer `and` par `or`"],
          ["`c + c < a`", "`c + c >= a`", "Écrire `>` au lieu de `>=` (cas d'égalité !)"],
          ["`a % 4 == 0 and a % 100 != 0`", "`a % 4 != 0 or a % 100 == 0`", "Utiliser `not` alors que l'énoncé l'interdit"]
        ]
      },
      snippets: [
        {
          title: "Année bissextile & négation sans `not` (TD 0 — Ex. 4)",
          badge: "Strict OK",
          badgeClass: "badge-ok",
          code: `def bissextile(annee):
    return (annee % 4 == 0 and annee % 100 != 0) or annee % 400 == 0

def annee_normale(annee):
    # Négation exacte de bissextile par les lois de De Morgan
    return (annee % 4 != 0 or annee % 100 == 0) and annee % 400 != 0`
        },
        {
          title: "Négation d'une fonction booléenne (Partiel 2024-11 — Ex. 2)",
          badge: "Strict OK",
          badgeClass: "badge-ok",
          code: `def toto(a, b, c):
    return (a > b and b != c) or c + c < a

def nono(a, b, c):
    # Toujours égale à not toto(a, b, c), sans utiliser not ni if
    return (a <= b or b == c) and c + c >= a`
        }
      ],
      pitfalls: [
        "En complément à 2 sur 8 bits, **n'oublie pas de compléter à 8 bits avec des `0` à gauche** *avant* d'inverser les bits !",
        "La question « Calculs binaires » (3,5 à 4,5 pts) demande d'écrire **les étapes de l'algorithme vu en cours**, pas juste le résultat final.",
        "Une comparaison enchaînée comme `0 < x < 10` est à proscrire : écris toujours `0 < x and x < 10`."
      ]
    },
    {
      id: 1,
      num: "1",
      title: "Variables, fonctions et conditions",
      shortTitle: "Fonctions & tests",
      priority: "partiel",
      priorityLabel: "Partiel (Ch. 0–4)",
      summary:
        "Affectation, types de base (`int`, `float`, `bool`, `str`), division euclidienne (`//` et `%`), définition de fonctions avec `return` (et non `print`), structures conditionnelles `if/elif/else` et tests unitaires avec `assert`.",
      sources: [
        "Chapitre 1/Cours/CM_1_Sans_Animations.pdf",
        "Chapitre 1/Exercices/TD 1.pdf & TD_1_Corrige.py",
        "Chapitre 1/Exercices/TP 1.pdf & TP_1_Corrige.py"
      ],
      concepts: [
        {
          title: "`return` vs `print()`",
          body: "`print()` affiche dans la console mais **la fonction renvoie `None`**. Si l'énoncé dit « qui renvoie… » ou montre un exemple sans affichage (`>>> f(3)` suivi de `9`), il faut **impérativement** `return`."
        },
        {
          title: "Division entière `//` et modulo `%`",
          body: "`a // b` donne le quotient entier, `a % b` donne le reste. Essentiel pour la parité (`n % 2 == 0`), le chiffre des unités (`n % 10`), ou supprimer le dernier chiffre (`n // 10`)."
        },
        {
          title: "Conditions `if / elif / else`",
          body: "Seule la première branche vraie est exécutée. Pour renvoyer un booléen, `return (n % 2 == 0)` est plus propre et direct qu'un `if ...: return True else: return False`."
        },
        {
          title: "Tests unitaires avec `assert`",
          body: "Un `assert` vérifie qu'une condition est vraie (sinon lève `AssertionError`). En examen, écrire **des tests diversifiés** : cas nominal, cas faux, cas limites (`0`, chaîne vide `\"\"`, liste vide `[]`, égalité)."
        }
      ],
      snippets: [
        {
          title: "Fonction pure & tests diversifiés",
          badge: "Strict OK",
          badgeClass: "badge-ok",
          code: `def valeur_absolue(x):
    if x < 0:
        return -x
    return x

def est_majeur(j0, m0, a0, j1, m1, a1):
    # Date de naissance (j0, m0, a0), date actuelle (j1, m1, a1)
    return a1 > a0 + 18 or (a1 == a0 + 18 and m1 > m0) or (a1 == a0 + 18 and m1 == m0 and j1 >= j0)

assert valeur_absolue(3) == 3
assert valeur_absolue(-5) == 5
assert valeur_absolue(0) == 0`
        },
        {
          title: "Ou exclusif (XOR) sans opérateur spécial (Partiel 2024-11)",
          badge: "Strict OK",
          badgeClass: "badge-ok",
          code: `def oui_non_bof(n):
    # True si divisible par 2 ou par 3, mais pas les deux
    div2 = (n % 2 == 0)
    div3 = (n % 3 == 0)
    return (div2 or div3) and not (div2 and div3)`
        }
      ],
      pitfalls: [
        "Écrire `def f(x): print(x * 2)` au lieu de `return x * 2` fait échouer tout appel réutilisant le résultat (`y = f(3) + 1` provoque `TypeError` avec `None`).",
        "Ne pas écrire `x = 1` puis tester `x = 2` : l'égalité s'écrit `==`, l'affectation s'écrit `=`.",
        "Dans `f(x)` renvoyant un booléen, `if cond: return True` suivi de `else: return False` fonctionne mais se simplifie en `return cond`."
      ]
    },
    {
      id: 2,
      num: "2",
      title: "Itérations (while) et récursions",
      shortTitle: "while & récursion",
      priority: "partiel",
      priorityLabel: "Partiel (Ch. 0–4)",
      summary:
        "Boucles conditionnelles `while` (compteur, seuil, terminaison), fonctions récursives (cas de base + appel récursif vers un sous-problème strictement plus petit), suites récurrentes et recherche dichotomique de racine.",
      sources: [
        "Chapitre 2/Cours/CM_2_Sans_Animations.pdf",
        "Chapitre 2/Exercices/TD_2_Sujet.pdf & TD_2_Corrige.py",
        "Chapitre 2/Exercices/TP_2_Sujet.pdf & TP_2_Corrige.py"
      ],
      concepts: [
        {
          title: "Terminaison d'une boucle `while`",
          body: "Trois éléments obligatoires : (1) **initialisation** avant la boucle, (2) **condition de continuation** dans le `while`, (3) **mise à jour** de la variable de contrôle **dans tous les chemins** de la boucle (pas uniquement dans un `else` !)."
        },
        {
          title: "Structure d'une fonction récursive",
          body: "Toujours : (1) un ou plusieurs **cas de base** qui s'arrêtent sans appel récursif, (2) un **appel récursif** sur un argument strictement plus petit (ex. `n - 1` ou `n // 2`)."
        },
        {
          title: "Binaire impératif et récursif (TD 2 — Ex. 6)",
          body: "En récursif, l'appel `affiche_binaire_rec(n // 2)` *avant* `print(n % 2, end='')` affiche naturellement les bits dans le bon ordre (du poids fort au poids faible)."
        },
        {
          title: "Recherche dichotomique (TVI)",
          body: "Si `f(a) <= 0 <= f(b)`, on calcule le milieu `m = (a + b) / 2`. Tant que `abs(f(m)) >= 1e-3` (ou précision demandée), si `f(m) > 0` on pose `b = m`, sinon `a = m`."
        }
      ],
      snippets: [
        {
          title: "Suite récurrente : version récursive et itérative",
          badge: "Strict OK",
          badgeClass: "badge-ok",
          code: `# u_0 = 1, u_{n+1} = 0.9 * u_n + 2
def u_rec(n):
    if n == 0:
        return 1
    return 0.9 * u_rec(n - 1) + 2

def u_iter(n):
    val = 1
    i = 0
    while i < n:
        val = 0.9 * val + 2
        i = i + 1
    return val`
        },
        {
          title: "Dichotomie sur [a, b] (Partiel 2026-11 — Ex. 3)",
          badge: "Strict OK",
          badgeClass: "badge-ok",
          code: `def presque_nulle(y):
    return -1e-3 < y and y < 1e-3

def trouver_racine(f, a, b):
    m = (a + b) / 2
    while not presque_nulle(f(m)):
        if f(m) < 0:
            a = m
        else:
            b = m
        m = (a + b) / 2
    return m`
        },
        {
          title: "Conversion binaire récursive (TD 2 — Ex. 6)",
          badge: "Strict OK",
          badgeClass: "badge-ok",
          code: `def affiche_binaire_rec(n):
    if n > 1:
        affiche_binaire_rec(n // 2)
    print(n % 2, end="")

def affiche_binaire(n):
    affiche_binaire_rec(n)
    print()`
        }
      ],
      pitfalls: [
        "Mettre `i = i + 1` dans le `else` d'un `if i % 10 == 0:` provoque une **boucle infinie** dès `i = 0` (classique du Partiel 2024-03 !).",
        "Oublier le `return` devant l'appel récursif (`u_rec(n - 1)` au lieu de `return u_rec(n - 1)`) renvoie `None`.",
        "Une fonction récursive sans cas de base déclenche `RecursionError`."
      ]
    },
    {
      id: 3,
      num: "3",
      title: "Boucles for et séquences",
      shortTitle: "for, chaînes & tableaux",
      priority: "partiel",
      priorityLabel: "Partiel (Ch. 0–4)",
      summary:
        "Parcours par indices `for i in range(len(seq)):`, manipulation de chaînes (immuables), tuples avec déstructuration `(x, y) = p`, et tableaux pré-alloués `[None] * n` (filtrage en 2 passes sans `append`).",
      sources: [
        "Chapitre 3/Cours/CM_3_Sans_Animations.pdf",
        "Chapitre 3/Exercices/TD3.pdf & TD_3_Corrige.py",
        "Chapitre 3/Exercices/TP_3_Sujet.pdf & TP_3_Corrige.py"
      ],
      concepts: [
        {
          title: "`range(debut, fin, pas)`",
          body: "La borne `fin` est toujours **exclue**. `range(5)` → `0, 1, 2, 3, 4`. À l'envers : `range(len(L) - 1, -1, -1)` → `len(L)-1, ..., 1, 0`."
        },
        {
          title: "Immutabilité des chaînes & tuples",
          body: "On ne peut **jamais** écrire `s[0] = 'A'` ni `t[0] = 5`. Il faut construire une nouvelle chaîne `res = \"\"` par concaténation `res = res + ...`, ou un nouveau tuple. Les **listes** (tableaux) sont mutables (`L[i] = val`)."
        },
        {
          title: "Filtrage sans `append` : pattern en 2 passes",
          body: "En mode Partiel strict, pour retourner un sous-tableau filtré : (1) compter le nombre exact `n` d'éléments valides, (2) créer `res = [None] * n`, (3) reparcourir avec un indice d'écriture `k = 0`."
        },
        {
          title: "Sortie anticipée (`return False` / `True`)",
          body: "Pour vérifier une propriété *pour tous* (ex. `bien_ponctuée`, `est_triée`), on renvoie `False` dès qu'on trouve un contre-exemple, et `return True` **en dehors** de la boucle."
        }
      ],
      snippets: [
        {
          title: "Filtrage en 2 passes avec pré-allocation (mode strict)",
          badge: "Strict OK",
          badgeClass: "badge-ok",
          code: `def filtrer_positifs(L):
    # Passe 1 : compter
    n = 0
    for i in range(len(L)):
        if L[i] > 0:
            n = n + 1
    # Passe 2 : pré-allouer et remplir
    res = [0] * n
    k = 0
    for i in range(len(L)):
        if L[i] > 0:
            res[k] = L[i]
            k = k + 1
    return res`
        },
        {
          title: "Parenthésage équilibré (TD 3 — Ex. 8)",
          badge: "Strict OK",
          badgeClass: "badge-ok",
          code: `def est_bien_parenthesee(s):
    n = 0  # parenthèses ouvertes non encore fermées
    for i in range(len(s)):
        if s[i] == "(":
            n = n + 1
        elif s[i] == ")":
            n = n - 1
            if n < 0:
                return False
    return n == 0`
        }
      ],
      pitfalls: [
        "`range(len(L))` s'arrête à `len(L) - 1`. Accéder à `L[i + 1]` dans une boucle `for i in range(len(L)):` provoque `IndexError` : utiliser `range(len(L) - 1)`.",
        "Écrire `if L[i] > 0: return True else: return False` dans une boucle teste uniquement `L[0]` !",
        "En mode strict (Partiel), `for x in L:`, `x in L`, `L.append(x)` et `L[a:b]` sont **interdits**."
      ]
    },
    {
      id: 4,
      num: "4",
      title: "Codages et représentations",
      shortTitle: "ASCII, UTF-8 & hexa",
      priority: "partiel",
      priorityLabel: "Partiel (Ch. 0–4)",
      summary:
        "Table ASCII (codes `0` à `127`), Unicode et encodage UTF-8 sur 1 à 4 octets, fonctions `ord(c)` et `chr(n)`, arithmétique des codes (chiffres, majuscules/minuscules, César) et base 16 hexadécimale (`#RRGGBB`).",
      sources: [
        "Chapitre 4/Cours/Chapitre 4.pdf",
        "Chapitre 4/Exercices/TD_4_Sujet.pdf & TD_4_Corrige.py",
        "Chapitre 4/Exercices/TP_4_Sujet.pdf & TP_4_Corrige.py"
      ],
      concepts: [
        {
          title: "`ord(c)` et `chr(n)`",
          body: "`ord(c)` renvoie le code entier Unicode d'un caractère de longueur 1 ; `chr(n)` fait l'opération inverse. Repères clés : `ord('0') = 48` à `ord('9') = 57`, `ord('A') = 65`, `ord('a') = 97` (écart constant `32`)."
        },
        {
          title: "Encodage UTF-8 (1 à 4 octets)",
          body: "Seuils tombés au Partiel 2026-11 : `< 0x80` (`128`) → **1 octet** (ASCII) ; `< 0x800` (`2048`) → **2 octets** (accents français) ; `< 0x10000` (`65536`) → **3 octets** (écritures asiatiques) ; au-delà → **4 octets** (émojis)."
        },
        {
          title: "Base 16 (hexadécimal) & couleurs RGB",
          body: "Chiffres `0..9, A..F` (10 à 15). Pour un octet `v` entre `0` et `255` : `d[v // 16] + d[v % 16]` avec `d = '0123456789ABCDEF'` donne sa représentation sur 2 chiffres hexa."
        },
        {
          title: "Convertir un chiffre caractère ↔ entier sans `int()`",
          body: "`ord(c) - ord('0')` convertit `'3'` en `3`. Inversement, `chr(ord('0') + n)` convertit `7` en `'7'`. Test de chiffre sans `.isdigit()` : `ord('0') <= ord(c) and ord(c) <= ord('9')`."
        }
      ],
      snippets: [
        {
          title: "ASCII, majuscules et conversion chiffre (TD 4 + 2025-01)",
          badge: "Strict OK",
          badgeClass: "badge-ok",
          code: `def entier(c):
    return ord(c) - ord("0")

def chiffre(n):
    return chr(ord("0") + n)

def est_chiffre(c):
    return ord("0") <= ord(c) and ord(c) <= ord("9")

def hurler(chaine):
    res = ""
    for i in range(len(chaine)):
        d = ord(chaine[i])
        if ord("a") <= d and d <= ord("z"):
            d = d - ord("a") + ord("A")
        res = res + chr(d)
    return res`
        },
        {
          title: "Taille d'un caractère en octets UTF-8 (Partiel 2026-11)",
          badge: "Strict OK",
          badgeClass: "badge-ok",
          code: `def taille_utf8(c):
    n1 = 8 * 16            # 0x80 = 128
    n2 = 8 * 16**2         # 0x800 = 2048
    n3 = 16**4             # 0x10000 = 65536
    code = ord(c)
    if code < n1:
        return 1
    elif code < n2:
        return 2
    elif code < n3:
        return 3
    return 4`
        }
      ],
      pitfalls: [
        "`ord('a')` est **plus grand** que `ord('A')` (`97 > 65`), pas l'inverse !",
        "Ne pas confondre `int('3')` et `ord('3')` : `ord('3')` vaut **`51`**, pas `3` !",
        "Les accents français (`é`, `à`, `ç`) ne sont **pas** dans la table ASCII (`ord(c) > 127`)."
      ]
    },
    {
      id: 5,
      num: "5",
      title: "Graphismes Tkinter, objets et variables globales",
      shortTitle: "Tkinter & objets",
      priority: "terminal",
      priorityLabel: "Priorité Terminal",
      summary:
        "Création de fenêtres et zones de dessin avec `tkinter` (`Canvas`), différence entre repère informatique et repère mathématique, définition de classes simples (`Point`, `Cercle`), méthodes avec `self`, et portée des variables globales (`global`).",
      sources: [
        "Chapitre 5/Cours/CM_5_Sans_Animations.pdf",
        "Chapitre 5/Exercices/TD_5_Sujet.pdf & TD_5_Corrige.py",
        "Chapitre 5/Exercices/TP_5_Sujet.pdf & TP_5_Corrige.py"
      ],
      concepts: [
        {
          title: "Repère informatique (Tk) vs repère mathématique",
          body: "En Tkinter, l'origine `(0, 0)` est **en haut à gauche** : `x` croît vers la **droite**, mais `y` croît vers le **BAS** ! Pour centrer un repère mathématique `(x, y)` dans un canevas `(Largeur, Hauteur)` : `x_tk = x + Largeur / 2`, `y_tk = -y + Hauteur / 2`."
        },
        {
          title: "Primitives `Canvas` essentielles",
          body: "`Dessin.create_line(x0, y0, x1, y1)` · `Dessin.create_rectangle(x0, y0, x1, y1, fill='black')` · `Dessin.create_oval(x-r, y-r, x+r, y+r, fill=couleur)` pour tracer un disque de centre `(x, y)` et rayon `r`."
        },
        {
          title: "Classes et objets (programmation objet de base)",
          body: "Définir `class Point:` avec un constructeur `def __init__(self, x, y):` qui initialise les attributs `self.x = x` et `self.y = y`. Les méthodes reçoivent toujours `self` en premier paramètre."
        },
        {
          title: "Variables globales",
          body: "On peut **lire** une variable globale (ex. `Hauteur`, `Largeur`, `VILLES`) dans une fonction sans mot-clé. Pour la **réaffecter** (`x = ...`), il faut déclarer `global x` en début de fonction."
        }
      ],
      snippets: [
        {
          title: "Classe `Point`, rotation et conversion vers Tkinter",
          badge: "Terminal OK",
          badgeClass: "badge-accent",
          code: `from math import cos, sin

class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

def rotation(p, alpha):
    nx = p.x * cos(alpha) - p.y * sin(alpha)
    ny = p.x * sin(alpha) + p.y * cos(alpha)
    return Point(nx, ny)

def vers_tk(p, largeur, hauteur):
    # Origine mathématique (0, 0) au centre du Canvas, axe y inversé
    return (p.x + largeur / 2, -p.y + hauteur / 2)`
        },
        {
          title: "Initialisation Tkinter et disque centré (TD 5 / TP 5)",
          badge: "Terminal OK",
          badgeClass: "badge-accent",
          code: `import tkinter as tk

Largeur, Hauteur = 500, 500
root = tk.Tk()
root.title("SPUF100")
Dessin = tk.Canvas(root, width=Largeur, height=Hauteur, bg="white")
Dessin.pack()

def disque(x, y, r, couleur):
    Dessin.create_oval(x - r, y - r, x + r, y + r, fill=couleur)`
        }
      ],
      pitfalls: [
        "Dans `create_oval`, on ne passe **pas** `(centre, rayon)` mais les deux coins opposés `(x - r, y - r, x + r, y + r)` !",
        "Oublier d'inverser `y` (`-y + Hauteur/2`) retourne verticalement tout le dessin.",
        "Oublier `self.` dans une méthode (`x = 5` au lieu de `self.x = 5`) crée une variable locale perdue à la fin de la méthode.",
        "Confondre `height` et `width` dans `tk.Canvas(root, height=Hauteur, width=Largeur)` inverse les dimensions."
      ]
    },
    {
      id: 6,
      num: "6",
      title: "Listes, gestion mémoire et exceptions",
      shortTitle: "Mémoire & exceptions",
      priority: "terminal",
      priorityLabel: "Priorité Terminal",
      summary:
        "Modèle mémoire des listes (références et aliasing), différence entre modification **en place** (procédure renvoyant `None`) et création d'une **nouvelle liste**, méthodes `append`/`pop`/`insert`, et gestion d'erreurs avec `raise` et `try / except`.",
      sources: [
        "Chapitre 6/Cours/Chapitre 6.pdf",
        "Chapitre 6/Exercices/TD_6_Sujet.pdf & TD_6_Corrige.py",
        "Chapitre 6/Exercices/TP_6_Sujet.pdf & TP_6_Corrige.py"
      ],
      concepts: [
        {
          title: "Aliasing (deux noms, une seule liste en mémoire)",
          body: "Après `b = a`, `a` et `b` pointent vers **la même liste**. Modifier `b[0] = 99` modifie aussi `a[0]` ! Pour obtenir une vraie copie indépendante, crée une nouvelle liste et recopie chaque élément."
        },
        {
          title: "Procédure en place vs fonction pure",
          body: "Une procédure modifie directement `L` passée en paramètre et ne renvoie rien (`None`). Ex. `echange(tab, i, j)` ou `ajout_si_nouveau(c, L)`. Une fonction pure ne modifie pas `L` et renvoie une nouvelle liste avec `return`."
        },
        {
          title: "Lever et attraper une exception (`raise` / `try / except`)",
          body: "`raise ValueError(\"Pas de valeur paire\")` signale une erreur proprement. Dans l'appelant, un bloc `try: ... except: ...` intercepte l'exception sans faire planter le programme."
        },
        {
          title: "Parcours en un seul passage",
          body: "Souvent exigé au barème (« Pour avoir tous les points, un seul passage dans la liste ») : mettre à jour plusieurs variables d'état (ex. `max_val`, `gagnant`, `egalite`) pendant la même boucle."
        }
      ],
      snippets: [
        {
          title: "Copie indépendante & échange en place",
          badge: "Terminal OK",
          badgeClass: "badge-accent",
          code: `def copier_liste(L):
    res = [None] * len(L)
    for i in range(len(L)):
        res[i] = L[i]
    return res

def echange(tab, i, j):
    # Procédure : modifie directement tab, renvoie None
    tmp = tab[i]
    tab[i] = tab[j]
    tab[j] = tmp`
        },
        {
          title: "Exception ValueError & bloc try/except (TD 6 — Ex. 3)",
          badge: "Terminal OK",
          badgeClass: "badge-accent",
          code: `def max_pair(L):
    trouve = False
    maximum = None
    for x in L:
        if x % 2 == 0:
            if not trouve or x > maximum:
                maximum = x
                trouve = True
    if not trouve:
        raise ValueError("Pas de valeur paire")
    return maximum

def afficher_max_pair(L):
    try:
        print("Plus grand pair :", max_pair(L))
    except ValueError:
        print("Aucune valeur paire dans la liste.")`
        }
      ],
      pitfalls: [
        "`b = a` ne copie **pas** la liste `a` ! C'est un alias vers le même objet mémoire.",
        "Écrire `L = L.append(5)` détruit la liste car `.append()` modifie en place et renvoie **`None`**.",
        "Dans une recherche de maximum, ne jamais initialiser `maximum = 0` : si la liste ne contient que des nombres négatifs, le résultat serait faux (`0`). Initialise avec `L[0]` ou un booléen `trouve = False`."
      ]
    },
    {
      id: 7,
      num: "7",
      title: "Modules et types abstraits (Piles, Matrices, Arbres)",
      shortTitle: "Matrices & arbres",
      priority: "terminal",
      priorityLabel: "Priorité Terminal",
      summary:
        "Organisation en modules (`import`), abstraction de données (respecter strictement l'interface fournie par l'énoncé), **piles** (LIFO), **matrices** 2D (sans aliasing de lignes) et **arbres binaires abstraits** manipulés par récursion.",
      sources: [
        "Chapitre 7/Cours/CM_7_Modules_Types_Abstraits.pdf",
        "Chapitre 7/Exercices/TD_7_Sujet.pdf & TD_7_Corrige.py",
        "Chapitre 7/Exercices/TP_7_Sujet.pdf & TP_7_Corrige.py"
      ],
      concepts: [
        {
          title: "Arbres binaires abstraits (très fréquent en examen !)",
          body: "L'énoncé fournit une interface : `arbre(r, Ag, Ad)`, `est_feuille(A)`, `racine(A)`, `fg(A)` (fils gauche), `fd(A)` (fils droit). **Interdiction de regarder la représentation interne** (tuple/liste) : utilise uniquement ces fonctions."
        },
        {
          title: "Schéma récursif universel sur un arbre",
          body: "1) **Cas de base** : `if est_feuille(A): ...` (attention, ne jamais appeler `fg(A)`/`fd(A)` sur une feuille !). 2) **Cas récursif** : combiner `racine(A)`, l'appel sur `fg(A)` et l'appel sur `fd(A)`."
        },
        {
          title: "Matrices (tableaux 2D) sans aliasing",
          body: "Créer une matrice `n` lignes × `m` colonnes avec une boucle `for i in range(n): M[i] = [None] * m`. `dimensions(M)` renvoie `(len(M), len(M[0]))`. Attention : `M[i][j]` = ligne `i`, colonne `j`."
        },
        {
          title: "Piles (TD 7 — Ex. 3)",
          body: "Structure LIFO (dernier entré, premier sorti) avec `est_vide`, `est_pleine`, `push(pile, x)` et `pop(pile)`. Version circulaire : les indices tournent modulo `n` (`(i + 1) % n`)."
        }
      ],
      snippets: [
        {
          title: "Parcours récursif d'un arbre abstrait (2024-05 — Ex. 4)",
          badge: "Terminal OK",
          badgeClass: "badge-accent",
          code: `def contient(v, A):
    if est_feuille(A):
        return A == v
    return contient(v, fg(A)) or contient(v, fd(A))

def remplacer_feuilles(env, A):
    if est_feuille(A):
        # Si la feuille est une variable présente dans env, on la remplace
        for i in range(len(env)):
            (nom, val) = env[i]
            if nom == A:
                return val
        return A
    return arbre(racine(A), remplacer_feuilles(env, fg(A)), remplacer_feuilles(env, fd(A)))`
        },
        {
          title: "Nouvelle matrice sans aliasing & dimensions",
          badge: "Strict OK",
          badgeClass: "badge-ok",
          code: `def nouvelle_matrice(n, m, val=0):
    M = [None] * n
    for i in range(n):
        M[i] = [val] * m
    return M

def dimensions(M):
    if len(M) == 0:
        return (0, 0)
    return (len(M), len(M[0]))`
        }
      ],
      pitfalls: [
        "Créer une matrice avec `M = [[0] * m] * n` est le piège numéro 1 : modifier `M[0][0]` modifie toute la colonne 0 !",
        "Appeler `fg(A)` ou `fd(A)` avant de tester `if est_feuille(A):` provoque une erreur sur les feuilles.",
        "Sur les arbres, ne jamais écrire `A[0]` ou `A[1]` si l'énoncé impose d'utiliser `racine(A)`, `fg(A)`, `fd(A)`."
      ]
    },
    {
      id: 8,
      num: "8",
      title: "Ensembles, dictionnaires et fichiers texte",
      shortTitle: "Dict, set & fichiers",
      priority: "terminal",
      priorityLabel: "Priorité Terminal",
      summary:
        "Le chapitre le plus rentable pour l'examen terminal ! Ensembles sans doublons (`set`), dictionnaires (clés uniques, comptage, inversion simple ou avec listes, mémoïsation), lecture et écriture de fichiers texte UTF-8 (`open`, `write`, `close`).",
      sources: [
        "Chapitre 8/Cours/CM_8_Ensembles_Dictionnaires_Fichiers.pdf",
        "Chapitre 8/Exercices/TD_8_Sujet.pdf & TD_8_Corrige.py",
        "Chapitre 8/Exercices/TP_8_Sujet.pdf & TP_8_Corrige.py"
      ],
      concepts: [
        {
          title: "Ensembles (`set`)",
          body: "Créer un ensemble vide avec **`set()`** (surtout pas `{}`, qui crée un dictionnaire vide !). Ajouter : `E.add(x)`. Pas d'ordre, pas de doublons, test `x in E` très rapide."
        },
        {
          title: "Dictionnaires (`dict`)",
          body: "Associe chaque **clé unique** à une valeur : `d = {}` ou `dict()`, lecture `d[k]`, écriture/ajout `d[k] = v`, suppression `d.pop(k)`, test de clé `if k in d:`, parcours des clés `for k in d:`."
        },
        {
          title: "Inversion de dictionnaire (piège des collisions)",
          body: "Si plusieurs clés ont la même valeur (ex. deux contacts avec le même numéro), `inv[v] = k` écrase l'ancienne clé ! Il faut alors stocker des **listes** : `inv[v] = [k]` si absente, sinon `inv[v].append(k)`."
        },
        {
          title: "Fichiers texte UTF-8",
          body: "Lecture : `f = open(nom, 'r', encoding='utf-8')`, puis `for ligne in f:`. Chaque ligne se termine généralement par `\"\\n\"` qu'il faut retirer proprement (sans slice si interdit). Écriture : mode `'w'`, `f.write(texte + \"\\n\")`, puis `f.close()`."
        }
      ],
      snippets: [
        {
          title: "Comptage & inversion de dictionnaire sans perte (TD 8)",
          badge: "Terminal OK",
          badgeClass: "badge-accent",
          code: `def incrementer(dico, cle):
    if cle in dico:
        dico[cle] = dico[cle] + 1
    else:
        dico[cle] = 1

def inverser_avec_listes(dico):
    res = {}
    for cle in dico:
        val = dico[cle]
        if val in res:
            res[val].append(cle)
        else:
            res[val] = [cle]
    return res`
        },
        {
          title: "Lecture / écriture de fichier texte sans slice ni split",
          badge: "Terminal OK",
          badgeClass: "badge-accent",
          code: `def retirer_fin_ligne(ligne):
    n = len(ligne)
    if n > 0 and ligne[n - 1] == "\\n":
        res = ""
        for i in range(n - 1):
            res = res + ligne[i]
        return res
    return ligne

def sauvegarder_dico(dico, chemin):
    f = open(chemin, "w", encoding="utf-8")
    for cle in dico:
        f.write(str(cle) + "," + str(dico[cle]) + "\\n")
    f.close()`
        }
      ],
      pitfalls: [
        "`{}` crée un **dictionnaire** vide, jamais un ensemble vide (pour un ensemble vide : `set()`).",
        "`d[k]` lève `KeyError` si `k` n'est pas dans `d` : toujours tester `if k in d:` avant de lire/incrémenter.",
        "Oublier `f.close()` après `open(..., 'w')` peut laisser le fichier vide ou incomplet. (Ou utiliser `with open(...) as f:`.)",
        "Oublier le `\"\\n\"` en écriture colle toutes les lignes bout à bout ; oublier de l'enlever en lecture fausse les comparaisons de chaînes."
      ]
    },
    {
      id: 9,
      num: "9",
      title: "Animations en Tkinter",
      shortTitle: "Animations Tk",
      priority: "terminal",
      priorityLabel: "Priorité Terminal",
      summary:
        "Architecture officielle des programmes interactifs et animés d'O. Baldellon : classe `État` regroupant les variables globales, redessin complet avec `Dessin.delete('all')`, boucle temporelle non bloquante `Dessin.after(ms, tictac)` et liaison d'événements `root.bind`.",
      sources: [
        "Chapitre 9/Cours/CM_9_Animations_Tk.pdf",
        "Chapitre 9/Exercices/TP_9_Sujet.pdf & TP_9_Corrige.py"
      ],
      concepts: [
        {
          title: "Classe `État` + méthode `affichage(self)`",
          body: "Toute la donnée de l'animation (position `x, y`, vitesse `dx, dy`, `pause`, score) est rangée dans un objet global `etat = Etat()`. `affichage(self)` commence par **`Dessin.delete('all')`** puis redessine la scène entière."
        },
        {
          title: "Boucle temporelle `tictac()` + `Dessin.after`",
          body: "Ne **jamais** utiliser `while True:` ou `time.sleep()` avec Tkinter (ça gèle la fenêtre !). On écrit une fonction `tictac()` qui met à jour `etat`, appelle `etat.affichage()`, puis se replanifie avec **`Dessin.after(10, tictac)`**. Et on l'appelle **une fois** avant `root.mainloop()`."
        },
        {
          title: "Gestion des rebonds",
          body: "Pour un disque de rayon `r` dans un canevas `(Largeur, Hauteur)` : si `etat.x + r >= Largeur or etat.x - r <= 0`, inverser `etat.dx = -etat.dx`. Idem pour `y` et `Hauteur`."
        },
        {
          title: "Événements clavier/souris (`root.bind`) & widgets",
          body: "Tout callback passé à `root.bind('<space>', pause)` ou `'<Up>'`, `'<ButtonPress>'`, `'<Motion>'` **doit accepter un paramètre `event`** (`def pause(event):`). Les boutons (`Button(..., command=fn)`) n'en prennent pas."
        }
      ],
      snippets: [
        {
          title: "Squelette officiel animation rebondissante (TP 9 — Ex. 2)",
          badge: "Terminal OK",
          badgeClass: "badge-accent",
          code: `class Etat:
    def __init__(self):
        self.x = Largeur // 2
        self.y = Hauteur // 2
        self.dx = 2.5
        self.dy = 1.75
        self.rayon = 30
        self.pause = False
        self.affichage()

    def affichage(self):
        Dessin.delete("all")
        Dessin.create_oval(
            self.x - self.rayon, self.y - self.rayon,
            self.x + self.rayon, self.y + self.rayon,
            fill="orange"
        )

etat = Etat()

def tictac():
    if not etat.pause:
        if etat.x + etat.rayon >= Largeur or etat.x - etat.rayon <= 0:
            etat.dx = -etat.dx
        if etat.y + etat.rayon >= Hauteur or etat.y - etat.rayon <= 0:
            etat.dy = -etat.dy
        etat.x = etat.x + etat.dx
        etat.y = etat.y + etat.dy
    etat.affichage()
    Dessin.after(10, tictac)

def pause(event):
    etat.pause = not etat.pause

root.bind("<space>", pause)
tictac()
root.mainloop()`
        }
      ],
      pitfalls: [
        "Écrire `Dessin.after(10, tictac())` (avec des parenthèses !) appelle `tictac` immédiatement en récursion infinie au lieu de passer la **référence** de la fonction `tictac`.",
        "Oublier le paramètre `event` dans `def pause(event):` provoque une `TypeError` au premier appui clavier.",
        "Oublier `Dessin.delete('all')` laisse une traînée de tous les dessins précédents.",
        "Oublier d'appeler `tictac()` une première fois avant `root.mainloop()` fait que l'animation ne démarre jamais."
      ]
    }
  ];
})();

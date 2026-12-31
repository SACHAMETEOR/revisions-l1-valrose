/* ==========================================================================
   SPUF100 — Cours détaillé fidèle aux CM d'Olivier Baldellon (Chapitres 0 à 4)
   Explications complètes, schémas SVG adaptatifs (sombre/clair) et traces
   ========================================================================== */
(function () {
  "use strict";
  const S = (window.SPUF100 = window.SPUF100 || {});
  S.CHAPTER_DEEP = S.CHAPTER_DEEP || {};

  S.CHAPTER_DEEP[0] = {
    intro:
      "Ce premier chapitre pose les **fondations de l'algorithmique impérative** : comprendre comment un ordinateur représente les entiers en base 2, comment Python calcule des expressions (nombres, chaînes, booléens) et comment raisonner rigoureusement avec la logique de Boole avant même d'écrire des programmes complexes.",
    sections: [
      {
        title: "1. Algorithmique, Python 3 et objectif réel du cours",
        paragraphs: [
          "L'**algorithmique** consiste à concevoir une méthode de résolution sur papier, indépendamment de la machine. La **programmation** traduit cette méthode dans un langage artificiel (**code source**) compréhensible par l'ordinateur. Python 3 est un langage de haut niveau, libre et multi-paradigmes (impératif, fonctionnel, objet), distinct de Python 2.",
          "En séance interactive (**console / shell / REPL**), Python évalue immédiatement chaque expression tapée. Retiens le principe fondamental répété dès le CM 0 : **« en informatique, toute valeur a un type »** (`int`, `float`, `str`, `bool`, etc.). Le symbole `#` introduit un commentaire ignoré par l'interpréteur."
        ],
        callout: {
          type: "info",
          title: "Pourquoi M. Baldellon interdit certains raccourcis ?",
          body: "L'objectif de SPUF100 est de maîtriser la **programmation impérative** (`variable`, `if`, `while`, `for`, `def`). Des raccourcis comme `max()`, `sort()`, `split()` ou `[f(x) for x in L]` cachent la logique qu'on te demande précisément de savoir construire sur papier."
        }
      },
      {
        title: "2. Numération binaire & conversions (base 10 ↔ base 2)",
        paragraphs: [
          "Un ordinateur manipule uniquement des signaux à deux états : `0` et `1` (**bits**). En base 2, chaque position `k` en partant de la droite porte le poids `2^k` (`1, 2, 4, 8, 16, 32, 64, 128...`). Par exemple, `1010_2 = 1×8 + 0×4 + 1×2 + 0×1 = 10_10`.",
          "Pour passer du **décimal au binaire**, on effectue des **divisions euclidiennes successives par 2** jusqu'à obtenir un **quotient nul**, puis on lit les restes **de bas en haut** (le tout premier reste est le bit de droite, de poids faible). Pour passer du **binaire au décimal**, on peut utiliser la somme des puissances de 2 ou la **méthode itérative de Horner** : on part de `0`, puis pour chaque bit lu de gauche à droite on calcule `val = 2 * val + bit`."
        ],
        bullets: [
          "Un nombre pair se termine toujours par **`0`** en binaire (`n % 2 == 0`).",
          "Un octet regroupe **8 bits** : il représente `256` valeurs distinctes (`0..255` en non signé, `-128..+127` en signé complément à 2).",
          "Pour coder `-n` (`n > 0`) sur 8 bits signés : écrire `n` sur **8 bits complets** (avec les zéros à gauche), inverser tous les bits (`0↔1`), puis ajouter `1`."
        ]
      },
      {
        title: "3. Nombres, opérateurs, priorités et chaînes de caractères",
        paragraphs: [
          "Sur les **entiers (`int`)**, Python fournit `+`, `-`, `*`, le quotient entier `//`, le reste `%` (**modulo**), et la puissance `**`. À retenir par cœur : **`a` est multiple de `b` ⇔ `a % b == 0`**. Contrairement à d'autres langages, la taille des entiers Python n'est limitée que par la mémoire disponible (précieux en cryptologie).",
          "Les **flottants (`float`)** s'écrivent avec un point (`.`) ou en notation scientifique (`5e-05`). La division décimale `/` renvoie **toujours** un flottant (`12 / 2` vaut `6.0`), et toute opération mêlant `int` et `float` produit un `float`. L'ordre de priorité va de **`+ -`** (plus faible) à **`* // % /`** puis **`**`** (plus fort) ; à priorité égale, on évalue **de gauche à droite** (`1 - 2 + 5 == (1 - 2) + 5`)."
        ],
        bullets: [
          "En Python, un caractère est simplement une **chaîne (`str`) de longueur 1** ; `'...'` et `\"...\"` sont équivalents.",
          "La **concaténation (`+`)** est associative mais **non commutative** : `\"olivier\" != \"voilier\"`. On peut répéter une chaîne avec un entier (`\"!\" * 5`).",
          "Diviser par zéro (`5 // 0`) provoque `ZeroDivisionError` ; mélanger des types incompatibles (`2 * 'Deux' + 1`) provoque `TypeError`."
        ]
      },
      {
        title: "4. Logique booléenne, évaluation paresseuse et lois de De Morgan",
        paragraphs: [
          "Une comparaison (`==`, `!=`, `<`, `<=`, `>`, `>=`) renvoie un booléen (`True` ou `False`). Attention : **`==`** teste l'égalité, tandis que **`=`** affecte une variable. Les opérateurs logiques sont `not`, `and` et `or`. En informatique, le **`or` est inclusif** (`True or True` vaut `True`, contrairement au « ou » exclusif du français).",
          "Python pratique l'**évaluation paresseuse** (court-circuit) : dans `A or B`, si `A` vaut `True`, Python ne calcule même pas `B` ! Ainsi `(1 > 0) or (3 % 0 == 0)` vaut `True` sans erreur. De même dans `A and B`, si `A` vaut `False`, `B` n'est pas évalué."
        ],
        callout: {
          type: "ok",
          title: "Lois de De Morgan (à connaître les yeux fermés)",
          body: "`not (A and B)` ≡ `(not A) or (not B)` · `not (A or B)` ≡ `(not A) and (not B)`. Elles permettent de réécrire toute négation **sans `not`** en inversant chaque comparaison (`< ↔ >=`, `> ↔ <=`, `== ↔ !=`) et en échangeant `and ↔ or`."
        }
      }
    ],
    diagram: {
      title: "Codage signé 8 bits en complément à 2 : exemple de -42",
      caption: "On complète d'abord 42 à 8 bits avec des zéros à gauche, puis on inverse chaque bit et on ajoute 1. Le bit de gauche vaut 1 : le nombre est bien négatif.",
      svg: `<svg viewBox="0 0 640 215" role="img" aria-label="Schéma complément à 2 sur 8 bits pour -42">
  <rect x="8" y="8" width="624" height="199" rx="10" fill="var(--surface-2)" stroke="var(--border-strong)" stroke-width="1"/>
  <text x="26" y="34" font-size="13" font-weight="700" fill="var(--text)">1. +42 complété sur 8 bits (32 + 8 + 2)</text>
  <text x="26" y="102" font-size="13" font-weight="700" fill="var(--text)">2. Inversion de tous les bits (0 ↔ 1)</text>
  <text x="26" y="170" font-size="13" font-weight="700" fill="var(--ok-text)">3. Ajouter +1 → -42 en complément à 2</text>

  <g font-family="monospace" font-size="15" font-weight="700" text-anchor="middle">
    <!-- Row 1: 00101010 -->
    <rect x="360" y="16" width="28" height="28" rx="4" fill="var(--surface)" stroke="var(--border-strong)"/><text x="374" y="35" fill="var(--text-muted)">0</text>
    <rect x="392" y="16" width="28" height="28" rx="4" fill="var(--surface)" stroke="var(--border-strong)"/><text x="406" y="35" fill="var(--text-muted)">0</text>
    <rect x="424" y="16" width="28" height="28" rx="4" fill="var(--accent-bg)" stroke="var(--accent)"/><text x="438" y="35" fill="var(--accent)">1</text>
    <rect x="456" y="16" width="28" height="28" rx="4" fill="var(--surface)" stroke="var(--border-strong)"/><text x="470" y="35" fill="var(--text-muted)">0</text>
    <rect x="488" y="16" width="28" height="28" rx="4" fill="var(--accent-bg)" stroke="var(--accent)"/><text x="502" y="35" fill="var(--accent)">1</text>
    <rect x="520" y="16" width="28" height="28" rx="4" fill="var(--surface)" stroke="var(--border-strong)"/><text x="534" y="35" fill="var(--text-muted)">0</text>
    <rect x="552" y="16" width="28" height="28" rx="4" fill="var(--accent-bg)" stroke="var(--accent)"/><text x="566" y="35" fill="var(--accent)">1</text>
    <rect x="584" y="16" width="28" height="28" rx="4" fill="var(--surface)" stroke="var(--border-strong)"/><text x="598" y="35" fill="var(--text-muted)">0</text>

    <text x="486" y="64" font-size="11" font-family="sans-serif" fill="var(--text-muted)">Poids : -128 · 64 · 32 · 16 · 8 · 4 · 2 · 1</text>

    <!-- Row 2: 11010101 -->
    <rect x="360" y="84" width="28" height="28" rx="4" fill="var(--warn-bg)" stroke="var(--warn)"/><text x="374" y="103" fill="var(--warn-text)">1</text>
    <rect x="392" y="84" width="28" height="28" rx="4" fill="var(--surface)" stroke="var(--border-strong)"/><text x="406" y="103" fill="var(--text)">1</text>
    <rect x="424" y="84" width="28" height="28" rx="4" fill="var(--surface)" stroke="var(--border-strong)"/><text x="438" y="103" fill="var(--text)">0</text>
    <rect x="456" y="84" width="28" height="28" rx="4" fill="var(--surface)" stroke="var(--border-strong)"/><text x="470" y="103" fill="var(--text)">1</text>
    <rect x="488" y="84" width="28" height="28" rx="4" fill="var(--surface)" stroke="var(--border-strong)"/><text x="502" y="103" fill="var(--text)">0</text>
    <rect x="520" y="84" width="28" height="28" rx="4" fill="var(--surface)" stroke="var(--border-strong)"/><text x="534" y="103" fill="var(--text)">1</text>
    <rect x="552" y="84" width="28" height="28" rx="4" fill="var(--surface)" stroke="var(--border-strong)"/><text x="566" y="103" fill="var(--text)">0</text>
    <rect x="584" y="84" width="28" height="28" rx="4" fill="var(--surface)" stroke="var(--border-strong)"/><text x="598" y="103" fill="var(--text)">1</text>

    <text x="598" y="133" font-size="12" fill="var(--ok-text)">+ 1</text>
    <line x1="360" y1="142" x2="612" y2="142" stroke="var(--border-strong)" stroke-width="1.5"/>

    <!-- Row 3: 11010110 -->
    <rect x="360" y="152" width="28" height="28" rx="4" fill="var(--err-bg)" stroke="var(--err)"/><text x="374" y="171" fill="var(--err-text)">1</text>
    <rect x="392" y="152" width="28" height="28" rx="4" fill="var(--ok-bg)" stroke="var(--ok)"/><text x="406" y="171" fill="var(--ok-text)">1</text>
    <rect x="424" y="152" width="28" height="28" rx="4" fill="var(--surface)" stroke="var(--border-strong)"/><text x="438" y="171" fill="var(--text)">0</text>
    <rect x="456" y="152" width="28" height="28" rx="4" fill="var(--ok-bg)" stroke="var(--ok)"/><text x="470" y="171" fill="var(--ok-text)">1</text>
    <rect x="488" y="152" width="28" height="28" rx="4" fill="var(--surface)" stroke="var(--border-strong)"/><text x="502" y="171" fill="var(--text)">0</text>
    <rect x="520" y="152" width="28" height="28" rx="4" fill="var(--ok-bg)" stroke="var(--ok)"/><text x="534" y="171" fill="var(--ok-text)">1</text>
    <rect x="552" y="152" width="28" height="28" rx="4" fill="var(--ok-bg)" stroke="var(--ok)"/><text x="566" y="171" fill="var(--ok-text)">1</text>
    <rect x="584" y="152" width="28" height="28" rx="4" fill="var(--surface)" stroke="var(--border-strong)"/><text x="598" y="171" fill="var(--text)">0</text>
    <text x="374" y="196" font-size="10" font-family="sans-serif" fill="var(--err-text)">signe -</text>
  </g>
</svg>`
    },
    trace: {
      title: "Trace pas à pas : méthode de Horner sur \"10110\"",
      code: `def val_binaire(s):
    res = 0
    for i in range(len(s)):
        res = 2 * res
        if s[i] == "1":
            res = res + 1
    return res`,
      headers: ["Tour `i`", "Bit `s[i]`", "`2 * res`", "Nouveau `res`", "Préfixe binaire lu"],
      rows: [
        ["init", "—", "—", "`0`", "`\"\"`"],
        ["`0`", "`'1'`", "`0`", "`1`", "`1_2 = 1`"],
        ["`1`", "`'0'`", "`2`", "`2`", "`10_2 = 2`"],
        ["`2`", "`'1'`", "`4`", "`5`", "`101_2 = 5`"],
        ["`3`", "`'1'`", "`10`", "`11`", "`1011_2 = 11`"],
        ["`4`", "`'0'`", "`22`", "`22`", "`10110_2 = 22`"]
      ],
      takeaway: "À chaque nouveau bit lu à droite, le nombre déjà lu est décalé d'un rang vers la gauche (× 2) avant d'ajouter le nouveau bit. Aucun calcul de puissance `2**k` n'est nécessaire."
    }
  };

  S.CHAPTER_DEEP[1] = {
    intro:
      "Ici on passe de la calculatrice interactive à de vrais programmes : créer des **variables**, distinguer **instructions** et **expressions**, écrire des **conditions**, structurer son code en **fonctions pures** avec `return`, et prouver qu'elles fonctionnent grâce à `assert`.",
    sections: [
      {
        title: "1. Variables, instructions vs expressions & typage dynamique",
        paragraphs: [
          "Une **variable** est un nom (identifiant) désignant une case mémoire contenant une valeur. L'instruction `=` est l'**affectation** : Python évalue **d'abord** l'expression à droite, **puis** range le résultat dans la variable à gauche. Ainsi `a = a + 1` est parfaitement logique en informatique (contrairement aux maths !). Une **expression** se *calcule* et produit une valeur (`a * b`) ; une **instruction** s'*exécute* pour modifier l'état (`c = a + b`).",
          "Python utilise un **typage dynamique** : ce sont les *valeurs* qui ont un type, pas les variables (inspectable via `type(x)`). Bonne pratique : garder le même type pour une variable tout au long de sa vie. Utiliser une variable non initialisée lève `NameError`. Enfin, pour **échanger** deux variables `a` et `b`, il faut une variable temporaire : `temp = a; a = b; b = temp`."
        ]
      },
      {
        title: "2. Scripts, entrées/sorties (`print`, `input`) et Thonny",
        paragraphs: [
          "`print(...)` affiche du texte à l'écran mais ne renvoie rien (`None`, de type `NoneType`). `input(message)` demande une saisie au clavier et renvoie **toujours une chaîne `str`** : pour un nombre, il faut convertir explicitement (`int(input(...))`).",
          "Raccourcis indispensables sous **Thonny** (utilisé en TP à Valrose) : `Ctrl+S` (enregistrer), `F5` (exécuter le script), `Ctrl+C` (interrompre une boucle infinie), `Ctrl+F2` (vider la mémoire), `Ctrl+F5` / `F7` / `F8` (exécuter pas à pas en espionnant les variables)."
        ]
      },
      {
        title: "3. Structures conditionnelles (`if / elif / else`) et indentation",
        paragraphs: [
          "Un bloc conditionnel exécute **au plus une branche** : la première dont la condition est vraie. `elif` est la contraction de `else` + `if` ; `else` ne prend **jamais** de condition. En Python, c'est l'**indentation** (décalage vers la droite) qui définit l'intérieur des blocs (`IndentationError` en cas d'incohérence).",
          "Si une fonction doit renvoyer un booléen, évite le verbeux `if cond: return True else: return False` : écris directement **`return cond`** (ex. `return gcd(p, q) == 1`)."
        ]
      },
      {
        title: "4. Fonctions pures (`return` vs `print`), portée locale et `assert`",
        paragraphs: [
          "Dans une fonction, les paramètres et variables créées sont **locaux** : ils disparaissent dès la fin de l'appel. Le mot-clé **`return`** arrête immédiatement la fonction et transmet une valeur réutilisable par l'appelant. Sans `return`, une fonction renvoie implicitement **`None`**.",
          "La règle d'or d'O. Baldellon : **« 99 % de fonctions pures, 1 % d'interactions »** (*sauf demande explicite, pas de `print` ni `input` dans une fonction !*). Pour tester automatiquement une fonction pure, on écrit des **`assert`** couvrant les cas normaux et les **valeurs limites** (ex. `assert plus_deux(18.5) == 20`). On peut aussi importer des outils comme `from math import sqrt` ou `from random import randint`."
        ],
        callout: {
          type: "warn",
          title: "Attention à l'erreur `int` + `NoneType`",
          body: "Si `g(n)` fait `print(2 * n + 1)` au lieu de `return 2 * n + 1`, alors `1 + g(3)` affiche `7` puis plante avec **`TypeError: unsupported operand type(s) for +: 'int' and 'NoneType'`**."
        }
      }
    ],
    diagram: {
      title: "Différence fondamentale entre `return` et `print()`",
      caption: "Une fonction pure renvoie une valeur que le programme peut réutiliser (calcul, condition, assert). `print()` n'envoie du texte qu'à l'écran et renvoie `None`.",
      svg: `<svg viewBox="0 0 640 190" role="img" aria-label="Comparaison return versus print">
  <rect x="8" y="8" width="624" height="174" rx="10" fill="var(--surface-2)" stroke="var(--border-strong)"/>
  <!-- Left: return -->
  <rect x="26" y="26" width="282" height="138" rx="8" fill="var(--ok-bg)" stroke="var(--ok)" stroke-width="1.2"/>
  <text x="167" y="49" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ok-text)">Fonction pure avec return</text>
  <rect x="44" y="64" width="106" height="44" rx="6" fill="var(--surface)" stroke="var(--border-strong)"/>
  <text x="97" y="84" text-anchor="middle" font-family="monospace" font-size="12" fill="var(--text)">f(3)</text>
  <text x="97" y="100" text-anchor="middle" font-family="monospace" font-size="11" fill="var(--ok-text)">return 7</text>
  <line x1="150" y1="86" x2="184" y2="86" stroke="var(--ok-text)" stroke-width="2"/>
  <polygon points="184,81 194,86 184,91" fill="var(--ok-text)"/>
  <rect x="196" y="64" width="96" height="44" rx="6" fill="var(--surface)" stroke="var(--ok)"/>
  <text x="244" y="84" text-anchor="middle" font-family="monospace" font-size="12" fill="var(--text)">1 + f(3)</text>
  <text x="244" y="100" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700" fill="var(--ok-text)">= 8</text>
  <text x="167" y="140" text-anchor="middle" font-size="11.5" fill="var(--text-muted)">Testable avec assert f(3) == 7</text>

  <!-- Right: print -->
  <rect x="332" y="26" width="282" height="138" rx="8" fill="var(--err-bg)" stroke="var(--err)" stroke-width="1.2"/>
  <text x="473" y="49" text-anchor="middle" font-size="13" font-weight="700" fill="var(--err-text)">Piège classique : print() au lieu de return</text>
  <rect x="350" y="64" width="106" height="44" rx="6" fill="var(--surface)" stroke="var(--border-strong)"/>
  <text x="403" y="84" text-anchor="middle" font-family="monospace" font-size="12" fill="var(--text)">g(3)</text>
  <text x="403" y="100" text-anchor="middle" font-family="monospace" font-size="11" fill="var(--warn-text)">print(7) → None</text>
  <line x1="456" y1="86" x2="490" y2="86" stroke="var(--err-text)" stroke-width="2"/>
  <polygon points="490,81 500,86 490,91" fill="var(--err-text)"/>
  <rect x="502" y="64" width="96" height="44" rx="6" fill="var(--surface)" stroke="var(--err)"/>
  <text x="550" y="84" text-anchor="middle" font-family="monospace" font-size="12" fill="var(--text)">1 + None</text>
  <text x="550" y="100" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="var(--err-text)">TypeError !</text>
  <text x="473" y="140" text-anchor="middle" font-size="11.5" fill="var(--text-muted)">7 s'affiche mais rien n'est renvoyé</text>
</svg>`
    },
    trace: {
      title: "Trace mémoire du CM 1 : suivre valeurs et types (`int` vs `float`)",
      code: `a = 4
b = a // 2
c = b + 2
a = 2 * b + a
b = a / 2
test = (b >= c)`,
      headers: ["Ligne exécutée", "`a`", "`b`", "`c`", "`test`", "Remarque"],
      rows: [
        ["`a = 4`", "`4` (`int`)", "—", "—", "—", "Initialisation"],
        ["`b = a // 2`", "`4`", "`2` (`int`)", "—", "—", "Division entière"],
        ["`c = b + 2`", "`4`", "`2`", "`4` (`int`)", "—", "`b` reste inchangé"],
        ["`a = 2 * b + a`", "`8` (`int`)", "`2`", "`4`", "—", "Droite évaluée d'abord : `4 + 4`"],
        ["`b = a / 2`", "`8`", "`4.0` (`float`)", "`4`", "—", "`/` renvoie toujours un flottant"],
        ["`test = (b >= c)`", "`8`", "`4.0`", "`4`", "`True`", "`4.0 >= 4` est vrai"]
      ],
      takeaway: "Toujours réévaluer le côté droit en utilisant les valeurs **courantes** des variables, et suivre le type (`//` garde un `int`, `/` produit un `float`)."
    }
  };

  S.CHAPTER_DEEP[2] = {
    intro:
      "Ce chapitre introduit le cœur de l'algorithmique : **répéter** un calcul avec une boucle `while` ou avec la **récursivité**. Il explique aussi pourquoi les **flottants sont inexacts** (nombres dyadiques) et comment dérouler des algorithmes célèbres comme **Euclide**, **Newton** et **Fibonacci**.",
    sections: [
      {
        title: "1. Trois façons d'aborder un problème (ex. somme de 1 à n)",
        paragraphs: [
          "Face à une somme ou une suite, le CM 2 compare 3 approches : **(1) la formule mathématique directe** (`n * (n + 1) // 2`, instantanée quand elle existe), **(2) la récurrence / récursion** (traduire directement une définition par récurrence avec cas d'arrêt), et **(3) l'itération (`while`)** (faire évoluer des variables tour par tour).",
          "Un **algorithme** est la méthode abstraite étape par étape ; un **programme** est sa traduction concrète en Python. Rappel d'O. Baldellon : dans cette UE, **interdiction d'utiliser un outil Python non encore vu en cours** (au Ch. 2, pas encore de listes ni de `for` ni de f-strings) et **pas de comparaisons chaînées** (`0 < x < 1` interdit → `0 < x and x < 1`)."
        ]
      },
      {
        title: "2. Anatomie d'une boucle `while` & terminaison",
        paragraphs: [
          "Toute boucle `while` comporte 3 parties : **(1) initialisation** des variables avant la boucle, **(2) test** (condition de *continuation*), et **(3) corps de boucle** qui met à jour au moins une variable du test. L'ordre des instructions *dans* le corps change complètement le résultat !",
          "Pour prouver qu'un `while` **termine** (évite la boucle infinie, à interrompre sous Thonny avec `Ctrl+C`), identifie une grandeur entière positive qui décroît strictement à chaque tour (ex. `b` dans Euclide) ou qui progresse vers une borne dans **tous** les chemins (`if` et `else`)."
        ]
      },
      {
        title: "3. Récursivité, pile d'appels et efficacité (Fibonacci)",
        paragraphs: [
          "Une fonction récursive s'appelle elle-même sur un sous-problème **strictement plus petit**, jusqu'à atteindre un **cas de base** qui s'arrête immédiatement. Chaque appel empile ses propres variables locales en mémoire. Attention : si tu oublies le cas de base ou le `return` devant l'appel récursif, le programme échoue (`RecursionError` ou `None`).",
          "Le CM 2 illustre la limite du récursif naïf avec **Fibonacci** : `fib(n-1) + fib(n-2)` recalcule des milliers de fois les mêmes valeurs ! La version **itérative** avec l'invariant `a == F(n)` et `b == F(n - 1)` calcule `fib(100)` instantanément en un seul passage."
        ]
      },
      {
        title: "4. Flottants = nombres dyadiques & algorithmes classiques",
        paragraphs: [
          "Un nombre décimal a une écriture finie en base 10 ; un **nombre dyadique** a une écriture finie en base 2. Les flottants Python sont des nombres dyadiques ! Or `0.1` en base 10 est périodique infini en base 2 (`0.000110011..._2`). Résultat : **`0.1 + 0.1 + 0.1 == 0.3` vaut `False` !**",
          "Règle absolue : **ne jamais tester `a == b` sur des flottants**. Vérifie que l'écart est inférieur à une précision `h` : en examen sans `abs()`, écris **`-h < a - b and a - b < h`**. Cette règle sert directement dans la **méthode de Newton** (`b = (a + r / a) / 2`), la **dichotomie** et le test de primalité (il suffit de tester les diviseurs `d` tels que `d * d <= n`)."
        ],
        callout: {
          type: "info",
          title: "Algorithme d'Euclide (`PGCD(a, b)`)",
          body: "Basé sur `PGCD(a, b) = PGCD(b, a % b)`. Tant que `b != 0`, on fait `temp = a % b`, `a = b`, `b = temp`. Quand `b` atteint `0`, le PGCD est `a`. La terminaison est garantie car `a % b < b`."
        }
      }
    ],
    diagram: {
      title: "Pile d'appels récursifs pour `somme(3)` : descente puis remontée",
      caption: "Chaque appel attend le résultat de l'appel plus petit. Ce n'est qu'au cas de base (`n == 0`) que les `return` remontent la pile.",
      svg: `<svg viewBox="0 0 640 205" role="img" aria-label="Pile d'appels récursifs somme(3)">
  <rect x="8" y="8" width="624" height="189" rx="10" fill="var(--surface-2)" stroke="var(--border-strong)"/>
  <text x="155" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent)">Descente (appels empilés)</text>
  <text x="485" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ok-text)">Remontée (calcul des return)</text>

  <!-- Descent boxes -->
  <rect x="35" y="50" width="120" height="32" rx="6" fill="var(--surface)" stroke="var(--accent)"/>
  <text x="95" y="71" text-anchor="middle" font-family="monospace" font-size="12" fill="var(--text)">somme(3)</text>
  <line x1="155" y1="66" x2="188" y2="96" stroke="var(--accent)" stroke-width="1.5"/>

  <rect x="105" y="88" width="120" height="32" rx="6" fill="var(--surface)" stroke="var(--accent)"/>
  <text x="165" y="109" text-anchor="middle" font-family="monospace" font-size="12" fill="var(--text)">somme(2)</text>
  <line x1="225" y1="104" x2="255" y2="132" stroke="var(--accent)" stroke-width="1.5"/>

  <rect x="175" y="126" width="120" height="32" rx="6" fill="var(--surface)" stroke="var(--accent)"/>
  <text x="235" y="147" text-anchor="middle" font-family="monospace" font-size="12" fill="var(--text)">somme(1)</text>

  <!-- Base case -->
  <rect x="260" y="160" width="120" height="28" rx="6" fill="var(--warn-bg)" stroke="var(--warn)"/>
  <text x="320" y="179" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700" fill="var(--warn-text)">somme(0) → 0</text>

  <!-- Ascent boxes -->
  <line x1="380" y1="174" x2="410" y2="146" stroke="var(--ok-text)" stroke-width="1.5"/>
  <rect x="360" y="126" width="150" height="32" rx="6" fill="var(--ok-bg)" stroke="var(--ok)"/>
  <text x="435" y="147" text-anchor="middle" font-family="monospace" font-size="12" fill="var(--ok-text)">1 + 0 = 1</text>

  <line x1="485" y1="126" x2="485" y2="120" stroke="var(--ok-text)" stroke-width="1.5"/>
  <rect x="410" y="88" width="150" height="32" rx="6" fill="var(--ok-bg)" stroke="var(--ok)"/>
  <text x="485" y="109" text-anchor="middle" font-family="monospace" font-size="12" fill="var(--ok-text)">2 + 1 = 3</text>

  <rect x="460" y="50" width="150" height="32" rx="6" fill="var(--ok-bg)" stroke="var(--ok)" stroke-width="1.5"/>
  <text x="535" y="71" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700" fill="var(--ok-text)">3 + 3 = 6</text>
</svg>`
    },
    trace: {
      title: "Trace pas à pas : algorithme d'Euclide `pgcd(48, 18)`",
      code: `def pgcd(a, b):
    while b != 0:
        temp = a % b
        a = b
        b = temp
    return a`,
      headers: ["Étape", "`a`", "`b`", "`b != 0` ?", "`temp = a % b`"],
      rows: [
        ["entrée", "`48`", "`18`", "`True`", "`48 % 18 = 12`"],
        ["après tour 1", "`18`", "`12`", "`True`", "`18 % 12 = 6`"],
        ["après tour 2", "`12`", "`6`", "`True`", "`12 % 6 = 0`"],
        ["après tour 3", "`6`", "`0`", "`False` (stop)", "—"]
      ],
      takeaway: "La variable `temp` est obligatoire pour ne pas écraser `a` avant de calculer le reste. Quand `b` vaut `0`, la boucle s'arrête et renvoie `6`."
    }
  };

  S.CHAPTER_DEEP[3] = {
    intro:
      "Le Chapitre 3 associe les **boucles `for`** (`range`) aux **séquences** : chaînes (`str`), tuples (`tuple`) et tableaux/listes (`list`). C'est le chapitre des patrons algorithmiques fondamentaux que tu dois réécrire sur papier sans hésiter.",
    sections: [
      {
        title: "1. Boucle `for`, `range(début, fin, pas)` et sorties de boucle",
        paragraphs: [
          "`range(n)` génère `n` entiers de `0` à `n - 1` (la borne `fin` est **toujours exclue**). Avec 3 arguments `range(début, fin, pas)`, on peut choisir un pas positif ou négatif (`range(5, -1, -1)` → `5, 4, 3, 2, 1, 0`). Les **pas flottants sont interdits** (`range(0, 1, 0.1)` plante). Si la plage est vide (`range(0)`), la boucle ne fait aucun tour et ne plante pas.",
          "Différence clé `for` vs `while` : `for` garantit toujours la terminaison sur un nombre d'itérations connu d'avance, et à la fin de `for i in range(2):` `i` vaut `1` (alors qu'avec `while i < 2:` `i` vaut `2`). Pour sortir prématurément : **`return`** quitte toute la fonction ; **`break`** quitte uniquement la boucle courante."
        ]
      },
      {
        title: "2. Séquences (`str`, `tuple`, `list`), `print` et docstrings",
        paragraphs: [
          "Une **séquence** est une suite finie et indexée de données. Les trois types `str`, `tuple` et `list` partagent exactement trois opérations de base : **`len(seq)`** (longueur), **`seq[i]`** (accès de `0` à `len(seq) - 1`, sinon `IndexError`), et **`seq1 + seq2`** (concaténation). Le parcours canonique autorisé au Partiel est **`for i in range(len(seq)):`**.",
          "Les triples guillemets `\"\"\"...\"\"\"` juste sous `def` forment la **docstring** (consultable via `help(f)`). La fonction `print` accepte `sep=` (séparateur entre valeurs) et `end=` (remplace le retour à la ligne final)."
        ]
      },
      {
        title: "3. Mutabilité vs immutabilité, 1-uplets et déstructuration",
        paragraphs: [
          "Les chaînes (`str`) et les tuples (`tuple`) sont **non mutables** : écrire `s[0] = 'A'` ou `t[0] = 5` provoque `TypeError`. Pour les transformer, il faut **reconstruire une nouvelle séquence**. Seules les **listes (`list`)** sont mutables (`L[2] = 5`).",
          "Piège syntaxique du **1-uplet** : `(2)` vaut simplement l'entier `2` ! Il faut une virgule obligatoire : **`(2,)`**. La **déstructuration** `(x, y) = p` ou `[a, b] = L` permet d'extraire plusieurs éléments d'un coup si le nombre d'éléments correspond exactement (sinon `ValueError`)."
        ]
      },
      {
        title: "4. Les 4 algorithmes de base & pré-allocation efficace",
        paragraphs: [
          "La concaténation répétée de listes (`L = L + [x]`) est **très lente** (recopie complète en mémoire à chaque tour) et **interdite au Partiel**. On **pré-alloue** toujours le tableau à sa taille exacte : `res = [0] * n` (ou `[None] * n`), puis on remplit par indices.",
          "Les 4 patrons à connaître par cœur (en `for` et en `while`) : **(1) Somme / Compteur** (init `0`), **(2) Maximum** (liste non vide, init `m = L[0]`), **(3) Recherche** (`position(x, L)` renvoie `i` ou `-1` si absent), **(4) Filtrage en 2 passes** (passe 1 compte `n`, passe 2 crée `[None] * n` et remplit avec indice `k`)."
        ]
      }
    ],
    diagram: {
      title: "Patron de filtrage en 2 passes sans `append` (mode Partiel strict)",
      caption: "L'indice de lecture `i` parcourt tout le tableau source `L`. L'indice d'écriture `k` n'avance que lorsqu'un élément passe le filtre.",
      svg: `<svg viewBox="0 0 640 205" role="img" aria-label="Filtrage 2 passes avec pré-allocation">
  <rect x="8" y="8" width="624" height="189" rx="10" fill="var(--surface-2)" stroke="var(--border-strong)"/>
  <text x="28" y="34" font-size="13" font-weight="700" fill="var(--text)">Source L = [-2, 5, 0, 8, -1, 3]  →  Passe 1 : n = 3 éléments &gt; 0</text>
  <!-- Source cells -->
  <g font-family="monospace" font-size="14" text-anchor="middle">
    <rect x="44" y="48" width="60" height="36" rx="5" fill="var(--surface)" stroke="var(--border-strong)"/><text x="74" y="71" fill="var(--text-muted)">-2</text>
    <rect x="112" y="48" width="60" height="36" rx="5" fill="var(--ok-bg)" stroke="var(--ok)"/><text x="142" y="71" fill="var(--ok-text)">5</text>
    <rect x="180" y="48" width="60" height="36" rx="5" fill="var(--surface)" stroke="var(--border-strong)"/><text x="210" y="71" fill="var(--text-muted)">0</text>
    <rect x="248" y="48" width="60" height="36" rx="5" fill="var(--ok-bg)" stroke="var(--ok)"/><text x="278" y="71" fill="var(--ok-text)">8</text>
    <rect x="316" y="48" width="60" height="36" rx="5" fill="var(--surface)" stroke="var(--border-strong)"/><text x="346" y="71" fill="var(--text-muted)">-1</text>
    <rect x="384" y="48" width="60" height="36" rx="5" fill="var(--ok-bg)" stroke="var(--ok)"/><text x="414" y="71" fill="var(--ok-text)">3</text>
    <!-- Indices -->
    <text x="74" y="98" font-size="11" fill="var(--text-soft)">i=0</text>
    <text x="142" y="98" font-size="11" fill="var(--ok-text)">i=1</text>
    <text x="210" y="98" font-size="11" fill="var(--text-soft)">i=2</text>
    <text x="278" y="98" font-size="11" fill="var(--ok-text)">i=3</text>
    <text x="346" y="98" font-size="11" fill="var(--text-soft)">i=4</text>
    <text x="414" y="98" font-size="11" fill="var(--ok-text)">i=5</text>

    <!-- Arrows -->
    <line x1="142" y1="103" x2="178" y2="140" stroke="var(--ok-text)" stroke-width="1.5"/>
    <line x1="278" y1="103" x2="278" y2="140" stroke="var(--ok-text)" stroke-width="1.5"/>
    <line x1="414" y1="103" x2="378" y2="140" stroke="var(--ok-text)" stroke-width="1.5"/>

    <!-- Target cells -->
    <text x="460" y="162" font-size="11.5" font-family="sans-serif" text-anchor="start" fill="var(--text-muted)">res = [None] * 3</text>
    <rect x="142" y="142" width="76" height="36" rx="5" fill="var(--accent-bg)" stroke="var(--accent)"/><text x="180" y="165" fill="var(--accent)">5</text>
    <rect x="240" y="142" width="76" height="36" rx="5" fill="var(--accent-bg)" stroke="var(--accent)"/><text x="278" y="165" fill="var(--accent)">8</text>
    <rect x="338" y="142" width="76" height="36" rx="5" fill="var(--accent-bg)" stroke="var(--accent)"/><text x="376" y="165" fill="var(--accent)">3</text>
    <text x="180" y="191" font-size="11" fill="var(--accent)">k=0</text>
    <text x="278" y="191" font-size="11" fill="var(--accent)">k=1</text>
    <text x="376" y="191" font-size="11" fill="var(--accent)">k=2</text>
  </g>
</svg>`
    },
    trace: {
      title: "Trace pas à pas (passe 2) : `filtrer_positifs([-2, 5, 0, 8])`",
      code: `res = [None] * 2
k = 0
for i in range(len(L)):
    if L[i] > 0:
        res[k] = L[i]
        k = k + 1`,
      headers: ["`i`", "`L[i]`", "`L[i] > 0` ?", "`k` après", "`res`"],
      rows: [
        ["init", "—", "—", "`0`", "`[None, None]`"],
        ["`0`", "`-2`", "`False`", "`0`", "`[None, None]`"],
        ["`1`", "`5`", "`True`", "`1`", "`[5, None]`"],
        ["`2`", "`0`", "`False`", "`1`", "`[5, None]`"],
        ["`3`", "`8`", "`True`", "`2`", "`[5, 8]`"]
      ],
      takeaway: "Ne confonds jamais l'indice de lecture `i` et l'indice d'écriture `k` ! Si tu écrivais `res[i] = L[i]`, ça provoquerait un `IndexError` dès `i = 2`."
    }
  };

  S.CHAPTER_DEEP[4] = {
    intro:
      "Tout ce que manipule un ordinateur — nombres négatifs, couleurs, texte multilingue et messages chiffrés — n'est en réalité qu'une suite de **bits et d'octets**. Ce chapitre relie **binaire signé**, **hexadécimal/RGB**, **ASCII/Unicode/UTF-8** et **chiffrement de César**, et rappelle officiellement les règles strictes de l'UE.",
    sections: [
      {
        title: "1. Entiers négatifs sur 8 bits (modulo 256)",
        paragraphs: [
          "Sur 8 bits (1 **octet**), un entier non signé va de `0` à `255`. Mais si l'on dépasse `255`, le compteur repart à zéro : `255 + 1 ≡ 0 (mod 256)`, donc **`255` se comporte exactement comme `-1` !** En représentation signée sur 8 bits, les nombres de `0` à `127` commencent par le bit `0` (positifs), et ceux commençant par `1` sont négatifs (`-128` à `-1`).",
          "Méthode de négation du CM 4 (ex. `-81`) : **(1)** écrire `81` sur 8 bits (`01010001`), **(2)** inverser tous les bits (`10101110`, appelé *complément à 1* dans la littérature standard), **(3)** ajouter `1` (`10101111`). L'addition binaire fonctionne alors à l'identique pour les positifs et les négatifs."
        ]
      },
      {
        title: "2. Couleurs RGB et base 16 (hexadécimal)",
        paragraphs: [
          "Une couleur d'écran est représentée par un triplet **`(R, G, B)`** où chaque composante tient sur **1 octet (`0..255`)**. Par exemple `(255, 0, 0)` est rouge, `(255, 255, 0)` est jaune, `(0, 0, 0)` est noir et `(255, 255, 255)` est blanc.",
          "La **base 16 (hexadécimal)** utilise les chiffres `0..9` puis `A..F` (`10..15`). Comme `16^2 = 256`, **un octet s'écrit toujours exactement sur 2 chiffres hexadécimaux** : `v // 16` donne le premier chiffre, `v % 16` donne le second (`0 → \"00\"`, `15 → \"0F\"`, `255 → \"FF\"`). En HTML/Tkinter, on écrit **`\"#RRGGBB\"`**."
        ]
      },
      {
        title: "3. Caractères : ASCII, ISO-Latin-1, Unicode et UTF-8",
        paragraphs: [
          "La table **ASCII** associe un entier de `0` à `127` (7 bits) à chaque caractère américain : repères clés `ord(' ') = 32`, `ord('0') = 48`, `ord('A') = 65`, `ord('a') = 97` (écart constant `32`), `ord('\\n') = 10`. **`ord(c)`** donne le code d'un caractère, **`chr(n)`** fait l'inverse. Les séquences échappées (`'\\n'`, `'\\''`, `'\\\"'`) ne comptent que pour **1 caractère**.",
          "Les anciens codages régionaux (comme ISO-Latin-1 utilisant `128..255`) provoquaient des caractères illisibles entre pays. **Unicode** résout le problème : c'est un **annuaire universel** attribuant un numéro unique à chaque caractère (ex. `'€'` → `0x20AC`). Pour le stocker en octets, on utilise **UTF-8** (standard du web, 1 à 4 octets, **compatible ASCII** sur `0..127` : `'é'` prend 2 octets, le chinois 3 octets, un émoji 4 octets), UTF-16 ou UTF-32."
        ]
      },
      {
        title: "4. Cryptologie (César), faille `eval()` et règles de l'UE",
        paragraphs: [
          "La **cryptologie** réunit la **cryptographie** (Alice *chiffre*, Bob *déchiffre* avec une clé) et la **cryptanalyse** (Eve *décrypte* sans clé ; « crypter » n'existe pas). Le **chiffre de César** décale chaque lettre de `k` rangs modulo `26` (symétrique : déchiffrer = décaler de `-k`). En cryptographie **asymétrique**, une clé publique chiffre et une clé privée déchiffre.",
          "Le CM 4 met aussi en garde contre **`eval()`** (exécuter une chaîne saisie est une faille de sécurité majeure) et rappelle les **règles strictes de l'UE** (slide 20) : jusqu'au Partiel, interdiction des slices `s[a:b:p]`, de `in` pour tester l'appartenance, des méthodes de `str`/`list` (`.split`, `.append`, etc.) et de `for x in L`."
        ]
      }
    ],
    diagram: {
      title: "Encodage UTF-8 (1 à 4 octets) & repères ASCII indispensables",
      caption: "Tout caractère ASCII (0 à 127) occupe exactement 1 octet en UTF-8. Les accents français commencent dès 128 et passent sur 2 octets.",
      svg: `<svg viewBox="0 0 640 190" role="img" aria-label="Plages UTF-8 de 1 à 4 octets">
  <rect x="8" y="8" width="624" height="174" rx="10" fill="var(--surface-2)" stroke="var(--border-strong)"/>
  <!-- 4 UTF-8 bars -->
  <rect x="28" y="34" width="138" height="62" rx="7" fill="var(--ok-bg)" stroke="var(--ok)" stroke-width="1.3"/>
  <text x="97" y="57" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ok-text)">1 octet (ASCII)</text>
  <text x="97" y="75" text-anchor="middle" font-family="monospace" font-size="11.5" fill="var(--text)">0 .. 127 (&lt; 0x80)</text>
  <text x="97" y="90" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">A-Z, a-z, 0-9, !, \\n</text>

  <rect x="176" y="34" width="142" height="62" rx="7" fill="var(--accent-bg)" stroke="var(--accent)" stroke-width="1.3"/>
  <text x="247" y="57" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent)">2 octets</text>
  <text x="247" y="75" text-anchor="middle" font-family="monospace" font-size="11.5" fill="var(--text)">128 .. 2047 (&lt; 0x800)</text>
  <text x="247" y="90" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">é, à, ç, grec, cyrillique</text>

  <rect x="328" y="34" width="146" height="62" rx="7" fill="var(--warn-bg)" stroke="var(--warn)" stroke-width="1.3"/>
  <text x="401" y="57" text-anchor="middle" font-size="13" font-weight="700" fill="var(--warn-text)">3 octets</text>
  <text x="401" y="75" text-anchor="middle" font-family="monospace" font-size="11.5" fill="var(--text)">2048 .. 65535 (&lt; 0x10000)</text>
  <text x="401" y="90" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">€, idéogrammes</text>

  <rect x="484" y="34" width="128" height="62" rx="7" fill="var(--err-bg)" stroke="var(--err)" stroke-width="1.3"/>
  <text x="548" y="57" text-anchor="middle" font-size="13" font-weight="700" fill="var(--err-text)">4 octets</text>
  <text x="548" y="75" text-anchor="middle" font-family="monospace" font-size="11.5" fill="var(--text)">&gt;= 65536</text>
  <text x="548" y="90" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">émojis, symboles rares</text>

  <!-- ASCII landmarks -->
  <line x1="36" y1="130" x2="604" y2="130" stroke="var(--border-strong)" stroke-width="1.5"/>
  <g font-family="monospace" font-size="11.5" text-anchor="middle">
    <circle cx="80" cy="130" r="5" fill="var(--accent)"/><text x="80" y="150" fill="var(--text)">' ' = 32</text>
    <circle cx="205" cy="130" r="5" fill="var(--ok-text)"/><text x="205" y="150" fill="var(--text)">'0' = 48 .. '9' = 57</text>
    <circle cx="370" cy="130" r="5" fill="var(--warn-text)"/><text x="370" y="150" fill="var(--text)">'A' = 65 .. 'Z' = 90</text>
    <circle cx="525" cy="130" r="5" fill="var(--err-text)"/><text x="525" y="150" fill="var(--text)">'a' = 97 .. 'z' = 122</text>
  </g>
  <text x="320" y="171" text-anchor="middle" font-size="11" fill="var(--text-muted)">Écart constant entre majuscule et minuscule : ord('a') - ord('A') = 32</text>
</svg>`
    },
    trace: {
      title: "Trace pas à pas : chiffre de César sur \"ZEBRA\" (clé k = 18)",
      code: `def cesar_maj(s, k):
    res = ""
    for i in range(len(s)):
        pos = ord(s[i]) - ord("A")
        npos = (pos + k) % 26
        res = res + chr(ord("A") + npos)
    return res`,
      headers: ["`s[i]`", "`ord(s[i])`", "`pos = ord - 65`", "`(pos + 18) % 26`", "Sortie"],
      rows: [
        ["`'Z'`", "`90`", "`25`", "`43 % 26 = 17`", "`'R'` (`65+17=82`)"],
        ["`'E'`", "`69`", "`4`", "`22 % 26 = 22`", "`'W'` (`65+22=87`)"],
        ["`'B'`", "`66`", "`1`", "`19 % 26 = 19`", "`'T'` (`65+19=84`)"],
        ["`'R'`", "`82`", "`17`", "`35 % 26 = 9`", "`'J'` (`65+9=74`)"],
        ["`'A'`", "`65`", "`0`", "`18 % 26 = 18`", "`'S'` (`65+18=83`)"]
      ],
      takeaway: "Résultat : `\"RWTJS\"`. Pour déchiffrer, il suffit d'appeler `cesar_maj(\"RWTJS\", -18)` (ou `+8`, car `26 - 18 = 8`)."
    }
  };
})();

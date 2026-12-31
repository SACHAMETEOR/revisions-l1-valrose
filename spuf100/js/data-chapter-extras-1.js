/* ==========================================================================
   SPUF100 — Méthodes de réflexion, pièges détaillés et exercices corrigés
   Chapitres 0 à 4 (Mode Partiel strict)
   ========================================================================== */
(function () {
  "use strict";
  const S = (window.SPUF100 = window.SPUF100 || {});
  S.CHAPTER_EXTRAS = S.CHAPTER_EXTRAS || {};

  S.CHAPTER_EXTRAS[0] = {
    methods: [
      {
        title: "Entier positif → Binaire (divisions par 2)",
        body: "Pose un tableau vertical avec **n**, le quotient **n // 2** et le reste **n % 2**. Arrête-toi quand le quotient vaut `0`, puis lis la colonne des restes **de bas en haut**. Vérifie rapidement en resommant les puissances de 2."
      },
      {
        title: "Entier négatif → Signé 8 bits (complément à 2)",
        body: "Suis toujours les 4 temps : **(1)** convertis `|n|` en binaire, **(2)** complète à **8 bits** avec des `0` à gauche, **(3)** inverse tous les bits (`0↔1`), **(4)** ajoute `1` en gérant les retenues. Contrôle : `b(n) + b(-n)` doit faire `1 0000 0000` (256)."
      },
      {
        title: "Binaire signé 8 bits → Décimal",
        body: "Regarde **d'abord le bit de gauche** (poids fort). S'il vaut `0`, convertis normalement en positif. S'il vaut `1`, le nombre est négatif : inverse tous les bits, ajoute `1`, convertis en décimal et rajoute le signe `-` devant."
      },
      {
        title: "Nier une formule logique sans `not` (De Morgan)",
        body: "Procède de l'extérieur vers l'intérieur : **(1)** garde bien les parenthèses autour des sous-blocs, **(2)** échange `and ↔ or`, **(3)** remplace chaque comparaison par son contraire exact (`< ↔ >=`, `> ↔ <=`, `== ↔ !=`)."
      }
    ],
    pitfallsDetailed: [
      {
        trap: "Lire les restes des divisions successives par 2 de **haut en bas**.",
        fix: "Toujours lire de **bas en haut** : le premier reste calculé est le bit de droite (poids faible)."
      },
      {
        trap: "Inverser les bits d'un nombre négatif **avant** de le compléter à 8 bits avec des `0` à gauche.",
        fix: "Complète d'abord à 8 bits exacts (ex. `42 → 00101010`), puis seulement inverse et ajoute `1`."
      },
      {
        trap: "Oublier le cas `-128` ou croire que `+128` tient sur 8 bits signés.",
        fix: "Retiens la plage exacte du complément à 2 sur 8 bits : **`-128` à `+127`** (jamais `+128`)."
      },
      {
        trap: "Nier `x < 5` en écrivant `x > 5` (ou garder `and` au lieu de le changer en `or`).",
        fix: "Le contraire de `<` est **`>=`** (cas d'égalité inclus !) et De Morgan inverse systématiquement `and ↔ or`."
      },
      {
        trap: "Écrire une comparaison enchaînée `0 <= x <= 10` ou ne poser que le résultat final d'un calcul binaire.",
        fix: "Écris `0 <= x and x <= 10` et détaille chaque étape des divisions / inversions sur la copie."
      }
    ],
    exercises: [
      {
        id: "ch0-ex1",
        title: "Conversions binaire positif & complément à 2 (8 bits)",
        difficulty: "Facile",
        lintMode: "strict",
        statement: `Effectue **sur papier** (en détaillant toutes les étapes) les trois conversions suivantes :
1. Convertir l'entier positif \`53\` en binaire.
2. Coder l'entier négatif \`-42\` en binaire signé **8 bits** (complément à 2).
3. Décoder le binaire signé 8 bits \`11010110\` en décimal.`,
        hint: "Pour `53`, les divisions s'arrêtent après `1 // 2 = 0`. Pour `-42`, commence par écrire `42` sur 8 bits (`00101010`). Pour `11010110`, le bit de poids fort vaut `1` donc le résultat est négatif.",
        starter: `# Note tes résultats ici (ou rédige en commentaires) :
# 1. 53 en binaire = ...
# 2. -42 en C2 8 bits = ...
# 3. 11010110 (signé 8 bits) = ...`,
        solution: `# 1. 53 -> binaire (divisions successives par 2)
# 53 = 2 * 26 + 1
# 26 = 2 * 13 + 0
# 13 = 2 *  6 + 1
#  6 = 2 *  3 + 0
#  3 = 2 *  1 + 1
#  1 = 2 *  0 + 1
# Lecture des restes de bas en haut : 110101

# 2. -42 -> binaire signe 8 bits (complement a 2)
# Etape 1 : 42 = 32 + 8 + 2 -> 101010
# Etape 2 : sur 8 bits      -> 00101010
# Etape 3 : inversion bits  -> 11010101
# Etape 4 : ajouter 1       -> 11010110
# Resultat : 11010110

# 3. 11010110 (signe 8 bits) -> decimal
# Bit de gauche = 1 -> nombre negatif
# Inversion des bits : 00101001
# Ajouter 1          : 00101010 = 32 + 8 + 2 = 42
# Resultat : -42

assert 32 + 16 + 4 + 1 == 53
assert 128 + 64 + 16 + 4 + 2 == 256 - 42`,
        explanation: "Remarque la cohérence entre les questions 2 et 3 : `-42` se code `11010110`, et décoder `11010110` redonne bien `-42` ! Pense toujours à faire ce contrôle rapide le jour de l'examen."
      },
      {
        id: "ch0-ex2",
        title: "Négation booléenne sans `not` ni `if` (type Partiel)",
        difficulty: "Moyen",
        lintMode: "strict",
        statement: `On donne la fonction suivante :
\`def dans_zone(x, y, a): return (x >= 0 and x <= a) or (y > -2 and y != 5)\`
Écris une fonction \`hors_zone(x, y, a)\` qui renvoie **exactement** le contraire de \`dans_zone(x, y, a)\`, **sans utiliser \`not\` ni \`if\`**.`,
        hint: "Remplace le `or` central par un `and`, inverse les deux `and` internes en `or`, puis retourne chacune des 4 comparaisons (`>=` ↔ `<`, `<=` ↔ `>`, `>` ↔ `<=`, `!=` ↔ `==`).",
        starter: `def hors_zone(x, y, a):
    pass`,
        solution: `def hors_zone(x, y, a):
    return (x < 0 or x > a) and (y <= -2 or y == 5)

# Tests de coherence (egalites et frontieres)
assert hors_zone(0, 0, 5) == False
assert hors_zone(-1, 5, 5) == True
assert hors_zone(6, -2, 5) == True
assert hors_zone(3, -10, 5) == False`,
        explanation: "La négation d'un OU entre deux blocs `(B1 or B2)` devient `(non B1) and (non B2)`. Les parenthèses autour de `(x < 0 or x > a)` et `(y <= -2 or y == 5)` sont indispensables car `and` est prioritaire sur `or`."
      },
      {
        id: "ch0-ex3",
        title: "Conversion binaire positif → décimal (Horner)",
        difficulty: "Classique examen",
        lintMode: "strict",
        statement: `Écris \`val_binaire(chaine)\` qui convertit une chaîne non vide de \`'0'\` et \`'1'\` (ex. \`"10110"\`) en entier décimal, **sans utiliser \`int()\` ni slice**.
Exemples :
\`>>> val_binaire("0")\` → \`0\`
\`>>> val_binaire("10110")\` → \`22\`
\`>>> val_binaire("11111111")\` → \`255\``,
        hint: "Pars de `res = 0`. À chaque bit lu de gauche à droite, tu décales le résultat précédent vers la gauche en multipliant par `2`, puis tu ajoutes `1` si le caractère vaut `'1'`.",
        starter: `def val_binaire(chaine):
    pass`,
        solution: `def val_binaire(chaine):
    res = 0
    for i in range(len(chaine)):
        res = res * 2
        if chaine[i] == "1":
            res = res + 1
    return res

assert val_binaire("0") == 0
assert val_binaire("10110") == 22
assert val_binaire("11111111") == 255`,
        explanation: "C'est le schéma de Horner en base 2 : pour `\"101\"`, `res` vaut successivement `0 → 1 → 2 → 5`. Il évite de calculer des puissances `2**k` et fonctionne pour n'importe quelle longueur de chaîne."
      }
    ]
  };

  S.CHAPTER_EXTRAS[1] = {
    methods: [
      {
        title: "Lire le contrat exact : `return` ou `print` ?",
        body: "Repère le verbe de l'énoncé : **« renvoie » / `>>> f(3)` suivi d'un résultat** exige **`return`**. **« affiche »** exige `print()`. Une fonction qui utilise `print()` à la place de `return` renvoie `None` et échoue aux `assert`."
      },
      {
        title: "Lister les cas limites avant d'écrire les `if`",
        body: "Sur papier, note les frontières (`0`, égalités exactes, nombres négatifs, booléens `True`/`False`). Range ensuite les branches `if / elif / else` **de la plus spécifique à la plus générale** pour qu'aucun cas ne soit masqué."
      },
      {
        title: "Écrire une fonction booléenne propre",
        body: "Au lieu de `if cond: return True` / `else: return False`, écris directement `return cond`. Découpe une grosse condition en variables booléennes claires (`div2 = (n % 2 == 0)`)."
      },
      {
        title: "Construire des `assert` diversifiés",
        body: "Prévois au moins : un cas qui renvoie `True`/nominal, un cas `False`/autre branche, et un ou deux cas frontières (ex. `age == 18`, `0`, valeurs égales)."
      }
    ],
    pitfallsDetailed: [
      {
        trap: "Mettre `print(resultat)` au lieu de `return resultat` dans une fonction de calcul.",
        fix: "Utilise toujours **`return resultat`** pour qu'on puisse réutiliser la valeur (`y = f(x) + 1`, `assert f(x) == ...`)."
      },
      {
        trap: "Confondre `=` (affectation) et `==` (test d'égalité) dans un `if`.",
        fix: "Dans toute condition (`if`, `elif`, `while`, `assert`), l'égalité s'écrit **`==`**."
      },
      {
        trap: "Écrire `if 0 <= x <= 10:` (comparaison enchaînée, refusée dans les consignes d'examen).",
        fix: "Écris systématiquement **`if 0 <= x and x <= 10:`**."
      },
      {
        trap: "Tester un `if` large avant un `if` précis (ex. `age < 26` avant `age < 12`).",
        fix: "Place toujours les conditions les plus restrictives en premier, puis `elif`, puis `else`."
      },
      {
        trap: "Oublier des `assert` sur les cas d'égalité ou croire que `or` distribue sur les comparaisons (`x == 1 or 2`).",
        fix: "Répète la variable à chaque comparaison : **`x == 1 or x == 2`**, jamais `x == 1 or 2` (toujours vrai !)."
      }
    ],
    exercises: [
      {
        id: "ch1-ex1",
        title: "Tarif de billet par tranches et cas limites",
        difficulty: "Facile",
        lintMode: "strict",
        statement: `Écris \`tarif_billet(age, etudiant)\` qui renvoie le prix du billet :
- Gratuit (\`0\`) si \`age < 12\`
- \`5\` euros si \`12 <= age < 18\` **ou** si \`etudiant\` vaut \`True\` et \`age < 26\`
- \`10\` euros dans tous les autres cas.
Ajoute 4 tests \`assert\` couvrant toutes les branches et une frontière.`,
        hint: "Teste d'abord `age < 12`. Ensuite regroupe `age < 18 or (etudiant and age < 26)` avec `elif`, puis `return 10` sinon. N'utilise pas de comparaison enchaînée.",
        starter: `def tarif_billet(age, etudiant):
    pass`,
        solution: `def tarif_billet(age, etudiant):
    if age < 12:
        return 0
    elif age < 18 or (etudiant and age < 26):
        return 5
    return 10

assert tarif_billet(10, False) == 0
assert tarif_billet(12, False) == 5
assert tarif_billet(22, True) == 5
assert tarif_billet(26, True) == 10`,
        explanation: "Une fois `if age < 12:` passé, on sait automatiquement que `age >= 12` ! Inutile de répéter `age >= 12 and age < 18`. Et le cas limite `age == 26` avec `etudiant=True` vérifie bien que la borne est stricte."
      },
      {
        id: "ch1-ex2",
        title: "Somme des deux plus grands (sans `min` ni `max`)",
        difficulty: "Moyen",
        lintMode: "strict",
        statement: `Écris \`somme_deux_plus_grands(a, b, c)\` qui renvoie la somme des deux plus grands nombres parmi \`a\`, \`b\` et \`c\`, **sans utiliser \`min()\` ni \`max()\`**.
Exemples :
\`>>> somme_deux_plus_grands(3, 9, 5)\` → \`14\`
\`>>> somme_deux_plus_grands(4, 4, 2)\` → \`8\``,
        hint: "La somme des deux plus grands vaut `a + b + c - plus_petit`. Il suffit donc de trouver lequel des trois (`a`, `b` ou `c`) est inférieur ou égal aux deux autres.",
        starter: `def somme_deux_plus_grands(a, b, c):
    pass`,
        solution: `def somme_deux_plus_grands(a, b, c):
    if a <= b and a <= c:
        return b + c
    elif b <= a and b <= c:
        return a + c
    return a + b

assert somme_deux_plus_grands(3, 9, 5) == 14
assert somme_deux_plus_grands(4, 4, 2) == 8
assert somme_deux_plus_grands(-1, -5, -2) == -3`,
        explanation: "Utiliser `<=` (et non `<`) est crucial en cas d'égalité (ex. `(2, 2, 5)`). Cette astuce évite de trier les 3 nombres et fonctionne aussi avec des nombres négatifs."
      },
      {
        id: "ch1-ex3",
        title: "Validation d'une date (avec année bissextile)",
        difficulty: "Classique examen",
        lintMode: "strict",
        statement: `Écris une fonction \`bissextile(a)\` puis une fonction \`date_valide(j, m, a)\` qui renvoie \`True\` si la date \`j/m/a\` existe dans le calendrier grégorien (avec \`a >= 1\`).
Exemples :
\`>>> date_valide(29, 2, 2024)\` → \`True\`
\`>>> date_valide(29, 2, 2025)\` → \`False\`
\`>>> date_valide(31, 4, 2026)\` → \`False\``,
        hint: "Détermine d'abord `nb_jours` selon le mois `m` (`28` ou `29` pour février, `30` pour `4, 6, 9, 11`, `31` sinon), après avoir écarté `a < 1` ou `m < 1 or m > 12`.",
        starter: `def bissextile(a):
    pass

def date_valide(j, m, a):
    pass`,
        solution: `def bissextile(a):
    return (a % 4 == 0 and a % 100 != 0) or a % 400 == 0

def date_valide(j, m, a):
    if a < 1 or m < 1 or m > 12:
        return False
    if m == 2:
        if bissextile(a):
            nb_jours = 29
        else:
            nb_jours = 28
    elif m == 4 or m == 6 or m == 9 or m == 11:
        nb_jours = 30
    else:
        nb_jours = 31
    return 1 <= j and j <= nb_jours

assert date_valide(29, 2, 2024) == True
assert date_valide(29, 2, 2025) == False
assert date_valide(31, 4, 2026) == False
assert date_valide(0, 1, 2026) == False`,
        explanation: "Décomposer `bissextile(a)` dans sa propre fonction rend `date_valide` lisible et réutilisable (comme dans les sujets d'examen). Note aussi `m == 4 or m == 6 or ...` et `1 <= j and j <= nb_jours` sans comparaison enchaînée ni `in`."
      }
    ]
  };

  S.CHAPTER_EXTRAS[2] = {
    methods: [
      {
        title: "Les 3 piliers d'une boucle `while` qui termine",
        body: "Vérifie systématiquement : **(1) Initialisation** des variables avant le `while`, **(2) Condition** de *continuation* (attention : inverse de la condition d'arrêt !), **(3) Mise à jour** qui rapproche de l'arrêt **dans tous les chemins** (`if` ET `else`)."
      },
      {
        title: "Le réflexe récursif en 3 lignes",
        body: "Pose-toi toujours ces 3 questions : **(1) Quel est le cas le plus simple (cas de base) ?** **(2) Comment réduire strictement le problème (`n - 1` ou `n // 10` ou `n // 2`) ?** **(3) Comment construire la réponse avec `return` ?**"
      },
      {
        title: "Dérouler une trace manuelle sur papier",
        body: "Fais un mini-tableau des variables pour `n = 0, 1, 2` (itérations `0, 1, 2`). En examen, 30 secondes de trace suffisent à repérer un tour de boucle en trop (`<` vs `<=`) ou une division oubliée."
      },
      {
        title: "Méthode dichotomique sur `[a, b]`",
        body: "Calcule le milieu `m = (a + b) / 2`. Si `f(m)` a le même signe que `f(a)`, déplace `a = m` ; sinon déplace `b = m`. Puis **recalcule `m`** en fin de boucle (ne pas oublier !). Sans `abs()`, teste la précision avec `-eps < y and y < eps`."
      }
    ],
    pitfallsDetailed: [
      {
        trap: "Mettre `i = i + 1` uniquement dans le `else:` d'un `if`, ce qui provoque une **boucle infinie**.",
        fix: "Place l'incrémentation **en dehors** du `if/else` pour qu'elle s'exécute à chaque tour de boucle."
      },
      {
        trap: "Oublier le mot-clé `return` devant l'appel récursif (`f(n - 1)` tout seul).",
        fix: "En récursif qui calcule une valeur, écris toujours **`return ... f(n - 1)`** sinon la fonction renvoie `None`."
      },
      {
        trap: "Confondre condition d'arrêt et condition de continuation du `while`.",
        fix: "Pour « s'arrêter quand `u >= seuil` », la boucle tourne **tant que** `u < seuil`."
      },
      {
        trap: "Oublier le cas de base ou appeler `f(n)` avec la même taille d'entrée (`RecursionError`).",
        fix: "Vérifie que chaque branche récursive diminue strictement un entier positif (ex. `n - 1` ou `n // 10`)."
      },
      {
        trap: "Oublier de gérer le cas `n = 0` dans `nb_chiffres_rec(n)` (renvoyer `0` au lieu de `1`).",
        fix: "L'entier `0` s'écrit avec **1 chiffre** : le cas de base naturel est `if n < 10: return 1`."
      }
    ],
    exercises: [
      {
        id: "ch2-ex1",
        title: "Seuil d'une suite récurrente (`while`)",
        difficulty: "Facile",
        lintMode: "strict",
        statement: `On considère la suite définie par \`u_0 = 1\` et \`u_{n+1} = 1.15 * u_n + 2\`.
Écris \`seuil_suite(seuil)\` qui renvoie le **plus petit entier** \`n >= 0\` tel que \`u_n >= seuil\`.
Exemples :
\`>>> seuil_suite(1)\` → \`0\`
\`>>> seuil_suite(4)\` → \`2\``,
        hint: "Initialise `u = 1` et `n = 0`. Tant que `u < seuil`, calcule le terme suivant `u = 1.15 * u + 2` et incrémente `n = n + 1`. Renvoie `n`.",
        starter: `def seuil_suite(seuil):
    pass`,
        solution: `def seuil_suite(seuil):
    u = 1
    n = 0
    while u < seuil:
        u = 1.15 * u + 2
        n = n + 1
    return n

assert seuil_suite(1) == 0
assert seuil_suite(3) == 1
assert seuil_suite(4) == 2`,
        explanation: "Trace rapide pour `seuil = 4` : départ `n=0, u=1 < 4` → `n=1, u=3.15 < 4` → `n=2, u=5.6225 >= 4` → sortie, renvoie `2`. Comme la boucle ne s'exécute pas si `u_0 >= seuil`, `seuil_suite(1)` renvoie bien `0`."
      },
      {
        id: "ch2-ex2",
        title: "Somme et nombre de chiffres (récursif pur)",
        difficulty: "Moyen",
        lintMode: "strict",
        statement: `Pour un entier naturel \`n >= 0\`, écris deux fonctions **récursives** (sans boucle ni conversion \`str()\`) :
1. \`somme_chiffres_rec(n)\` qui renvoie la somme des chiffres de \`n\` (ex. \`4072 → 13\`).
2. \`nb_chiffres_rec(n)\` qui renvoie le nombre de chiffres de \`n\` (ex. \`0 → 1\`, \`4072 → 4\`).`,
        hint: "Si `n < 10`, il n'y a qu'un seul chiffre (`n` lui-même, et longueur `1`). Sinon, le dernier chiffre est `n % 10` et le reste du nombre est `n // 10`.",
        starter: `def somme_chiffres_rec(n):
    pass

def nb_chiffres_rec(n):
    pass`,
        solution: `def somme_chiffres_rec(n):
    if n < 10:
        return n
    return (n % 10) + somme_chiffres_rec(n // 10)

def nb_chiffres_rec(n):
    if n < 10:
        return 1
    return 1 + nb_chiffres_rec(n // 10)

assert somme_chiffres_rec(0) == 0
assert somme_chiffres_rec(4072) == 13
assert nb_chiffres_rec(0) == 1
assert nb_chiffres_rec(4072) == 4`,
        explanation: "La division entière `n // 10` supprime le dernier chiffre et décroît strictement vers un nombre `< 10`, ce qui garantit la terminaison. Tester `n < 10` comme cas de base traite élégamment `n = 0`."
      },
      {
        id: "ch2-ex3",
        title: "Racine carrée par dichotomie (sans `abs` ni `**`)",
        difficulty: "Classique examen",
        lintMode: "strict",
        statement: `Écris \`racine_dicho(c, eps)\` qui renvoie une valeur approchée \`r >= 0\` de la racine carrée de \`c >= 0\` telle que \`-eps < r * r - c < eps\`, **sans utiliser \`abs()\`, \`sqrt()\` ni \`**\`**.
Exemple : pour \`c = 2\` et \`eps = 1e-4\`, le résultat est proche de \`1.4142\`.`,
        hint: "Si `c >= 1`, la racine est dans `[0, c]`. Si `0 <= c < 1`, la racine est plus grande que `c`, donc prends `[0, 1]` ! À chaque tour, calcule `m = (a + b) / 2` et ajuste `a` ou `b` selon le signe de `m * m - c`.",
        starter: `def racine_dicho(c, eps):
    pass`,
        solution: `def racine_dicho(c, eps):
    a = 0.0
    if c < 1:
        b = 1.0
    else:
        b = float(c)
    m = (a + b) / 2
    ecart = m * m - c
    while ecart <= -eps or ecart >= eps:
        if ecart < 0:
            a = m
        else:
            b = m
        m = (a + b) / 2
        ecart = m * m - c
    return m

r = racine_dicho(2, 1e-4)
assert r * r - 2 > -1e-4 and r * r - 2 < 1e-4
r2 = racine_dicho(0.25, 1e-4)
assert r2 * r2 - 0.25 > -1e-4 and r2 * r2 - 0.25 < 1e-4`,
        explanation: "Deux pièges évités ici : (1) pour `c = 0.25`, `sqrt(0.25) = 0.5 > 0.25`, donc poser `b = c` aurait échoué ! (2) la condition `ecart <= -eps or ecart >= eps` est la négation exacte (De Morgan) de `-eps < ecart and ecart < eps`, sans `abs()`."
      }
    ]
  };

  S.CHAPTER_EXTRAS[3] = {
    methods: [
      {
        title: "Choisir immédiatement le bon patron de boucle `for`",
        body: "Identifie la nature du résultat : **(a) un nombre/chaîne** → accumulateur (`total = 0`, `res = \"\"`), **(b) un booléen « pour tous »** → sortie anticipée `return False` + `return True` après la boucle, **(c) une liste filtrée en mode strict** → 2 passes (`n` puis `[None] * n`)."
      },
      {
        title: "Vérifier les indices voisins et les bornes `range`",
        body: "Dès que tu écris `L[i + 1]` ou `s[i - 1]`, vérifie le premier et le dernier tour de boucle. Pour comparer `L[i]` et `L[i + 1]`, utilise impérativement **`for i in range(len(L) - 1):`**."
      },
      {
        title: "Penser immuabilité (chaînes/tuples) vs mutabilité (listes)",
        body: "Une chaîne `s` ne se modifie **jamais** en place (`s[i] = ...` interdit). Reconstruis une nouvelle chaîne `res = \"\"` caractère par caractère (`res = res + c`)."
      },
      {
        title: "Tester les cas dégénérés : vide `[]`/`\"\"` et taille 1",
        body: "Demande-toi ce que fait ta fonction sur `[]` ou `[5]` : `range(0)` et `range(-1)` ne font aucun tour de boucle et ne plantent pas, ce qui est souvent exactement ce qu'on veut !"
      }
    ],
    pitfallsDetailed: [
      {
        trap: "Accéder à `L[i + 1]` dans `for i in range(len(L)):` → `IndexError` au dernier tour.",
        fix: "Borne la boucle à **`range(len(L) - 1)`** (qui ne s'exécute pas si `len(L) <= 1`)."
      },
      {
        trap: "Écrire `if cond: return True` / `else: return False` *à l'intérieur* d'une boucle `for`.",
        fix: "Cette boucle s'arrête dès `i = 0` ! Renvoie `False` sur un contre-exemple et `return True` **après** la boucle."
      },
      {
        trap: "En mode Partiel strict, utiliser `for x in L:`, `x in L`, `L.append(x)`, `L = L + [x]` ou `L[a:b]`.",
        fix: "Utilise **`for i in range(len(L)):`**, accède à **`L[i]`**, et pré-alloue **`res = [None] * n`** en 2 passes."
      },
      {
        trap: "Tenter de modifier une chaîne directement (`s[i] = 'a'`) → `TypeError`.",
        fix: "Construis une nouvelle chaîne `res = \"\"` et ajoute les caractères un par un."
      },
      {
        trap: "Oublier d'incrémenter l'indice d'écriture `k` lors du remplissage d'un tableau pré-alloué.",
        fix: "Distingue l'indice de lecture `i` (boucle `for`) et l'indice d'écriture `k` (`res[k] = L[i]; k = k + 1`)."
      }
    ],
    exercises: [
      {
        id: "ch3-ex1",
        title: "Tester si une liste est strictement croissante",
        difficulty: "Facile",
        lintMode: "strict",
        statement: `Écris \`est_strictement_croissante(L)\` qui renvoie \`True\` si chaque élément de \`L\` est strictement inférieur au suivant, et \`False\` sinon. Une liste vide ou à 1 élément renvoie \`True\`.
Exemples :
\`>>> est_strictement_croissante([1, 3, 7])\` → \`True\`
\`>>> est_strictement_croissante([1, 3, 3])\` → \`False\``,
        hint: "Parcours `i` dans `range(len(L) - 1)`. Dès que tu trouves un contre-exemple (`L[i] >= L[i + 1]`), renvoie `False`. Renvoie `True` après la boucle.",
        starter: `def est_strictement_croissante(L):
    pass`,
        solution: `def est_strictement_croissante(L):
    for i in range(len(L) - 1):
        if L[i] >= L[i + 1]:
            return False
    return True

assert est_strictement_croissante([]) == True
assert est_strictement_croissante([5]) == True
assert est_strictement_croissante([1, 3, 7]) == True
assert est_strictement_croissante([1, 3, 3]) == False`,
        explanation: "Attention au cas d'égalité : le contraire de `strictement croissant` (`<`) est **`>=`**, pas `>`. Pour `[]` et `[5]`, `range(len(L) - 1)` est vide donc la fonction atteint directement `return True`."
      },
      {
        id: "ch3-ex2",
        title: "Extraire les multiples de `k` (2 passes, mode strict)",
        difficulty: "Moyen",
        lintMode: "strict",
        statement: `En mode **Partiel strict** (sans \`append\`, sans \`for x in L\`, sans compréhension), écris \`extraire_multiples(L, k)\` qui renvoie un nouveau tableau contenant les éléments de \`L\` divisibles par \`k\` (\`k != 0\`), dans le même ordre.
Exemples :
\`>>> extraire_multiples([3, 8, 12, 5, 0], 4)\` → \`[8, 12, 0]\`
\`>>> extraire_multiples([1, 3, 5], 2)\` → \`[]\``,
        hint: "Passe 1 : compte combien d'éléments vérifient `L[i] % k == 0` dans `n`. Passe 2 : crée `res = [0] * n`, maintiens `p = 0`, recopie chaque multiple dans `res[p]` puis fais `p = p + 1`.",
        starter: `def extraire_multiples(L, k):
    pass`,
        solution: `def extraire_multiples(L, k):
    n = 0
    for i in range(len(L)):
        if L[i] % k == 0:
            n = n + 1
    res = [0] * n
    p = 0
    for i in range(len(L)):
        if L[i] % k == 0:
            res[p] = L[i]
            p = p + 1
    return res

assert extraire_multiples([3, 8, 12, 5, 0], 4) == [8, 12, 0]
assert extraire_multiples([1, 3, 5], 2) == []`,
        explanation: "C'est le patron incontournable des Partiels Ch. 0–4. Quand aucun élément ne correspond (`n == 0`), `[0] * 0` crée bien la liste vide `[]`."
      },
      {
        id: "ch3-ex3",
        title: "Supprimer les espaces répétés (sans `.split` ni slice)",
        difficulty: "Classique examen",
        lintMode: "strict",
        statement: `Écris \`compresser_espaces(s)\` qui renvoie une copie de la chaîne \`s\` où toute suite de plusieurs espaces consécutifs est remplacée par un **seul** espace (les espaces éventuels en début ou fin sont aussi retirés), **sans \`.split()\` ni slice**.
Exemples :
\`>>> compresser_espaces("   bonjour   le   monde  ")\` → \`"bonjour le monde"\`
\`>>> compresser_espaces("   ")\` → \`""\``,
        hint: "Garde un booléen `espace_en_attente = False`. Parcours `s` par indices : si `s[i] == \" \"`, note `espace_en_attente = True` (seulement si `res != \"\"`). Sinon, si un espace était en attente, ajoute `\" \"`, puis ajoute `s[i]` et remets `espace_en_attente = False`.",
        starter: `def compresser_espaces(s):
    pass`,
        solution: `def compresser_espaces(s):
    res = ""
    espace_en_attente = False
    for i in range(len(s)):
        if s[i] == " ":
            if res != "":
                espace_en_attente = True
        else:
            if espace_en_attente:
                res = res + " "
                espace_en_attente = False
            res = res + s[i]
    return res

assert compresser_espaces("   bonjour   le   monde  ") == "bonjour le monde"
assert compresser_espaces("   ") == ""
assert compresser_espaces("python") == "python"`,
        explanation: "La variable d'état `espace_en_attente` gère automatiquement les 3 cas difficiles en un seul passage : espaces au début (ignorés car `res == \"\"`), espaces multiples au milieu (un seul ajouté avant le prochain mot) et espaces à la fin (jamais ajoutés)."
      }
    ]
  };

  S.CHAPTER_EXTRAS[4] = {
    methods: [
      {
        title: "Travailler en décalages relatifs avec `ord` et `chr`",
        body: "Ne retiens pas forcément `48`, `65`, `97` par cœur : écris **`ord(c) - ord('0')`** pour un chiffre, et **`ord(c) - ord('a')`** pour une position de lettre `0..25`. Pour revenir en caractère : **`chr(ord('a') + pos)`**."
      },
      {
        title: "Encadrer proprement les catégories ASCII",
        body: "Chiffre : `ord('0') <= ord(c) and ord(c) <= ord('9')`. Minuscule ASCII : `ord('a') <= ord(c) and ord(c) <= ord('z')`. Majuscule : `ord('A') <= ord(c) and ord(c) <= ord('Z')`."
      },
      {
        title: "Mémoriser les 3 seuils UTF-8 (en hexadécimal)",
        body: "1 octet : `< 0x80` (`128`, tout ASCII). 2 octets : `< 0x800` (`2048`, accents). 3 octets : `< 0x10000` (`65536`). 4 octets : `>= 0x10000` (émojis, etc.)."
      },
      {
        title: "Convertir un octet `0..255` en 2 chiffres hexadécimaux",
        body: "Utilise la table `hex_digits = \"0123456789ABCDEF\"` : le chiffre de poids fort est **`hex_digits[v // 16]`** et celui de poids faible est **`hex_digits[v % 16]`**."
      }
    ],
    pitfallsDetailed: [
      {
        trap: "Croire que `ord('3')` vaut `3` (au lieu de `51`).",
        fix: "La valeur numérique d'un caractère chiffre est **`ord(c) - ord('0')`**."
      },
      {
        trap: "Inverser `ord('A')` et `ord('a')` en passant de minuscule à majuscule.",
        fix: "`'A'` (`65`) est **avant** `'a'` (`97`) dans la table ASCII : minuscule → majuscule = `ord(c) - ord('a') + ord('A')`."
      },
      {
        trap: "Faire un décalage de César `ord(c) + d` sans modulo `26` (ce qui sort de l'alphabet vers `'{'` ou `'~'`).",
        fix: "Ramène dans `0..25` : **`(ord(c) - ord('a') + d) % 26`**, puis réajoute `ord('a')`."
      },
      {
        trap: "Oublier le zéro de tête en hexadécimal (ex. renvoyer `\"#F0A\"` au lieu de `\"#0F000A\"`).",
        fix: "Concatène toujours `d[v // 16] + d[v % 16]` : cela garantit exactement **2 caractères** même si `v < 16`."
      },
      {
        trap: "Penser que les lettres accentuées (`é`, `è`, `ç`) tiennent sur 1 octet en UTF-8.",
        fix: "Tout caractère de code `>= 128` est hors ASCII : les accents français occupent **2 octets** en UTF-8."
      }
    ],
    exercises: [
      {
        id: "ch4-ex1",
        title: "Convertir une chaîne entière en `int` (sans `int()`)",
        difficulty: "Facile",
        lintMode: "strict",
        statement: `Écris \`vers_entier(s)\` qui convertit une chaîne non vide représentant un entier positif ou négatif (ex. \`"4072"\` ou \`"-35"\`) en nombre entier, **sans utiliser \`int()\` ni slice**.
Exemples :
\`>>> vers_entier("4072")\` → \`4072\`
\`>>> vers_entier("-35")\` → \`-35\``,
        hint: "Regarde d'abord si `s[0] == \"-\"` : si oui, retiens `signe = -1` et démarre la boucle à `debut = 1`, sinon `signe = 1` et `debut = 0`. Accumule `res = res * 10 + (ord(s[i]) - ord(\"0\"))`.",
        starter: `def vers_entier(s):
    pass`,
        solution: `def vers_entier(s):
    debut = 0
    signe = 1
    if s[0] == "-":
        debut = 1
        signe = -1
    res = 0
    for i in range(debut, len(s)):
        chiffre = ord(s[i]) - ord("0")
        res = res * 10 + chiffre
    return signe * res

assert vers_entier("0") == 0
assert vers_entier("4072") == 4072
assert vers_entier("-35") == -35`,
        explanation: "Même schéma de Horner que pour le binaire au Chapitre 0, mais en base 10 ! Démarrer la boucle `for i in range(debut, len(s)):` évite tout slice `s[1:]`."
      },
      {
        id: "ch4-ex2",
        title: "Chiffrement de César sur les minuscules",
        difficulty: "Moyen",
        lintMode: "strict",
        statement: `Écris \`cesar_minuscules(s, decalage)\` qui décale uniquement les lettres minuscules ASCII (\`'a'\` à \`'z'\`) de \`decalage\` positions (cyclique modulo 26, fonctionne aussi pour \`decalage < 0\`) et laisse les autres caractères inchangés, **sans \`.islower()\`**.
Exemples :
\`>>> cesar_minuscules("az !", 2)\` → \`"cb !"\`
\`>>> cesar_minuscules("cb !", -2)\` → \`"az !"\``,
        hint: "Teste `ord(\"a\") <= code and code <= ord(\"z\")`. Si vrai, calcule `pos = (code - ord(\"a\") + decalage) % 26` puis `chr(ord(\"a\") + pos)`. En Python, `% 26` renvoie toujours un résultat dans `0..25` même pour un nombre négatif !",
        starter: `def cesar_minuscules(s, decalage):
    pass`,
        solution: `def cesar_minuscules(s, decalage):
    res = ""
    for i in range(len(s)):
        code = ord(s[i])
        if ord("a") <= code and code <= ord("z"):
            pos = (code - ord("a") + decalage) % 26
            res = res + chr(ord("a") + pos)
        else:
            res = res + s[i]
    return res

assert cesar_minuscules("az !", 2) == "cb !"
assert cesar_minuscules("cb !", -2) == "az !"
assert cesar_minuscules("XYZ", 5) == "XYZ"`,
        explanation: "Comme l'opérateur `%` en Python suit le signe du diviseur (`26 > 0`), `(-2) % 26 == 24`, ce qui permet de déchiffrer directement avec `-decalage` sans cas spécial !"
      },
      {
        id: "ch4-ex3",
        title: "Taille UTF-8 d'une chaîne & couleur hexadécimale",
        difficulty: "Classique examen",
        lintMode: "strict",
        statement: `1. Écris \`octets_utf8(s)\` qui renvoie le nombre total d'octets nécessaires pour encoder la chaîne \`s\` en UTF-8 (seuils : \`< 128\` → 1, \`< 2048\` → 2, \`< 65536\` → 3, sinon 4).
2. Écris \`couleur_hexa(r, g, b)\` qui convertit trois entiers \`0..255\` en chaîne hexadécimale \`"#RRGGBB"\` sans \`hex()\`.
Exemples :
\`>>> octets_utf8("éàA")\` → \`5\`
\`>>> couleur_hexa(15, 0, 255)\` → \`"#0F00FF"\``,
        hint: "Fais une fonction auxiliaire `octet_hexa(v)` utilisant `d = \"0123456789ABCDEF\"` et renvoyant `d[v // 16] + d[v % 16]`.",
        starter: `def octets_utf8(s):
    pass

def couleur_hexa(r, g, b):
    pass`,
        solution: `def octets_utf8(s):
    total = 0
    for i in range(len(s)):
        code = ord(s[i])
        if code < 128:
            total = total + 1
        elif code < 2048:
            total = total + 2
        elif code < 65536:
            total = total + 3
        else:
            total = total + 4
    return total

def octet_hexa(v):
    d = "0123456789ABCDEF"
    return d[v // 16] + d[v % 16]

def couleur_hexa(r, g, b):
    return "#" + octet_hexa(r) + octet_hexa(g) + octet_hexa(b)

assert octets_utf8("éàA") == 5
assert couleur_hexa(15, 0, 255) == "#0F00FF"`,
        explanation: "Deux grands classiques de fin de Partiel réunis : `\"éàA\"` compte `2 + 2 + 1 = 5` octets (et non 3 !), et `octet_hexa(v)` garantit le zéro de tête pour `15 → \"0F\"` et `0 → \"00\"`."
      }
    ]
  };
})();

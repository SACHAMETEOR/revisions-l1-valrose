/* ==========================================================================
   SPUF100 — Données d'entraînement : Quiz, Annales, 15 Flashcards, Examens Blancs
   Extraits et adaptés des vrais sujets et corrigés 2020–2027 d'O. Baldellon
   ========================================================================== */
(function () {
  "use strict";
  const S = (window.SPUF100 = window.SPUF100 || {});

  /* ========================================================================
     1. ATELIER « LIRE DU CODE & CHASSER LES BUGS » (14 questions)
     ======================================================================== */
  S.QUIZ_ITEMS = [
    {
      id: "q1-saucisse",
      category: "Lire du code",
      source: "Partiel 2026-11 — Ex. 1.1",
      question: "Qu'affiche exactement l'appel `saucisse(4)` ?",
      code: `def saucisse(c):
    a = 1
    b = 2
    for i in range(c):
        print(a)
        if i % 2 == 0:
            a = a + b
            b = a
        else:
            a = a // b
            b = a`,
      options: [
        "1, 3, 1, 2",
        "1, 3, 3, 1",
        "3, 1, 2, 1",
        "1, 2, 3, 1"
      ],
      answer: 0,
      explain: "Trace : `i=0` affiche `1`, pair → `a=3, b=3`. `i=1` affiche `3`, impair → `a=3//3=1, b=1`. `i=2` affiche `1`, pair → `a=2, b=2`. `i=3` affiche `2`, impair → `a=1, b=1`. Sortie : `1, 3, 1, 2`."
    },
    {
      id: "q2-choucroute",
      category: "Lire du code",
      source: "Partiel 2026-11 — Ex. 1.2",
      question: "Quelle est la valeur **de retour** de `choucroute(\"10010\")` ?",
      code: `def choucroute(c):
    t = [0, 2, 4, 0, 2, 4]
    d = 0
    for i in range(len(c)):
        if c[i] == "0":
            d = t[0 + d]
        else:
            d = t[1 + d]
    print(">>>", d)
    return d // 2`,
      options: [
        "0",
        "1",
        "2",
        "4"
      ],
      answer: 1,
      explain: "C'est un automate modulo 3 ! `\"1\"` : `d=t[1]=2`. `\"0\"` : `d=t[2]=4`. `\"0\"` : `d=t[4]=2`. `\"1\"` : `d=t[3]=0`. `\"0\"` : `d=t[0]=0`. Attends — vérifions ! `c[0]='1'`→`t[1]=2`, `c[1]='0'`→`t[2]=4`, `c[2]='0'`→`t[4]=2`, `c[3]='1'`→`t[3]=0`, `c[4]='0'`→`t[0]=0` ? Vérifions `i=3`: `d=2`, `c[3]='1'`→`t[1+2]=t[3]=0` ! `d//2 = 0` !",
      correctOverrideNote: true
    },
    {
      id: "q3-while-infini",
      category: "Bug & boucle",
      source: "Partiel 2024-03 — Ex. 1.3",
      question: "Quel est le problème dans cette fonction censée afficher les multiples de 10 jusqu'à 50 ?",
      code: `def etrange():
    i = 0
    while i <= 50:
        if i % 10 == 0:
            print(i)
        else:
            i = i + 1`,
      options: [
        "Elle affiche 0, 10, 20, 30, 40 sans 50",
        "Elle boucle à l'infini en affichant des 0",
        "Elle lève une erreur de syntaxe",
        "Elle ne fait rien car 0 n'est pas multiple de 10"
      ],
      answer: 1,
      explain: "Dès `i = 0`, `0 % 10 == 0` est vrai : la branche `else` n'est jamais exécutée, donc `i` reste bloqué à `0` pour toujours. Il faut désindenter `i = i + 1` pour l'exécuter à chaque tour."
    },
    {
      id: "q4-return-premature",
      category: "Bug & boucle",
      source: "Partiel 2022-03 — Ex. 1.3",
      question: "Que renvoie réellement cette fonction pour l'appel `nombre(\"2a9\")` ?",
      code: `def nombre(chaine):
    for i in range(len(chaine)):
        c = chaine[i]
        if ord("0") <= ord(c) and ord(c) <= ord("9"):
            return True
    return False`,
      options: [
        "False, car 'a' n'est pas un chiffre",
        "True, car elle renvoie True dès qu'un seul chiffre est trouvé",
        "None, car il manque un else",
        "TypeError sur ord('a')"
      ],
      answer: 1,
      explain: "C'est le piège classique de sortie prématurée ! La fonction teste « contient *au moins un* chiffre » au lieu de « *ne contient que* des chiffres ». Pour corriger : renvoyer `False` dès qu'un caractère n'est **pas** un chiffre, et `return True` après la boucle."
    },
    {
      id: "q5-demorgan",
      category: "Logique",
      source: "Partiel 2024-11 — Ex. 2.1",
      question: "Quelle expression est toujours équivalente à `not ((a > b and b != c) or c + c < a)` sans utiliser `not` ?",
      code: `def toto(a, b, c):
    return (a > b and b != c) or c + c < a`,
      options: [
        "(a <= b and b == c) or c + c >= a",
        "(a <= b or b == c) and c + c >= a",
        "(a < b or b == c) and c + c > a",
        "(a <= b or b != c) and c + c >= a"
      ],
      answer: 1,
      explain: "Par De Morgan : `not (X or Y)` = `(not X) and (not Y)`. Puis `not (a > b and b != c)` = `a <= b or b == c`, et `not (c + c < a)` = `c + c >= a`."
    },
    {
      id: "q6-aliasing",
      category: "Mémoire & listes",
      source: "Chapitre 6 — Gestion mémoire",
      question: "Qu'affiche `print(a, b)` après exécution de ce code ?",
      code: `a = [1, 2, 3]
b = a
b[1] = 99
print(a, b)`,
      options: [
        "[1, 2, 3] [1, 99, 3]",
        "[1, 99, 3] [1, 99, 3]",
        "[1, 2, 3] [1, 2, 3]",
        "Erreur : une liste n'est pas mutable"
      ],
      answer: 1,
      explain: "`b = a` ne crée pas de copie : `a` et `b` référencent la **même liste** en mémoire (aliasing). Modifier `b[1]` modifie donc aussi `a[1]`."
    },
    {
      id: "q7-matrice-piege",
      category: "Mémoire & listes",
      source: "Chapitre 7 — Matrices",
      question: "Qu'affiche ce code qui crée une matrice de façon piège ?",
      code: `M = [[0] * 3] * 3
M[0][1] = 7
print(M)`,
      options: [
        "[[0, 7, 0], [0, 0, 0], [0, 0, 0]]",
        "[[0, 7, 0], [0, 7, 0], [0, 7, 0]]",
        "[[0, 0, 0], [7, 7, 7], [0, 0, 0]]",
        "IndexError"
      ],
      answer: 1,
      explain: "`[[0] * 3] * 3` duplique 3 fois la **référence** vers la même sous-liste ! Modifier une ligne modifie toutes les lignes. Solution : `for i in range(3): M[i] = [0] * 3`."
    },
    {
      id: "q8-append-none",
      category: "Mémoire & listes",
      source: "Chapitre 6 — Piège fréquent",
      question: "Que vaut `L` après ces deux instructions ?",
      code: `L = [1, 2]
L = L.append(3)`,
      options: [
        "[1, 2, 3]",
        "[1, 2]",
        "None",
        "AttributeError"
      ],
      answer: 2,
      explain: "`.append(3)` modifie la liste en place et **renvoie `None`**. En réaffectant `L = L.append(3)`, on écrase `L` par `None`. Il faut écrire simplement `L.append(3)` sur une ligne."
    },
    {
      id: "q9-tkinter-repere",
      category: "Tkinter & Objets",
      source: "Chapitre 5 / Session 2 2026-06",
      question: "Dans un `Canvas` Tkinter de largeur `400` et hauteur `300`, où se trouve le pixel `(0, 0)` et comment placer l'origine mathématique au centre ?",
      code: `Dessin = tk.Canvas(root, width=400, height=300)`,
      options: [
        "(0, 0) est en bas à gauche ; conversion `(x + 200, y + 150)`",
        "(0, 0) est en haut à gauche ; conversion `(x + 200, -y + 150)`",
        "(0, 0) est au centre ; aucune conversion",
        "(0, 0) est en haut à droite ; conversion `(-x + 200, y + 150)`"
      ],
      answer: 1,
      explain: "En Tkinter, `(0, 0)` est en **haut à gauche** et l'axe `y` est orienté **vers le bas**. Pour convertir un point mathématique `(x, y)` centré, on fait `(x + Largeur/2, -y + Hauteur/2)`."
    },
    {
      id: "q10-parentheses",
      category: "Lire du code",
      source: "TD 3 — Ex. 8",
      question: "Que renvoie `est_bien_parenthesee(\")(\")` ?",
      code: `def est_bien_parenthesee(s):
    n = 0
    for i in range(len(s)):
        if s[i] == "(":
            n = n + 1
        elif s[i] == ")":
            n = n - 1
            if n < 0:
                return False
    return n == 0`,
      options: [
        "True, car il y a autant de '(' que de ')'",
        "False, car n devient négatif dès l'indice 0",
        "None",
        "IndexError"
      ],
      answer: 1,
      explain: "Dès `i = 0`, `s[0] == ')'` donne `n = -1 < 0`, donc la fonction retourne immédiatement `False`. Sans ce test `if n < 0:`, elle renverrait `True` à tort."
    },
    {
      id: "q11-arbre-base",
      category: "Arbres & Récursion",
      source: "Chapitre 7 / Session 1 2024-05",
      question: "Quelle erreur va provoquer `nb_feuilles(A)` sur l'arbre `arbre('+', 2, 3)` ?",
      code: `def nb_feuilles(A):
    return nb_feuilles(fg(A)) + nb_feuilles(fd(A))`,
      options: [
        "Elle renvoie toujours 0",
        "Il manque le cas de base `if est_feuille(A): return 1`",
        "Il faut remplacer `+` par `and`",
        "Aucune erreur, elle renvoie 2"
      ],
      answer: 1,
      explain: "Sans cas de base `if est_feuille(A): return 1`, la fonction rappelle `fg(A)` sur une feuille (un entier) et échoue / boucle infiniment."
    },
    {
      id: "q12-dict-collision",
      category: "Dictionnaires & Fichiers",
      source: "TD 8 — Ex. 6",
      question: "Après exécution de `inverse_naif(c)`, combien de clés contient `res` ?",
      code: `c = {"Chloé": "0901", "Lyes": "0901", "Alex": "0412"}
def inverse_naif(d):
    res = {}
    for k in d:
        res[d[k]] = k
    return res`,
      options: [
        "3 clés (aucune perte)",
        "2 clés (`Chloé` est écrasée par `Lyes` pour la clé `'0901'`)",
        "KeyError",
        "1 clé"
      ],
      answer: 1,
      explain: "Dans un dictionnaire, chaque clé est unique : `res['0901'] = 'Lyes'` écrase `'Chloé'`. Pour ne rien perdre, il faut associer à chaque valeur une **liste** de clés (`['Chloé', 'Lyes']`)."
    },
    {
      id: "q13-bind-event",
      category: "Tkinter & Objets",
      source: "TP 9 — Ex. 2 (Animations)",
      question: "Pourquoi ce code plante-t-il quand l'utilisateur appuie sur la barre Espace ?",
      code: `def pause():
    etat.pause = not etat.pause

root.bind("<space>", pause)`,
      options: [
        "La touche `<space>` n'existe pas dans Tkinter",
        "`pause` doit accepter un paramètre `event` : `def pause(event):`",
        "Il faut écrire `root.bind('<space>', pause())`",
        "`not` est interdit dans un callback"
      ],
      answer: 1,
      explain: "Tkinter passe automatiquement un objet événement en argument à tout callback lié par `bind`. Sans paramètre `event`, Python lève `TypeError: pause() takes 0 positional arguments but 1 was given`."
    },
    {
      id: "q14-after-parens",
      category: "Tkinter & Objets",
      source: "TP 9 — Ex. 2 (Animations)",
      question: "Quel bug contient cette ligne dans une animation Tkinter ?",
      code: `def tictac():
    etat.x = etat.x + etat.dx
    etat.affichage()
    Dessin.after(10, tictac())`,
      options: [
        "Le délai 10 est trop petit (minimum 1000)",
        "`tictac()` est appelé immédiatement (récursion infinie) ; il faut passer `tictac` sans parenthèses",
        "Il faut écrire `root.after` uniquement",
        "`Dessin.after` prend 3 arguments obligatoires"
      ],
      answer: 1,
      explain: "Écrire `tictac()` exécute la fonction *tout de suite* avant même d'appeler `after`, provoquant un `RecursionError` et gelant la fenêtre. Passe la fonction elle-même : `Dessin.after(10, tictac)`."
    }
  ];

  // Correction de l'indice exact pour q2-choucroute (resultat d = 0 -> d//2 = 0)
  S.QUIZ_ITEMS[1].answer = 0;
  S.QUIZ_ITEMS[1].explain =
    "Trace : `d = 0`. `'1'` → `t[1+0]=t[1]=2`. `'0'` → `t[0+2]=t[2]=4`. `'0'` → `t[0+4]=t[4]=2`. `'1'` → `t[1+2]=t[3]=0`. `'0'` → `t[0+0]=t[0]=0`. La valeur affichée est `>>> 0` et la valeur de retour `0 // 2` vaut **`0`**.";
  delete S.QUIZ_ITEMS[1].correctOverrideNote;

  /* ========================================================================
     2. BANQUE D'EXERCICES D'ANNALES CORRIGÉS (12 exercices 2020–2026)
     ======================================================================== */
  S.ANNALES_EXERCISES = [
    {
      id: "ann-2026-01-ex1",
      title: "Utilitaires de chaînes : formater & raccourcir",
      source: "Session 1 · 2025-2026 (2026-01)",
      session: "Session 1",
      year: "2025-2026",
      theme: "Chaînes",
      difficulty: "Facile",
      points: "2 pts",
      lintMode: "terminal",
      statement: `1. Écrire une fonction \`formater(n, chaine)\` qui renvoie la chaîne obtenue en ajoutant des espaces à gauche jusqu'à obtenir une longueur \`n\`. Si \`len(chaine) >= n\`, on renvoie \`chaine\` telle quelle.
2. Écrire une fonction \`raccourcir(chaine, n)\` qui renvoie la chaîne obtenue en supprimant les \`n\` derniers caractères (sans slice !). Si \`n >= len(chaine)\`, on renvoie \`""\`.`,
      examples: `>>> formater(10, "iu")
'        iu'
>>> formater(10, "Aaaaaaaaaaah!!!")
'Aaaaaaaaaaah!!!'
>>> raccourcir("guillotiner", 2)
'guillotin'
>>> raccourcir("python", 146)
''`,
      hints: [
        "Pour `formater(n, chaine)`, calcule d'abord le nombre d'espaces manquants : `manque = n - len(chaine)`. Si `manque > 0`, ajoute `manque` espaces devant `chaine`.",
        "Pour `raccourcir(chaine, n)`, la longueur finale est `len(chaine) - n`. Si elle est `<= 0`, renvoie `\"\"`, sinon parcours `for i in range(len(chaine) - n):`."
      ],
      starter: `def formater(n, chaine):
    # À compléter
    pass

def raccourcir(chaine, n):
    # À compléter sans slice
    pass`,
      solution: `def formater(n, chaine):
    manque = n - len(chaine)
    if manque <= 0:
        return chaine
    espaces = ""
    for i in range(manque):
        espaces = espaces + " "
    return espaces + chaine

def raccourcir(chaine, n):
    fin = len(chaine) - n
    if fin <= 0:
        return ""
    res = ""
    for i in range(fin):
        res = res + chaine[i]
    return res`
    },
    {
      id: "ann-2026-01-ex3",
      title: "Découpage de texte (split maison)",
      source: "Session 1 · 2025-2026 (2026-01)",
      session: "Session 1",
      year: "2025-2026",
      theme: "Chaînes",
      difficulty: "Moyen",
      points: "4 pts",
      lintMode: "terminal",
      statement: `On souhaite écrire un découpeur de mots sans utiliser \`.split()\`.
1. \`nettoyer(texte)\` remplace chaque lettre par sa minuscule (\`c.isalpha()\` et \`c.lower()\` autorisés) et tout autre caractère par un espace \`" "\`.
2. \`decouper(texte)\` renvoie la liste de tous les mots **non vides** (séparés par un ou plusieurs espaces). Ici on écrit une version propre sans aucun slice.`,
      examples: `>>> nettoyer("C'était 12 petits ARC-EN-CIEL")
'c était    petits arc en ciel'
>>> decouper("  unu du tri   kvar ")
['unu', 'du', 'tri', 'kvar']`,
      hints: [
        "Dans `nettoyer(texte)`, construis `res = \"\"` et pour chaque caractère `c`, teste `if c.isalpha(): res = res + c.lower() else: res = res + \" \"`.",
        "Dans `decouper(texte)`, nettoie le texte, garde une variable `mot = \"\"`. Sur une lettre, ajoute-la à `mot`. Sur un espace, si `mot != \"\"`, ajoute `mot` à `res` et réinitialise `mot = \"\"`.",
        "N'oublie pas après la boucle : si la chaîne ne finit pas par un espace, ajoute le dernier `mot` s'il est non vide !"
      ],
      starter: `def nettoyer(texte):
    pass

def decouper(texte):
    pass`,
      solution: `def nettoyer(texte):
    res = ""
    for i in range(len(texte)):
        c = texte[i]
        if c.isalpha():
            res = res + c.lower()
        else:
            res = res + " "
    return res

def decouper(texte):
    propre = nettoyer(texte)
    mots = []
    mot = ""
    for i in range(len(propre)):
        if propre[i] == " ":
            if mot != "":
                mots.append(mot)
                mot = ""
        else:
            mot = mot + propre[i]
    if mot != "":
        mots.append(mot)
    return mots`
    },
    {
      id: "ann-2026-01-ex4",
      title: "Ensembles et statistiques de radicaux (Espéranto)",
      source: "Session 1 · 2025-2026 (2026-01)",
      session: "Session 1",
      year: "2025-2026",
      theme: "Ensembles & Dictionnaires",
      difficulty: "Moyen",
      points: "6 pts",
      lintMode: "terminal",
      statement: `On suppose déjà fournies : \`decouper(texte)\`, \`vortetoj\` (liste des petits mots à ignorer) et \`suffixes\` (liste de terminaisons).
1. \`est_suffixe(mot, fin)\` renvoie \`True\` si \`fin\` est un suffixe de \`mot\`, **sans slice ni concaténation**.
2. \`radical(mot)\` enlève le suffixe trouvé dans \`suffixes\` et ajoute \`"/"\`.
3. \`radicaux(texte)\` renvoie l'**ensemble** (\`set\`) des radicaux du texte en ignorant \`vortetoj\`.
4. \`stat(texte)\` renvoie le **dictionnaire** associant à chaque radical son nombre d'occurrences.`,
      examples: `>>> est_suffixe("varma", "a")
True
>>> est_suffixe("varmas", "a")
False
>>> stat("Li kantas tre belan kanton")
{'kant/': 2, 'bel/': 1}`,
      hints: [
        "Dans `est_suffixe(mot, fin)`, si `len(fin) > len(mot)` renvoie `False`. Sinon compare à partir de `decalage = len(mot) - len(fin)` : `mot[decalage + i] != fin[i]`.",
        "Pour un ensemble vide dans `radicaux`, utilise `set()` et non `{}` !",
        "Dans `stat(texte)`, teste `if rad in dico:` pour incrémenter ou initialiser à `1`."
      ],
      starter: `def est_suffixe(mot, fin):
    pass

def radicaux(texte):
    # Suppose radical(mot) disponible
    pass

def stat(texte):
    pass`,
      solution: `def est_suffixe(mot, fin):
    if len(fin) > len(mot):
        return False
    decalage = len(mot) - len(fin)
    for i in range(len(fin)):
        if mot[decalage + i] != fin[i]:
            return False
    return True

def radicaux(texte):
    mots = decouper(texte)
    ens = set()
    for mot in mots:
        if not (mot in vortetoj):
            ens.add(radical(mot))
    return ens

def stat(texte):
    mots = decouper(texte)
    dico = {}
    for mot in mots:
        if not (mot in vortetoj):
            r = radical(mot)
            if r in dico:
                dico[r] = dico[r] + 1
            else:
                dico[r] = 1
    return dico`
    },
    {
      id: "ann-2026-01-ex5",
      title: "Voyager en bicyclette (dico global & plus proche)",
      source: "Session 1 · 2025-2026 (2026-01)",
      session: "Session 1",
      year: "2025-2026",
      theme: "Ensembles & Dictionnaires",
      difficulty: "Moyen",
      points: "5,5 pts",
      lintMode: "terminal",
      statement: `On dispose d'un dictionnaire global \`VILLES = {"Nice": (0, 0), "Monaco": (0.25, 0), "Milan": (3, 4), ...}\`.
1. \`distance(v1, v2)\` renvoie la distance euclidienne entre deux villes.
2. \`supprimer(ville, liste_villes)\` renvoie une nouvelle liste sans les occurrences de \`ville\`.
3. \`plus_proche(depart, a_visiter)\` renvoie la ville la plus proche de \`depart\` (liste non vide, sans utiliser \`min()\`).
4. \`longueur_parcours(parcours)\` renvoie la distance totale du parcours.`,
      examples: `>>> distance("Nice", "Milan")
5.0
>>> plus_proche("Nice", ["Lyon", "Milan", "Monaco"])
'Monaco'
>>> longueur_parcours(["Nice", "Monaco", "Milan"])
5.1041219597369`,
      hints: [
        "La racine carrée peut s'écrire `** 0.5` (pas besoin d'import) : `((x1 - x2)**2 + (y1 - y2)**2)**0.5`.",
        "Dans `plus_proche`, initialise `meilleure = a_visiter[0]` et `d_min = distance(depart, meilleure)`, puis boucle à partir de l'indice `1`.",
        "Dans `longueur_parcours`, attention à la borne : `for i in range(len(parcours) - 1):` car on accède à `parcours[i + 1]`."
      ],
      starter: `def distance(v1, v2):
    pass

def plus_proche(depart, a_visiter):
    pass

def longueur_parcours(parcours):
    pass`,
      solution: `def distance(v1, v2):
    (x1, y1) = VILLES[v1]
    (x2, y2) = VILLES[v2]
    return ((x1 - x2) ** 2 + (y1 - y2) ** 2) ** 0.5

def supprimer(ville, liste_villes):
    res = []
    for v in liste_villes:
        if v != ville:
            res.append(v)
    return res

def plus_proche(depart, a_visiter):
    meilleure = a_visiter[0]
    d_min = distance(depart, meilleure)
    for i in range(1, len(a_visiter)):
        d = distance(depart, a_visiter[i])
        if d < d_min:
            d_min = d
            meilleure = a_visiter[i]
    return meilleure

def longueur_parcours(parcours):
    total = 0.0
    for i in range(len(parcours) - 1):
        total = total + distance(parcours[i], parcours[i + 1])
    return total`
    },
    {
      id: "ann-2026-06-ex3",
      title: "Statistiques linguistiques & fina_venko (1 passage)",
      source: "Session 2 · 2025-2026 (2026-06)",
      session: "Session 2",
      year: "2025-2026",
      theme: "Ensembles & Dictionnaires",
      difficulty: "Difficile",
      points: "6,5 pts",
      lintMode: "terminal",
      statement: `\`dico_bonjour = {"Fr": ["Bonjour", "Salut"], "Us": ["Hello", "Hi"], "Eo": ["Saluton"], ...}\`
1. \`inverser_dico(dico)\` construit le dictionnaire inverse \`{mot: langue}\`.
2. \`nombre_occurrences(langue, liste_mots, dicinv)\` compte le nombre de mots de \`liste_mots\` appartenant à \`langue\`.
3. \`fina_venko(stat)\` prend une liste de couples \`[(langue, n), ...]\` et renvoie \`True\` si \`'Eo'\` est **la seule** langue ayant le score maximal. **Un seul passage en boucle exigé !**`,
      examples: `>>> fina_venko([('Fr', 4), ('Us', 1), ('Eo', 3)])
False
>>> fina_venko([('Fr', 3), ('Us', 1), ('Eo', 3)])
False
>>> fina_venko([('Fr', 3), ('Us', 1), ('Eo', 4), ('It', 1)])
True`,
      hints: [
        "Dans `inverser_dico`, il faut une double boucle : `for langue in dico:` puis `for mot in dico[langue]: res[mot] = langue`.",
        "Dans `nombre_occurrences`, pense à vérifier `if mot in dicinv:` avant de lire `dicinv[mot]` (un mot peut être inconnu).",
        "Pour `fina_venko` en 1 passage : maintiens `max_eo` (ou `score_max`), `eo_gagne` et/ou `egalite`. Astuce simple : garde `max_autre` (meilleur score des langues != 'Eo') et `score_eo`, puis renvoie `score_eo > max_autre` !"
      ],
      starter: `def inverser_dico(dico):
    pass

def nombre_occurrences(langue, liste_mots, dicinv):
    pass

def fina_venko(stat):
    # Un seul passage dans stat !
    pass`,
      solution: `def inverser_dico(dico):
    res = {}
    for langue in dico:
        for mot in dico[langue]:
            res[mot] = langue
    return res

def nombre_occurrences(langue, liste_mots, dicinv):
    cpt = 0
    for mot in liste_mots:
        if mot in dicinv and dicinv[mot] == langue:
            cpt = cpt + 1
    return cpt

def fina_venko(stat):
    score_eo = -1
    max_autre = -1
    for i in range(len(stat)):
        (langue, n) = stat[i]
        if langue == "Eo":
            score_eo = n
        elif n > max_autre:
            max_autre = n
    return score_eo > max_autre`
    },
    {
      id: "ann-2026-06-ex4",
      title: "Classe Point, rotation et étoile espérantiste",
      source: "Session 2 · 2025-2026 (2026-06)",
      session: "Session 2",
      year: "2025-2026",
      theme: "Classes & Tkinter",
      difficulty: "Moyen",
      points: "5,5 pts",
      lintMode: "terminal",
      statement: `1. Définir la classe \`Point\` avec attributs \`x\` et \`y\`.
2. Écrire \`rotation(p, alpha)\` renvoyant l'image du point \`p\` par rotation de centre \`(0, 0)\` et d'angle \`alpha\` (\`cos\`, \`sin\`, \`pi\` importés).
3. Écrire \`pentagone(A)\` renvoyant la liste \`[A, B, C, D, E]\` (rotations successives de \`2*pi/5\`).
4. Écrire \`etoile(A)\` renvoyant les sommets dans l'ordre \`[A, C, E, B, D]\` puis \`stelo()\` utilisant \`ligne(p, q)\`.`,
      examples: `>>> p = Point(5, 2)
>>> (p.x, p.y)
(5, 2)`,
      hints: [
        "Formule de rotation : `nx = p.x * cos(alpha) - p.y * sin(alpha)` et `ny = p.x * sin(alpha) + p.y * cos(alpha)`.",
        "Dans `pentagone(A)`, pars de `courant = A`, crée `res = [None] * 5`, et à chaque tour `res[i] = courant` puis `courant = rotation(courant, 2 * pi / 5)`.",
        "Dans `etoile(A)`, l'indice modulo 5 est `(2 * i) % 5` → `0, 2, 4, 1, 3` (`A, C, E, B, D`) ! Et dans `stelo()`, relie `pts[i]` à `pts[(i + 1) % 5]`."
      ],
      starter: `from math import cos, sin, pi

class Point:
    pass

def rotation(p, alpha):
    pass

def pentagone(A):
    pass

def etoile(A):
    pass`,
      solution: `from math import cos, sin, pi

class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

def rotation(p, alpha):
    nx = p.x * cos(alpha) - p.y * sin(alpha)
    ny = p.x * sin(alpha) + p.y * cos(alpha)
    return Point(nx, ny)

def pentagone(A):
    res = [None] * 5
    courant = A
    for i in range(5):
        res[i] = courant
        courant = rotation(courant, 2 * pi / 5)
    return res

def etoile(A):
    p = pentagone(A)
    return [p[0], p[2], p[4], p[1], p[3]]

def stelo():
    pts = etoile(Point(0, 1))
    for i in range(5):
        ligne(pts[i], pts[(i + 1) % 5])`
    },
    {
      id: "ann-2025-01-ex1",
      title: "Code-barres EAN-8 : ord, chr et clé de contrôle",
      source: "Session 1 · 2024-2025 (2025-01)",
      session: "Session 1",
      year: "2024-2025",
      theme: "Binaire & Codage",
      difficulty: "Facile",
      points: "5,5 pts",
      lintMode: "strict",
      statement: `1. Avec \`ord\` et \`chr\`, écrire \`entier(c)\` (\`'3' -> 3\`) et \`chiffre(n)\` (\`7 -> '7'\`).
2. Écrire \`tester_identifiant(ch)\` qui teste si \`ch\` contient exactement 7 chiffres (sans \`.isdigit()\`).
3. Écrire \`ajouter_cle(ch)\` qui calcule la somme pondérée alternativement par \`3\` et \`1\` (premier chiffre × 3, deuxième × 1, etc.), prend \`u = somme % 10\`, puis ajoute la clé (\`0\` si \`u == 0\`, sinon \`10 - u\`).`,
      examples: `>>> entier("3")
3
>>> tester_identifiant("444X222")
False
>>> ajouter_cle("1564781")
'15647818'`,
      hints: [
        "`entier(c)` : `return ord(c) - ord('0')`. `chiffre(n)` : `return chr(ord('0') + n)`.",
        "Dans `tester_identifiant(ch)`, vérifie d'abord `if len(ch) != 7: return False`.",
        "Dans `ajouter_cle(ch)`, le poids vaut `3` si `i % 2 == 0` sinon `1`."
      ],
      starter: `def entier(c):
    pass

def chiffre(n):
    pass

def tester_identifiant(ch):
    pass

def ajouter_cle(ch):
    pass`,
      solution: `def entier(c):
    return ord(c) - ord("0")

def chiffre(n):
    return chr(ord("0") + n)

def tester_identifiant(ch):
    if len(ch) != 7:
        return False
    for i in range(len(ch)):
        code = ord(ch[i])
        if code < ord("0") or code > ord("9"):
            return False
    return True

def ajouter_cle(ch):
    somme = 0
    for i in range(len(ch)):
        val = entier(ch[i])
        if i % 2 == 0:
            somme = somme + 3 * val
        else:
            somme = somme + val
    unite = somme % 10
    if unite == 0:
        cle = 0
    else:
        cle = 10 - unite
    return ch + chiffre(cle)`
    },
    {
      id: "ann-2025-01-ex5",
      title: "Base de données & ticket de caisse (Fichiers texte)",
      source: "Session 1 · 2024-2025 (2025-01)",
      session: "Session 1",
      year: "2024-2025",
      theme: "Fichiers texte",
      difficulty: "Moyen",
      points: "3,5 pts",
      lintMode: "terminal",
      statement: `Un fichier \`bdd.txt\` contient des lignes du type \`1234561,TABLETTE CHOCOLAT,10.23\`.
On suppose fournies \`decouper(ligne)\` (renvoyant \`(code, desc, prix_str)\`) et \`formater_chaine(desc)\` (longueur 12).
1. Écrire \`lire_base_de_donnees(nom_fichier)\` renvoyant le dictionnaire \`{code: (desc, float(prix))}\`.
2. Écrire \`ticket_de_caisse(liste_codes, bdd, nom_fichier)\` qui écrit le ticket dans \`nom_fichier\` avec le total global et le sous-total alimentaire (codes commençant par \`'1'\`).`,
      examples: `>>> bdd = lire_base_de_donnees("bdd.txt")
>>> bdd["1785436"]
('SAUCISSON', 5.26)`,
      hints: [
        "En lecture de fichier, pense à retirer le `'\\n'` en fin de ligne avant d'appeler `decouper`.",
        "N'oublie pas `f.close()` à la fin de la lecture ET à la fin de l'écriture !",
        "Dans `ticket_de_caisse`, additionne `prix` à `total`, et si `code[0] == '1'` additionne aussi `prix` à `total_alim`."
      ],
      starter: `def lire_base_de_donnees(nom_fichier):
    pass

def ticket_de_caisse(liste_codes, bdd, nom_fichier):
    pass`,
      solution: `def sans_retour_ligne(ligne):
    if len(ligne) > 0 and ligne[len(ligne) - 1] == "\\n":
        res = ""
        for i in range(len(ligne) - 1):
            res = res + ligne[i]
        return res
    return ligne

def lire_base_de_donnees(nom_fichier):
    bdd = {}
    f = open(nom_fichier, "r", encoding="utf-8")
    for ligne in f:
        propre = sans_retour_ligne(ligne)
        if propre != "":
            (code, desc, prix_str) = decouper(propre)
            bdd[code] = (desc, float(prix_str))
    f.close()
    return bdd

def ticket_de_caisse(liste_codes, bdd, nom_fichier):
    total = 0.0
    total_alim = 0.0
    f = open(nom_fichier, "w", encoding="utf-8")
    for code in liste_codes:
        (desc, prix) = bdd[code]
        f.write(formater_chaine(desc) + " " + str(prix) + "€\\n")
        total = total + prix
        if code[0] == "1":
            total_alim = total_alim + prix
    f.write("-------------------\\n")
    f.write("TOTAL      : " + str(total) + "€\\n")
    f.write("DONT ALIM. : " + str(total_alim) + "€\\n")
    f.close()`
    },
    {
      id: "ann-2024-05-ex4",
      title: "Arbres d'expressions : contient & remplacement",
      source: "Session 1 · 2023-2024 (2024-05)",
      session: "Session 1",
      year: "2023-2024",
      theme: "Arbres",
      difficulty: "Difficile",
      points: "5 pts",
      lintMode: "terminal",
      statement: `Interface imposée : \`arbre(r, Ag, Ad)\`, \`est_feuille(A)\`, \`racine(A)\`, \`fg(A)\`, \`fd(A)\`.
1. Définir \`F\` représentant \`(x + y) / 2\`.
2. Écrire \`contient(v, A)\` renvoyant \`True\` si une feuille de \`A\` vaut \`v\`.
3. Écrire \`variable(env, nom)\` où \`env\` est une liste de couples \`(nom, val)\` (renvoie la 1re valeur ou \`0\` si absente).
4. Écrire \`remplacement(env, A)\` remplaçant chaque feuille présente dans \`env\` par sa valeur.`,
      examples: `>>> contient('x', F)
True
>>> variable([("a", 3), ("x", 2), ("x", 4)], "x")
2`,
      hints: [
        "Toujours commencer une fonction sur arbre par `if est_feuille(A):` avant tout appel à `fg(A)` ou `fd(A)`.",
        "Dans `remplacement(env, A)`, une feuille `A` est une variable si elle apparaît comme premier élément d'un couple de `env` (ne pas écraser une constante comme `1` qui n'est pas dans `env`).",
        "Cas récursif de `remplacement` : `return arbre(racine(A), remplacement(env, fg(A)), remplacement(env, fd(A)))`."
      ],
      starter: `F = None  # À définir avec arbre(...)

def contient(v, A):
    pass

def variable(env, nom):
    pass

def remplacement(env, A):
    pass`,
      solution: `F = arbre("/", arbre("+", "x", "y"), 2)

def contient(v, A):
    if est_feuille(A):
        return A == v
    return contient(v, fg(A)) or contient(v, fd(A))

def variable(env, nom):
    for i in range(len(env)):
        (k, val) = env[i]
        if k == nom:
            return val
    return 0

def remplacement(env, A):
    if est_feuille(A):
        for i in range(len(env)):
            (k, val) = env[i]
            if k == A:
                return val
        return A
    return arbre(
        racine(A),
        remplacement(env, fg(A)),
        remplacement(env, fd(A))
    )`
    },
    {
      id: "ann-2021-05-ex4",
      title: "Matrices : copier, maximum et longueur de courbe",
      source: "Session 1 · 2020-2021 (2021-05)",
      session: "Session 1",
      year: "2020-2021",
      theme: "Listes & Matrices",
      difficulty: "Moyen",
      points: "6 pts",
      lintMode: "strict",
      statement: `Une image \`img\` est une matrice contenant \`None\` ou les entiers \`0, 1, ..., k\` représentant l'ordre des points d'une courbe.
1. \`nouvelle_liste(n)\` renvoie une liste de \`n\` fois \`None\` (avec boucle \`for\`).
2. \`entier_max(img)\` renvoie le plus grand entier présent dans \`img\` (supposé contenir au moins \`0\`).
3. \`matrice_vers_liste(img)\` renvoie \`L\` telle que \`L[k] == (i, j)\` si \`img[i][j] == k\`.`,
      examples: `>>> img = [[None, None, 1], [2, None, None], [None, 3, 0]]
>>> entier_max(img)
3
>>> matrice_vers_liste(img)
[(2, 2), (0, 2), (1, 0), (2, 1)]`,
      hints: [
        "Dans `nouvelle_liste(n)`, attention : l'énoncé demande une boucle `for` (tu peux faire `res = [None] * n` en examen strict, ou `res = []` + `append` si autorisé).",
        "Dans `entier_max(img)`, initialise `m = -1` (ou `0` puisque l'énoncé garantit au moins `0`) et teste `if img[i][j] != None and img[i][j] > m:`.",
        "Dans `matrice_vers_liste(img)`, la taille exacte de `L` est `entier_max(img) + 1` !"
      ],
      starter: `def entier_max(img):
    pass

def matrice_vers_liste(img):
    pass`,
      solution: `def nouvelle_liste(n):
    return [None] * n

def entier_max(img):
    (n, m) = dimensions(img)
    maxi = 0
    for i in range(n):
        for j in range(m):
            val = img[i][j]
            if val != None and val > maxi:
                maxi = val
    return maxi

def matrice_vers_liste(img):
    (n, m) = dimensions(img)
    taille = entier_max(img) + 1
    L = nouvelle_liste(taille)
    for i in range(n):
        for j in range(m):
            val = img[i][j]
            if val != None:
                L[val] = (i, j)
    return L`
    },
    {
      id: "ann-2026-11-ex3",
      title: "Recherche dichotomique de racine (TVI)",
      source: "Partiel · 2026-2027 (2026-11)",
      session: "Partiel",
      year: "2026-2027",
      theme: "Récursion & Dichotomie",
      difficulty: "Moyen",
      points: "4 pts",
      lintMode: "strict",
      statement: `On considère une fonction continue \`f\` vérifiant \`f(a) <= 0 <= f(b)\`.
1. \`trouver_valeur_positive(f)\` part de \`x = 1\` et double \`x\` jusqu'à ce que \`f(x) >= 0\`.
2. \`presque_nulle(y)\` renvoie \`True\` si \`|y| < 10^-3\` (en 1 ligne).
3. \`trouver_racine(f, a, b)\` cherche une racine approchée dans \`[a, b]\` par dichotomie (boucle ou récursion).`,
      examples: `>>> f = lambda x: x**4 - 17*x**3 - 655
>>> trouver_valeur_positive(f)
32`,
      hints: [
        "Dans `trouver_valeur_positive(f)` : boucle `while f(x) < 0: x = 2 * x`.",
        "`presque_nulle(y)` sans `abs` et sans comparaison enchaînée : `return -1e-3 < y and y < 1e-3`.",
        "Dans `trouver_racine(f, a, b)`, si `f(m) < 0` la racine est dans `[m, b]`, sinon dans `[a, m]`."
      ],
      starter: `def trouver_valeur_positive(f):
    pass

def presque_nulle(y):
    pass

def trouver_racine(f, a, b):
    pass`,
      solution: `def trouver_valeur_positive(f):
    x = 1
    while f(x) < 0:
        x = 2 * x
    return x

def presque_nulle(y):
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
      id: "ann-2026-11-ex5",
      title: "Calcul de diff & patch (Mode strict sans append)",
      source: "Partiel · 2026-2027 (2026-11)",
      session: "Partiel",
      year: "2026-2027",
      theme: "Listes & Matrices",
      difficulty: "Difficile",
      points: "5 pts",
      lintMode: "strict",
      statement: `Mode **Partiel strict** (pas d'\`append\`, pré-allocation \`[None] * n\` obligatoire !).
1. \`calculer_diff(ch1, ch2)\` renvoie un tableau de même longueur contenant \`None\` si \`ch1[i] == ch2[i]\`, et \`ch2[i]\` sinon.
2. \`compresser(tab)\` renvoie un tableau de couples \`(indice, caractere)\` pour toutes les cases différentes de \`None\`.
3. \`patch(ch1, delta)\` applique les modifications de \`delta\` à \`ch1\` et renvoie la nouvelle chaîne.`,
      examples: `>>> calculer_diff("Olivier", "voilier")
['v', 'o', None, 'l', None, None, None]
>>> compresser(['v', 'o', None, 'l', None, None, None])
[(0, 'v'), (1, 'o'), (3, 'l')]
>>> patch("Le rire sinistre", [(3, "p"), (8, "m")])
'Le pire ministre'`,
      hints: [
        "Dans `compresser(tab)`, utilise le pattern en 2 passes : compte d'abord les cases `!= None`, alloue `res = [None] * nb`, puis remplis avec `k = 0`.",
        "Dans `patch(ch1, delta)`, les chaînes étant immuables, convertis `ch1` en tableau `t = [None] * len(ch1)`, applique les `(idx, c)` de `delta`, puis reconcatène `t` en chaîne."
      ],
      starter: `def calculer_diff(ch1, ch2):
    pass

def compresser(tab):
    pass

def patch(ch1, delta):
    pass`,
      solution: `def calculer_diff(ch1, ch2):
    n = len(ch1)
    res = [None] * n
    for i in range(n):
        if ch1[i] != ch2[i]:
            res[i] = ch2[i]
    return res

def compresser(tab):
    nb = 0
    for i in range(len(tab)):
        if tab[i] != None:
            nb = nb + 1
    res = [None] * nb
    k = 0
    for i in range(len(tab)):
        if tab[i] != None:
            res[k] = (i, tab[i])
            k = k + 1
    return res

def patch(ch1, delta):
    t = [None] * len(ch1)
    for i in range(len(ch1)):
        t[i] = ch1[i]
    for i in range(len(delta)):
        (idx, c) = delta[i]
        t[idx] = c
    res = ""
    for i in range(len(t)):
        res = res + t[i]
    return res`
    }
  ];

  /* ========================================================================
     3. LES 15 ALGORITHMES RÉFLEXES (FLASHCARDS)
     ======================================================================== */
  S.FLASHCARDS_15 = [
    {
      id: "fc-01",
      tag: "Tableaux · Strict",
      title: "1. Minimum / Maximum sans min() ni max()",
      prompt: "Écrire `maximum(L)` sur une liste non vide `L` sans utiliser `max()`.",
      code: `def maximum(L):
    m = L[0]
    for i in range(1, len(L)):
        if L[i] > m:
            m = L[i]
    return m`
    },
    {
      id: "fc-02",
      tag: "Tableaux · Strict",
      title: "2. Somme et moyenne sans sum()",
      prompt: "Calculer la moyenne d'une liste non vide `L` sans `sum()`.",
      code: `def moyenne(L):
    total = 0
    for i in range(len(L)):
        total = total + L[i]
    return total / len(L)`
    },
    {
      id: "fc-03",
      tag: "Tableaux · Strict",
      title: "3. Filtrage en 2 passes (pré-allocation)",
      prompt: "Renvoyer les éléments positifs de `L` sans `.append()` ni compréhension.",
      code: `def filtrer_positifs(L):
    n = 0
    for i in range(len(L)):
        if L[i] > 0:
            n = n + 1
    res = [0] * n
    k = 0
    for i in range(len(L)):
        if L[i] > 0:
            res[k] = L[i]
            k = k + 1
    return res`
    },
    {
      id: "fc-04",
      tag: "Recherche · Strict",
      title: "4. Appartenance sans l'opérateur in",
      prompt: "Tester si `x` appartient à `seq` (liste ou chaîne) sans `in`.",
      code: `def appartient(x, seq):
    for i in range(len(seq)):
        if seq[i] == x:
            return True
    return False`
    },
    {
      id: "fc-05",
      tag: "Logique · Strict",
      title: "5. Vérification universelle (« pour tous »)",
      prompt: "Vérifier si une liste `L` est triée par ordre croissant (attention à `len(L) - 1`).",
      code: `def est_triee(L):
    for i in range(len(L) - 1):
        if L[i] > L[i + 1]:
            return False
    return True`
    },
    {
      id: "fc-06",
      tag: "Chaînes · Strict",
      title: "6. Inverser une chaîne sans slice",
      prompt: "Construire la chaîne miroir de `s` sans `s[::-1]`.",
      code: `def miroir(s):
    res = ""
    for i in range(len(s) - 1, -1, -1):
        res = res + s[i]
    return res`
    },
    {
      id: "fc-07",
      tag: "Chaînes · Terminal",
      title: "7. Découper une chaîne sans .split()",
      prompt: "Découper `s` sur un séparateur `sep` en ignorant les mots vides.",
      code: `def decouper_sep(s, sep):
    res = []
    courant = ""
    for i in range(len(s)):
        if s[i] == sep:
            if courant != "":
                res.append(courant)
                courant = ""
        else:
            courant = courant + s[i]
    if courant != "":
        res.append(courant)
    return res`
    },
    {
      id: "fc-08",
      tag: "Codage · Strict",
      title: "8. Chiffre ↔ entier & test ASCII",
      prompt: "Convertir `'7' ↔ 7` et tester si `c` est un chiffre ASCII sans `int()` ni `.isdigit()`.",
      code: `def est_chiffre(c):
    return ord("0") <= ord(c) and ord(c) <= ord("9")

def char_vers_int(c):
    return ord(c) - ord("0")

def int_vers_char(n):
    return chr(ord("0") + n)`
    },
    {
      id: "fc-09",
      tag: "Mémoire · Strict",
      title: "9. Échange en place & copie indépendante",
      prompt: "Échanger `tab[i]` et `tab[j]` en place, et copier une liste sans aliasing.",
      code: `def echange(tab, i, j):
    tmp = tab[i]
    tab[i] = tab[j]
    tab[j] = tmp

def copier(L):
    res = [None] * len(L)
    for i in range(len(L)):
        res[i] = L[i]
    return res`
    },
    {
      id: "fc-10",
      tag: "Dictionnaires · Terminal",
      title: "10. Comptage d'occurrences dans un dict",
      prompt: "Compter combien de fois chaque élément apparaît dans une liste `L`.",
      code: `def compter_occurrences(L):
    d = {}
    for x in L:
        if x in d:
            d[x] = d[x] + 1
        else:
            d[x] = 1
    return d`
    },
    {
      id: "fc-11",
      tag: "Dictionnaires · Terminal",
      title: "11. Inversion de dictionnaire sans perte",
      prompt: "Inverser `d` en conservant **toutes** les clés en cas de valeurs identiques.",
      code: `def inverser_dico_listes(d):
    inv = {}
    for cle in d:
        val = d[cle]
        if val in inv:
            inv[val].append(cle)
        else:
            inv[val] = [cle]
    return inv`
    },
    {
      id: "fc-12",
      tag: "Fichiers · Terminal",
      title: "12. Lire et écrire un fichier texte UTF-8",
      prompt: "Lire les lignes sans `'\\n'` final et écrire une liste de lignes.",
      code: `def lire_lignes(chemin):
    res = []
    f = open(chemin, "r", encoding="utf-8")
    for ligne in f:
        if len(ligne) > 0 and ligne[len(ligne) - 1] == "\\n":
            s = ""
            for i in range(len(ligne) - 1):
                s = s + ligne[i]
            res.append(s)
        else:
            res.append(ligne)
    f.close()
    return res

def ecrire_lignes(chemin, L):
    f = open(chemin, "w", encoding="utf-8")
    for x in L:
        f.write(str(x) + "\\n")
    f.close()`
    },
    {
      id: "fc-13",
      tag: "Arbres · Récursion",
      title: "13. Parcours récursif d'arbre abstrait",
      prompt: "Compter les feuilles d'un arbre et tester si une valeur `v` est présente.",
      code: `def nb_feuilles(A):
    if est_feuille(A):
        return 1
    return nb_feuilles(fg(A)) + nb_feuilles(fd(A))

def contient(v, A):
    if est_feuille(A):
        return A == v
    return contient(v, fg(A)) or contient(v, fd(A))`
    },
    {
      id: "fc-14",
      tag: "Matrices · Strict",
      title: "14. Matrice sans aliasing & parcours 2D",
      prompt: "Créer une matrice `n × m` initialisée à `0` et sommer ses éléments.",
      code: `def nouvelle_matrice(n, m):
    M = [None] * n
    for i in range(n):
        M[i] = [0] * m
    return M

def somme_matrice(M):
    total = 0
    for i in range(len(M)):
        for j in range(len(M[0])):
            total = total + M[i][j]
    return total`
    },
    {
      id: "fc-15",
      tag: "Tkinter · Terminal",
      title: "15. Squelette animation Tk (Etat + tictac + after)",
      prompt: "Architecture complète d'animation non bloquante avec touche Espace.",
      code: `class Etat:
    def __init__(self):
        self.x = 250
        self.dx = 2
        self.pause = False
    def affichage(self):
        Dessin.delete("all")
        Dessin.create_oval(self.x - 20, 230, self.x + 20, 270, fill="orange")

etat = Etat()
def tictac():
    if not etat.pause:
        etat.x = etat.x + etat.dx
    etat.affichage()
    Dessin.after(10, tictac)

def pause(event):
    etat.pause = not etat.pause

root.bind("<space>", pause)
tictac()
root.mainloop()`
    }
  ];

  /* ========================================================================
     4. EXAMENS BLANCS CHRONOMÉTRÉS (2h — /20)
     ======================================================================== */
  S.MOCK_CHECKLIST = [
    "Aucune fonction interdite (`max`, `min`, `sum`, `abs`, `.split`, `.index`, `.extend`).",
    "Aucun slice ni compréhension non autorisés explicitement par l'énoncé.",
    "Toutes les fonctions qui doivent renvoyer une valeur utilisent `return` (pas `print`).",
    "Aucune comparaison enchaînée (`0 < x < 10` remplacé par `0 < x and x < 10`).",
    "Cas limites gérés : liste/chaîne vide, indice `i + 1` borné à `len - 1`, `est_feuille(A)` avant `fg`/`fd`.",
    "En fichiers texte : `encoding='utf-8'`, gestion du `'\\n'`, et `f.close()` présent."
  ];

  S.MOCK_EXAMS = [
    {
      id: "exam-2026-01",
      title: "Examen Terminal 2025-2026 (2026-01)",
      subtitle: "Sujet « Espéranto & Voyage en bicyclette » · Durée : 2h · Sans document",
      lintMode: "terminal",
      rulesAllowed: "range(…)  len(…)  print(…)  L.append(…)  c.lower()  c.isalpha()  while  for x in L  x in L",
      rulesForbidden: "Compréhensions, slices (sauf mention), max(), min(), sum(), abs(), s.split(), s.index(), L.extend()",
      exercises: [
        {
          id: "ex1",
          title: "Exercice 1 — Utilitaires",
          points: 2,
          statement: `1. \`formater(n, chaine)\` : ajoute des espaces à gauche jusqu'à longueur \`n\` (sinon inchangée).
2. \`raccourcir(chaine, n)\` : supprime les \`n\` derniers caractères (renvoie \`""\` si \`n >= len(chaine)\`).`,
          solution: `def formater(n, chaine):
    manque = n - len(chaine)
    if manque <= 0:
        return chaine
    res = ""
    for i in range(manque):
        res = res + " "
    return res + chaine

def raccourcir(chaine, n):
    if n >= len(chaine):
        return ""
    res = ""
    for i in range(len(chaine) - n):
        res = res + chaine[i]
    return res`
        },
        {
          id: "ex2",
          title: "Exercice 2 — Grammaire de l'espéranto",
          points: 2.5,
          statement: `\`liste_couples = [("présent","as"), ("passé","is"), ("futur","os"), ("impératif","u"), ("conditionnel","us")]\`
\`liste_pronoms = ["mi", "vi", "li/ŝi", "ni", "vi", "ili"]\`
1. \`conjuguer(verbe, temps)\` : affiche la conjugaison (remplace le \`i\` final par la bonne terminaison).
2. \`tableau()\` : avec une double boucle \`for\`, affiche la table des corrélatifs (préfixes \`["", "k", "ĉ", "nen", "t"]\` × suffixes \`["iu","io","ia","ie","ies","iel","iam","iom"]\`).`,
          solution: `def conjuguer(verbe, temps):
    radical = raccourcir(verbe, 1)
    term = ""
    for (t, fin) in liste_couples:
        if t == temps:
            term = fin
    for pronom in liste_pronoms:
        print(pronom, radical + term)

def tableau():
    prefixes = ["", "k", "ĉ", "nen", "t"]
    suffixes = ["iu", "io", "ia", "ie", "ies", "iel", "iam", "iom"]
    for s in suffixes:
        for p in prefixes:
            afficher(p + s)
        print()`
        },
        {
          id: "ex3",
          title: "Exercice 3 — Découpage de texte",
          points: 4,
          statement: `1. \`nettoyer(texte)\` : chaque lettre en minuscule, chaque autre caractère en espace.
2. \`indices_espaces(texte)\` : liste des indices correspondant à un espace.
3. \`decouper(texte)\` : liste des mots non vides (slices autorisés dans cette question, ou boucle directe).`,
          solution: `def nettoyer(texte):
    res = ""
    for c in texte:
        if c.isalpha():
            res = res + c.lower()
        else:
            res = res + " "
    return res

def indices_espaces(texte):
    res = []
    for i in range(len(texte)):
        if texte[i] == " ":
            res.append(i)
    return res

def decouper(texte):
    propre = nettoyer(texte)
    res = []
    mot = ""
    for c in propre:
        if c == " ":
            if mot != "":
                res.append(mot)
                mot = ""
        else:
            mot = mot + c
    if mot != "":
        res.append(mot)
    return res`
        },
        {
          id: "ex4",
          title: "Exercice 4 — Analyse statistique des radicaux",
          points: 6,
          statement: `1. \`est_suffixe(mot, fin)\` (sans slice ni concaténation).
2. \`enlever_suffixe(mot, fin)\` (en 1 ligne avec \`raccourcir\`).
3. \`radical(mot)\` (en utilisant \`suffixes\`).
4. \`radicaux(texte)\` (renvoie un **ensemble**, ignore \`vortetoj\`).
5. \`stat(texte)\` (renvoie le dictionnaire \`{radical: occurrences}\`).`,
          solution: `def est_suffixe(mot, fin):
    if len(fin) > len(mot):
        return False
    dec = len(mot) - len(fin)
    for i in range(len(fin)):
        if mot[dec + i] != fin[i]:
            return False
    return True

def enlever_suffixe(mot, fin):
    return raccourcir(mot, len(fin)) + "/"

def radical(mot):
    for s in suffixes:
        if est_suffixe(mot, s):
            return enlever_suffixe(mot, s)
    return mot

def radicaux(texte):
    ens = set()
    for mot in decouper(texte):
        if mot not in vortetoj:
            ens.add(radical(mot))
    return ens

def stat(texte):
    d = {}
    for mot in decouper(texte):
        if mot not in vortetoj:
            r = radical(mot)
            if r in d:
                d[r] = d[r] + 1
            else:
                d[r] = 1
    return d`
        },
        {
          id: "ex5",
          title: "Exercice 5 — Voyager en bicyclette",
          points: 5.5,
          statement: `Dictionnaire global \`VILLES = {"Nice": (0, 0), "Monaco": (0.25, 0), ...}\`.
1. \`distance(v1, v2)\`
2. \`supprimer(ville, liste_villes)\`
3. \`plus_proche(depart, a_visiter)\`
4. \`longueur_parcours(parcours)\`
5. \`construire_chemin(depart, a_visiter, objectif)\` (s'arrête dès que la distance totale dépasse \`objectif\`, sans passer deux fois par la même ville).`,
          solution: `def distance(v1, v2):
    (x1, y1) = VILLES[v1]
    (x2, y2) = VILLES[v2]
    return ((x1 - x2) ** 2 + (y1 - y2) ** 2) ** 0.5

def supprimer(ville, liste_villes):
    res = []
    for v in liste_villes:
        if v != ville:
            res.append(v)
    return res

def plus_proche(depart, a_visiter):
    meilleure = a_visiter[0]
    d_min = distance(depart, meilleure)
    for i in range(1, len(a_visiter)):
        d = distance(depart, a_visiter[i])
        if d < d_min:
            d_min = d
            meilleure = a_visiter[i]
    return meilleure

def longueur_parcours(parcours):
    total = 0.0
    for i in range(len(parcours) - 1):
        total = total + distance(parcours[i], parcours[i + 1])
    return total

def construire_chemin(depart, a_visiter, objectif):
    chemin = [depart]
    restantes = supprimer(depart, a_visiter)
    courante = depart
    while len(restantes) > 0 and longueur_parcours(chemin) <= objectif:
        suiv = plus_proche(courante, restantes)
        chemin.append(suiv)
        restantes = supprimer(suiv, restantes)
        courante = suiv
    return chemin`
        }
      ]
    },
    {
      id: "exam-2025-01",
      title: "Examen Terminal 2024-2025 (2025-01)",
      subtitle: "Sujet « Codes-barres EAN-8, Tkinter & Tickets de caisse » · Durée : 2h · Sans document",
      lintMode: "terminal",
      rulesAllowed: "range(…)  len(…)  print(…)  L.append(…)  while  for x in L  (slices autorisés sur certains sujets 2025-01)",
      rulesForbidden: "max(), min(), sum(), abs(), s.split(), s.index(), L.extend(), float() si interdit, isdigit()",
      exercises: [
        {
          id: "ex1",
          title: "Exercice 1 — Identifiants de code-barres",
          points: 5.5,
          statement: `1. \`entier(c)\` et \`chiffre(n)\` en utilisant \`ord\` et \`chr\`.
2. \`tester_identifiant(ch)\` : vérifie 7 chiffres (sans \`.isdigit()\`).
3. \`ajouter_cle(ch)\` : pondération alternée 3 / 1, clé = \`0\` si \`somme % 10 == 0\` sinon \`10 - (somme % 10)\`.`,
          solution: `def entier(c):
    return ord(c) - ord("0")

def chiffre(n):
    return chr(ord("0") + n)

def tester_identifiant(ch):
    if len(ch) != 7:
        return False
    for c in ch:
        if ord(c) < ord("0") or ord(c) > ord("9"):
            return False
    return True

def ajouter_cle(ch):
    somme = 0
    for i in range(len(ch)):
        if i % 2 == 0:
            somme = somme + 3 * entier(ch[i])
        else:
            somme = somme + entier(ch[i])
    u = somme % 10
    cle = 0 if u == 0 else 10 - u
    return ch + chiffre(cle)`
        },
        {
          id: "ex2",
          title: "Exercice 2 — Encodage binaire des barres",
          points: 5,
          statement: `1. \`chaines_vers_liste(ch)\` découpe \`"3211-2221-..."\` sans \`.split("-")\`.
2. \`traduire_vers_chaine(ch, fmt)\` : format \`"A"\` = Blanc(0)-Noir(1)-Blanc(0)-Noir(1), format \`"C"\` = inverse.
3. \`encoder(ch)\` : \`"101"\` + 4 premiers chiffres (A) + \`"01010"\` + 4 derniers chiffres (C) + \`"101"\`.`,
          solution: `def chaines_vers_liste(ch):
    res = []
    courant = ""
    for c in ch:
        if c == "-":
            res.append(courant)
            courant = ""
        else:
            courant = courant + c
    res.append(courant)
    return res

def traduire_vers_chaine(ch, fmt):
    res = ""
    for i in range(len(ch)):
        nb = entier(ch[i])
        if (i % 2 == 0 and fmt == "A") or (i % 2 == 1 and fmt == "C"):
            bit = "0"
        else:
            bit = "1"
        for k in range(nb):
            res = res + bit
    return res

def encoder(ch):
    res = "101"
    for i in range(4):
        res = res + traduire_vers_chaine(encodage[entier(ch[i])], "A")
    res = res + "01010"
    for i in range(4, 8):
        res = res + traduire_vers_chaine(encodage[entier(ch[i])], "C")
    return res + "101"`
        },
        {
          id: "ex3",
          title: "Exercice 3 — Dessin Tkinter du code-barres",
          points: 3,
          statement: `Variables globales : \`Hauteur = 500\`, \`Largeur = 700\`, \`Marge = 100\`, canevas \`Dessin\`.
1. \`calculer_delta(n)\` renvoie la largeur d'une colonne.
2. \`tracer_colonne(k, d)\` trace la \`k\`-ième colonne noire de largeur \`d\`.
3. \`tracer_code_barre(numero)\` affiche le motif complet.`,
          solution: `def calculer_delta(n):
    return (Largeur - 2 * Marge) / n

def tracer_colonne(k, d):
    x0 = Marge + k * d
    x1 = x0 + d
    Dessin.create_rectangle(x0, Marge, x1, Hauteur - Marge, fill="black")

def tracer_code_barre(numero):
    bits = encoder(numero)
    d = calculer_delta(len(bits))
    for i in range(len(bits)):
        if bits[i] == "1":
            tracer_colonne(i, d)`
        },
        {
          id: "ex4",
          title: "Exercice 4 — Formatages divers",
          points: 3,
          statement: `1. \`decouper(ligne)\` découpe \`"1234561,TABLETTE CHOCOLAT,10.00"\` en tuple de 3 chaînes (sans \`.split()\`).
2. \`formater_chaine(desc)\` renvoie une chaîne de longueur exacte \`12\` (complétée d'espaces ou tronquée).`,
          solution: `def decouper(ligne):
    parts = ["", "", ""]
    k = 0
    for c in ligne:
        if c == ",":
            k = k + 1
        else:
            parts[k] = parts[k] + c
    return (parts[0], parts[1], parts[2])

def formater_chaine(desc):
    res = ""
    for i in range(12):
        if i < len(desc):
            res = res + desc[i]
        else:
            res = res + " "
    return res`
        },
        {
          id: "ex5",
          title: "Exercice 5 — Base de données et ticket de caisse",
          points: 3.5,
          statement: `1. \`lire_base_de_donnees(nom_fichier)\` lit \`bdd.txt\` et renvoie \`{code: (desc, float(prix))}\`.
2. \`ticket_de_caisse(liste_codes, bdd, nom_fichier)\` écrit les articles alignés, \`TOTAL\` et \`DONT ALIM.\` (code commençant par \`'1'\`).`,
          solution: `def lire_base_de_donnees(nom_fichier):
    bdd = {}
    f = open(nom_fichier, "r", encoding="utf-8")
    for ligne in f:
        propre = ligne
        if len(propre) > 0 and propre[len(propre) - 1] == "\\n":
            tmp = ""
            for i in range(len(propre) - 1):
                tmp = tmp + propre[i]
            propre = tmp
        if propre != "":
            (code, desc, p) = decouper(propre)
            bdd[code] = (desc, float(p))
    f.close()
    return bdd

def ticket_de_caisse(liste_codes, bdd, nom_fichier):
    total = 0.0
    alim = 0.0
    f = open(nom_fichier, "w", encoding="utf-8")
    for code in liste_codes:
        (desc, prix) = bdd[code]
        f.write(formater_chaine(desc) + " " + str(prix) + "€\\n")
        total = total + prix
        if code[0] == "1":
            alim = alim + prix
    f.write("-------------------\\n")
    f.write("TOTAL      : " + str(total) + "€\\n")
    f.write("DONT ALIM. : " + str(alim) + "€\\n")
    f.close()`
        }
      ]
    }
  ];
})();

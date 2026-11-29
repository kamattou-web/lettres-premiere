/* Fiches de révision : une par leçon, tirées des leçons relues. */
window.CIRE=window.CIRE||{};
CIRE.fiches={
"mab-puissances-racines": {
"def": [
[
"Puissance",
"a^{n} = a × a × … × a (n facteurs) ; pour a ≠ 0 : a^{0} = 1 et a^{−n} = 1/a^{n}."
],
[
"Racine carrée",
"Pour a ≥ 0, √a est le nombre **positif** dont le carré vaut a : √49 = 7."
],
[
"Écriture scientifique",
"a × 10^{n} avec 1 ≤ |a| < 10 et n entier relatif."
]
],
"regles": [
"a^{m} × a^{n} = a^{m+n} ; a^{m}/a^{n} = a^{m−n} ; (a^{m})^{n} = a^{m×n} ; (ab)^{n} = a^{n}b^{n}.",
"Un exposant négatif ne rend pas le nombre négatif : 10^{−3} = 0,001.",
"(−2)^{4} = 16 mais −2^{4} = −16 : la puissance passe avant le signe.",
"√(ab) = √a × √b et √(a/b) = √a/√b ; √(x^{2}) = |x|.",
"**√(a + b) ≠ √a + √b** : √(16 + 9) = 5, alors que √16 + √9 = 7."
],
"methode": {
"titre": "Pour simplifier une racine",
"etapes": [
"Je cherche le plus grand carré parfait caché : √50 = √(25 × 2).",
"Je le sors de la racine : 5√2.",
"J'additionne les mêmes racines : 2√3 + 3√3 = 5√3."
]
},
"piege": "2^{3} × 2^{4} ne fait pas 2^{12} : pour un produit de même base, on **additionne** les exposants, 2^{7} = 128.",
"exemple": {
"enonce": "Calculer sans calculatrice (2 × 10^{3}) × (4 × 10^{−5}) et rendre 1/(√3 + 1) sans racine au dénominateur.",
"solution": [
"(2 × 4) × 10^{3+(−5)} = **8 × 10^{−2}**.",
"Quantité conjuguée : (√3 + 1)(√3 − 1) = 3 − 1 = 2.",
"Donc 1/(√3 + 1) = **(√3 − 1)/2**."
]
},
"medecine": "Les puissances de 10 sont la langue de la biologie : un globule rouge mesure environ 7 µm (7 × 10^{−6} m), et 1 mm^{3} de sang en contient environ 5 × 10^{6}."
},
"mab-fractions-litteral": {
"def": [
[
"Réduction au même dénominateur",
"Découper les fractions en parts de même taille avant d'additionner : 1/2 + 1/3 = 3/6 + 2/6 = 5/6."
],
[
"Calcul littéral",
"Les mêmes règles avec des lettres, sans jamais annuler un dénominateur."
]
],
"regles": [
"a/b + c/d = (ad + bc)/(bd), ou mieux avec le plus petit dénominateur commun.",
"Multiplier : numérateurs entre eux, dénominateurs entre eux. **Diviser, c'est multiplier par l'inverse.**",
"Priorités : parenthèses, puissances, × et ÷, puis + et −. Ainsi 5 − 2 × 3 = −1.",
"On ne simplifie que des **facteurs**, jamais un terme d'une somme : 3x/(6x^{2}) = 1/(2x), mais (x + 2)/x ne se simplifie pas.",
"Un moins devant une parenthèse change le signe de chaque terme."
],
"methode": {
"titre": "Pour isoler une lettre dans une formule",
"etapes": [
"Je repère la lettre cherchée et ce qui la multiplie.",
"Je fais la même opération des deux côtés, en défaisant dans l'ordre inverse.",
"Je divise par le bloc entier, avec parenthèses : PV = nRT donne T = PV/(nR).",
"Je contrôle avec les unités."
]
},
"piege": "1/2 + 1/3 ne fait pas 2/5 : on n'additionne pas les dénominateurs, on passe d'abord au même dénominateur (5/6).",
"exemple": {
"enonce": "Isoler R dans 1/R = 1/R_{1} + 1/R_{2}.",
"solution": [
"Même dénominateur : 1/R = (R_{1} + R_{2})/(R_{1}R_{2}).",
"On prend l'inverse : **R = R_{1}R_{2}/(R_{1} + R_{2})** (et non R_{1} + R_{2})."
]
},
"medecine": "Chez l'enfant, la dose par prise D = d × m (dose par kilo × masse) se retourne en m = D ÷ d ou d = D ÷ m ; ce sont des exemples de calcul, pas des conseils : c'est le médecin ou le pharmacien qui décide."
},
"mab-identites": {
"def": [
[
"Double produit",
"Le terme 2ab de (a + b)^{2}, celui qu'on oublie."
],
[
"Factoriser",
"Lire une identité de droite à gauche : transformer une somme en produit."
]
],
"regles": [
"(a + b)^{2} = a^{2} + 2ab + b^{2}.",
"(a − b)^{2} = a^{2} − 2ab + b^{2}.",
"(a + b)(a − b) = a^{2} − b^{2}.",
"(2x)^{2} = 4x^{2} : le coefficient aussi est au carré.",
"x^{2} + 4 ne se factorise pas dans les réels (somme de carrés)."
],
"methode": {
"titre": "Pour factoriser, dans cet ordre",
"etapes": [
"Chercher un facteur commun, même caché dans une parenthèse.",
"Sinon, chercher A^{2} − B^{2} = (A − B)(A + B).",
"Sinon, un carré parfait A^{2} ± 2AB + B^{2}, en vérifiant le double produit.",
"Contrôler en remplaçant x par 0 ou 1 dans les deux formes."
]
},
"piege": "(a + b)^{2} ≠ a^{2} + b^{2} : (x + 3)^{2} = x^{2} + **6x** + 9, il ne faut pas oublier le double produit 2 × x × 3.",
"exemple": {
"enonce": "Factoriser 4x^{2} − 12x + 9, puis (x + 1)^{2} − 4.",
"solution": [
"4x^{2} = (2x)^{2}, 9 = 3^{2}, et 2 × 2x × 3 = 12x : **(2x − 3)^{2}**.",
"(x + 1)^{2} − 2^{2} = (x + 1 − 2)(x + 1 + 2) = **(x − 1)(x + 3)**."
]
}
},
"mab-equations-inequations": {
"def": [
[
"Valeur interdite",
"Valeur qui annule un dénominateur : elle n'est jamais solution."
],
[
"Intervalle",
"Crochet tourné vers le nombre : inclus ; vers l'extérieur : exclu. L'infini est toujours exclu."
]
],
"regles": [
"On peut ajouter, retrancher, multiplier ou diviser par un même nombre non nul des deux côtés.",
"Dans une inéquation, multiplier ou diviser par un **négatif change le sens** : −2x < 6 ⇔ x > −3.",
"Produit nul : AB = 0 ⇔ A = 0 ou B = 0. On ne divise jamais par x.",
"Quotient nul : A/B = 0 ⇔ A = 0 et B ≠ 0.",
"∪ réunit (« ou »), ∩ garde la partie commune (« et »)."
],
"methode": {
"titre": "Pour résoudre une inéquation produit ou quotient",
"etapes": [
"Tout passer d'un côté pour comparer à 0, puis factoriser ou réduire au même dénominateur.",
"Une ligne par facteur, avec sa valeur d'annulation.",
"Règle des signes en dernière ligne ; double barre sous une valeur interdite.",
"Lire les intervalles, crochets soignés."
]
},
"piege": "x^{2} = 5x : diviser par x fait perdre la solution 0. On factorise : x(x − 5) = 0, donc x = 0 ou x = 5.",
"exemple": {
"enonce": "Résoudre (x − 3)/(x + 1) ≥ 0.",
"solution": [
"Zéros : 3 (numérateur), −1 (valeur interdite).",
"Signes : + sur ]−∞ ; −1[, − sur ]−1 ; 3[, + sur ]3 ; +∞[.",
"**S = ]−∞ ; −1[ ∪ [3 ; +∞[** : 3 inclus (≥ 0), −1 toujours exclu."
]
},
"medecine": "La glycémie à jeun est normale dans [0,70 ; 1,10] g/L ; on parle de diabète quand elle est dans [1,26 ; +∞[ à deux reprises : la borne compte."
},
"mab-fonctions-reference": {
"def": [
[
"Image",
"Le nombre f(x) obtenu à partir de x ; il est unique."
],
[
"Antécédent de y",
"Un nombre x tel que f(x) = y ; il peut y en avoir zéro, un ou plusieurs."
]
],
"regles": [
"Carré et valeur absolue : décroissantes sur ]−∞ ; 0], croissantes sur [0 ; +∞[.",
"Inverse : décroissante sur ]−∞ ; 0[ et sur ]0 ; +∞[, mais **pas** sur ℝ* d'un seul tenant.",
"Racine carrée (sur [0 ; +∞[) et cube : croissantes.",
"Une fonction croissante conserve l'ordre, une décroissante le renverse.",
"x^{2} = k : deux solutions −√k et √k si k > 0 ; une seule (0) si k = 0 ; aucune si k < 0.",
"Pour 0 < x < 1 : x^{2} < x < √x ; pour x > 1 : √x < x < x^{2}."
],
"methode": {
"titre": "Pour encadrer une image",
"etapes": [
"Je vérifie que la fonction est monotone sur l'intervalle.",
"Si oui, je prends les images des bornes, dans l'ordre si croissante, à l'envers si décroissante.",
"Sinon, je cherche où est le minimum (ou le maximum)."
]
},
"piege": "x ∈ [−3 ; 2] ne donne pas x^{2} ∈ [4 ; 9] : la fonction carré n'est pas monotone ici, son minimum est en 0, donc x^{2} ∈ [0 ; 9].",
"exemple": {
"enonce": "Résoudre 1/x < 2 sur ℝ*.",
"solution": [
"Pour x < 0, 1/x est négatif, donc toujours < 2.",
"Pour x > 0, 1/x < 2 ⇔ x > 1/2.",
"**S = ]−∞ ; 0[ ∪ ]1/2 ; +∞[** (ne pas oublier la branche négative)."
]
},
"medecine": "500 mg dissous dans V mL donnent une concentration c(V) = 500/V : c'est la fonction inverse, doubler le volume divise la concentration par deux."
},
"ma-evolutions": {
"def": [
[
"Coefficient multiplicateur",
"Le nombre 1 + t par lequel on multiplie une valeur qui évolue d'un taux t (t > 0 hausse, t < 0 baisse)."
],
[
"Taux réciproque",
"Le taux qui ramène à la valeur de départ ; son coefficient est 1 ÷ (1 + t)."
]
],
"regles": [
"Valeur finale : V_{1} = V_{0} × (1 + t) ; valeur initiale : V_{0} = V_{1} ÷ (1 + t).",
"Taux d'évolution : t = (V_{1} − V_{0}) ÷ V_{0}, on divise toujours par la **valeur de départ**.",
"Des évolutions successives se **multiplient** : CM = (1 + t_{1})(1 + t_{2}), taux global CM − 1.",
"Une même évolution répétée n fois : coefficient (1 + t)^{n}."
],
"methode": {
"titre": "Pour enchaîner des pourcentages",
"etapes": [
"Je traduis chaque pourcentage en coefficient : −20 % → 0,8 ; +5 % → 1,05.",
"Je multiplie les coefficients (ou je divise pour remonter le temps).",
"Je reviens au taux : CM − 1, puis en pourcentage."
]
},
"piege": "+10 % puis −10 % ne font pas 0 % : 1,1 × 0,9 = 0,99, soit −1 %. De même −20 % puis −20 % font −36 %, pas −40 %.",
"exemple": {
"enonce": "Un sweat soldé à −20 % coûte 40 €. Quel était son prix ?",
"solution": [
"Coefficient : 1 − 0,20 = 0,8.",
"40 ÷ 0,8 = 50.",
"Il coûtait **50 €** (et non 40 × 1,2 = 48 €)."
]
},
"medecine": "Un nourrisson qui passe de 3,5 kg à 4,2 kg a pris (4,2 − 3,5) ÷ 3,5 = 0,20, soit 20 % ; une dose baissée de 25 % puis remontée de 25 % donne 0,75 × 1,25 = 0,9375, soit −6,25 %."
},
"ma-calcul": {
"def": [
[
"Coefficient directeur m",
"De combien la droite y = mx + p monte quand on avance de 1."
],
[
"Ordonnée à l'origine p",
"La droite passe par le point (0 ; p)."
]
],
"regles": [
"Développer : k(a + b) = ka + kb ; factoriser fait l'inverse : 4x^{2} − 12x = 4x(x − 3).",
"ax + b (a ≠ 0) s'annule en −b/a ; il a le **signe de a à droite** de cette valeur, le signe contraire à gauche.",
"m = (y_{B} − y_{A}) ÷ (x_{B} − x_{A}) : Δy ÷ Δx, jamais l'inverse.",
"Une droite verticale a une équation x = c.",
"Même coefficient directeur : droites parallèles ; sinon, on égale les deux expressions de y pour le point commun."
],
"methode": {
"titre": "Pour trouver l'équation d'une droite (AB)",
"etapes": [
"Je calcule m = Δy ÷ Δx.",
"J'écris que A est sur la droite pour trouver p.",
"Je vérifie avec B et je conclus par une phrase."
]
},
"piege": "−2x + 6 n'est pas positif pour x > 3 : a = −2 < 0, donc à droite de la racine 3, l'expression a le signe de a, elle est **négative**.",
"exemple": {
"enonce": "Équation de la droite passant par A(−1 ; 4) et B(3 ; −4).",
"solution": [
"m = (−4 − 4) ÷ (3 − (−1)) = −8 ÷ 4 = −2.",
"4 = −2 × (−1) + p donne p = 2.",
"**y = −2x + 2**. Vérification avec B : −2 × 3 + 2 = −4."
]
}
},
"ma-logique": {
"def": [
[
"Réciproque de P ⇒ Q",
"Q ⇒ P ; elle peut être fausse."
],
[
"Contraposée de P ⇒ Q",
"non Q ⇒ non P ; toujours équivalente à l'implication."
],
[
"Condition",
"Si P ⇒ Q : P est suffisante pour Q, Q est nécessaire pour P."
]
],
"regles": [
"A ∩ B : éléments communs (« et ») ; A ∪ B : dans l'un ou l'autre ou les deux (« ou » **inclusif**). Ex. : x = −1 vérifie « x < 0 ou x > −5 ».",
"Card(A) : nombre d'éléments ; dans un couple (a ; b), l'ordre compte.",
"Un seul **contre-exemple** suffit à réfuter un « pour tout » ; un exemple ne le démontre pas.",
"non(pour tout x, P) = il existe x tel que non P ; non(P et Q) = non P ou non Q.",
"Raisonnements : disjonction des cas, contraposée, par l'absurde."
],
"methode": {
"titre": "Pour démontrer par contraposée",
"etapes": [
"J'écris la contraposée : « si n est impair, alors n^{2} est impair ».",
"Je pose n = 2k + 1.",
"Je calcule : n^{2} = 4k^{2} + 4k + 1 = 2(2k^{2} + 2k) + 1, impair.",
"Je conclus : si n^{2} est pair, alors n est pair."
]
},
"piege": "La négation de « tous les élèves ont un téléphone » n'est pas « aucun » mais « **au moins un** élève n'en a pas ». Et celle de x^{2} < 0 est x^{2} ≥ 0.",
"exemple": {
"enonce": "Montrer que n(n + 1) est pair pour tout entier n (disjonction des cas).",
"solution": [
"Si n est pair, le produit n(n + 1) est pair.",
"Si n est impair, n + 1 est pair, donc le produit aussi.",
"Les deux cas couvrent tout : n(n + 1) est **toujours pair**."
]
}
},
"ma-suites": {
"def": [
[
"Suite (u_{n})",
"Liste infinie de nombres numérotés u_{0}, u_{1}, u_{2}… ; u_{n} est le terme d'indice n."
],
[
"Formule explicite",
"u_{n} = f(n) : on calcule directement n'importe quel terme."
],
[
"Récurrence",
"u_{n+1} = f(u_{n}) et un premier terme : chaque terme vient du précédent."
]
],
"regles": [
"u_{n+1} est le terme suivant, u_{n} + 1 le terme augmenté de 1 : pour u_{n} = n^{2}, u_{n+1} = (n + 1)^{2}.",
"Croissante si u_{n+1} ≥ u_{n} pour tout n, décroissante si u_{n+1} ≤ u_{n}.",
"Limite, intuitivement : 1/(n + 1) → 0 ; n^{2} − 10 → +∞ ; (−1)^{n} n'a pas de limite.",
"Python : indices dès 0, L.append(x) ajoute à la fin, L[-1] est le dernier ; range(n) fait n tours."
],
"methode": {
"titre": "Pour étudier le sens de variation",
"etapes": [
"Je calcule u_{n+1} − u_{n}.",
"J'étudie son signe pour **tout** n.",
"Je conclus : positif, croissante ; négatif, décroissante."
]
},
"piege": "Comparer seulement u_{0} et u_{1} ne suffit pas : la suite pourrait ensuite redescendre. Il faut le signe de u_{n+1} − u_{n} pour tout n.",
"exemple": {
"enonce": "u_{n} = 2 + 1/n (n ≥ 1). Sens de variation ?",
"solution": [
"u_{n+1} − u_{n} = 1/(n + 1) − 1/n = −1/(n(n + 1)).",
"Ce nombre est < 0 pour tout n ≥ 1.",
"La suite est **décroissante**."
]
}
},
"ma-suites-ag": {
"def": [
[
"Suite arithmétique de raison r",
"u_{n+1} = u_{n} + r : on ajoute toujours r."
],
[
"Suite géométrique de raison q",
"u_{n+1} = q × u_{n} : on multiplie toujours par q."
]
],
"regles": [
"u_{n} = u_{0} + nr (et u_{n} = u_{p} + (n − p)r) ; u_{n} = u_{0} × q^{n}.",
"Une évolution à taux fixe t est géométrique de raison **1 + t** (−20 % → 0,8).",
"1 + 2 + … + n = n(n + 1)/2 ; 1 + q + … + q^{n} = (1 − q^{n+1})/(1 − q) pour q ≠ 1 (n + 1 termes).",
"Somme arithmétique : nombre de termes × (premier + dernier)/2 ; de u_{p} à u_{n} : n − p + 1 termes.",
"Géométrique avec u_{0} > 0 : croissante si q > 1, décroissante si 0 < q < 1."
],
"methode": {
"titre": "Pour modéliser",
"etapes": [
"« Augmente de 30 € par mois » → arithmétique, r = 30.",
"« Augmente de 3 % par an » → géométrique, q = 1,03.",
"« Perd 20 % par heure » → géométrique, q = 0,8."
]
},
"piege": "On compte mal les termes : de u_{5} à u_{20}, il y en a 16, pas 15 (les deux extrémités comptent).",
"exemple": {
"enonce": "u_{0} = 2, r = 3. Calculer u_{0} + … + u_{9}.",
"solution": [
"10 termes ; u_{9} = 2 + 9 × 3 = 29.",
"S = 10 × (2 + 29)/2 = **155**."
]
},
"medecine": "Dans des conditions idéales de laboratoire, certaines bactéries se divisent toutes les 20 minutes environ : 100 bactéries deviennent 100 × 2^{6} = 6 400 en deux heures, d'où la rigueur de l'asepsie au bloc."
},
"ma-second-degre-fact": {
"def": [
[
"Racines",
"Les nombres x_{1}, x_{2} qui annulent f(x) = ax^{2} + bx + c."
],
[
"Forme factorisée",
"f(x) = a(x − x_{1})(x − x_{2}), avec le même a que devant x^{2}."
]
],
"regles": [
"f(x) a le **signe de a à l'extérieur** des racines, le signe contraire entre elles.",
"a > 0 : parabole tournée vers le haut ; a < 0 : vers le bas.",
"x_{1} + x_{2} = −b/a et x_{1} × x_{2} = c/a.",
"Le sommet est sur l'axe x = (x_{1} + x_{2})/2.",
"(x + 3) s'annule en −3, pas en 3 ; x^{2} + 4 = 0 n'a aucune solution réelle."
],
"methode": {
"titre": "Pour résoudre une inéquation avec une forme factorisée",
"etapes": [
"Tout passer d'un côté (comparer à 0).",
"Lire les racines et le signe de a.",
"Signe de a à l'extérieur, contraire entre les racines.",
"Écrire S avec les bons crochets (≤ ou ≥ : racines incluses)."
]
},
"piege": "3x^{2} − 12 n'est pas (x − 2)(x + 2) : il manque le facteur a = 3. Développe pour vérifier que le coefficient de x^{2} revient.",
"exemple": {
"enonce": "Parabole coupant l'axe en −2 et 4 et passant par (0 ; −8). Trouver f.",
"solution": [
"f(x) = a(x + 2)(x − 4).",
"f(0) = a × 2 × (−4) = −8a = −8, donc a = 1.",
"**f(x) = x^{2} − 2x − 8**."
]
}
},
"ma-second-degre": {
"def": [
[
"Discriminant",
"Δ = b^{2} − 4ac pour f(x) = ax^{2} + bx + c (a ≠ 0)."
],
[
"Forme canonique",
"f(x) = a(x − α)^{2} + β, avec α = −b/(2a) et β = f(α) : sommet S(α ; β)."
]
],
"regles": [
"Δ > 0 : deux racines (−b − √Δ)/(2a) et (−b + √Δ)/(2a).",
"Δ = 0 : une racine double −b/(2a) ; Δ < 0 : aucune racine réelle.",
"Le trinôme a le **signe de a**, sauf entre deux racines.",
"a > 0 : minimum β en α ; a < 0 : maximum β.",
"Complétion du carré : x^{2} + 2kx = (x + k)^{2} − k^{2} (méthode d'Al-Khwârizmî, vers 820)."
],
"methode": {
"titre": "Pour choisir la bonne forme",
"etapes": [
"Développée : image de 0, calcul de Δ, dérivée.",
"Canonique : sommet, extremum, variations.",
"Factorisée : racines, signe, inéquations.",
"Avant Δ, chercher une factorisation directe."
]
},
"piege": "Avec c négatif, −4ac devient positif : pour x^{2} + 3x − 4, Δ = 9 + 16 = 25, pas −7. Écris les parenthèses.",
"exemple": {
"enonce": "Résoudre 2x^{2} − 3x − 2 = 0.",
"solution": [
"a = 2, b = −3, c = −2 : Δ = (−3)^{2} − 4 × 2 × (−2) = 9 + 16 = 25, √Δ = 5.",
"x_{1} = (3 − 5)/4 = **−1/2** et x_{2} = (3 + 5)/4 = **2**.",
"D'où 2x^{2} − 3x − 2 = 2(x − 2)(x + 1/2)."
]
}
},
"ma-derivee-locale": {
"def": [
[
"Taux de variation",
"(f(a + h) − f(a)) ÷ h : pente de la sécante, vitesse moyenne."
],
[
"Nombre dérivé f ′(a)",
"Limite du taux quand h tend vers 0 : pente de la tangente, vitesse instantanée."
]
],
"regles": [
"Tangente en a : **y = f(a) + f ′(a)(x − a)**.",
"Pour f(x) = x^{2} : taux = 2a + h, donc f ′(a) = 2a.",
"Pour f(x) = 1/x (a ≠ 0) : f ′(a) = −1/a^{2}.",
"Tangente horizontale ⇔ f ′(a) = 0 ; √ n'est pas dérivable en 0 (tangente verticale).",
"Approximation affine : f(a + h) ≈ f(a) + f ′(a) × h pour h petit."
],
"methode": {
"titre": "Pour écrire une tangente",
"etapes": [
"Calculer f(a).",
"Calculer f ′(a).",
"Écrire y = f(a) + f ′(a)(x − a).",
"Développer."
]
},
"piege": "Ne pas écrire y = f ′(a)x + f(a) : on oublie le « − a ». Et ne pas confondre f(a), une hauteur, avec f ′(a), une pente.",
"exemple": {
"enonce": "f(2) = 5 et f ′(2) = 3. Tangente en 2 ? Puis valeur approchée de √1,02.",
"solution": [
"y = 5 + 3(x − 2), soit **y = 3x − 1**.",
"La dérivée de √ en 1 vaut 1/2 : √1,02 ≈ 1 + 0,5 × 0,02 = **1,01**."
]
},
"medecine": "Si l'alcoolémie suit A(t) = 0,8 − 0,15t, alors A′(t) = −0,15 : le signe moins dit qu'elle baisse, la valeur à quelle vitesse (le foie élimine environ 0,10 à 0,15 g/L par heure)."
},
"ma-derivee": {
"def": [
[
"Fonction dérivée f ′",
"La fonction qui donne le nombre dérivé en chaque point d'un intervalle où f est dérivable."
]
],
"regles": [
"k′ = 0 ; (mx + p)′ = m ; (x^{n})′ = n x^{n−1} pour n entier relatif (x ≠ 0 si n < 0).",
"(1/x)′ = −1/x^{2} ; (√x)′ = 1/(2√x) sur ]0 ; +∞[ seulement.",
"(u + v)′ = u′ + v′ ; (ku)′ = ku′.",
"**(uv)′ = u′v + uv′** (et non u′v′).",
"(1/v)′ = −v′/v^{2} ; (u/v)′ = (u′v − uv′)/v^{2}.",
"La valeur absolue n'est pas dérivable en 0 : la courbe fait un angle."
],
"methode": {
"titre": "Pour dériver une expression",
"etapes": [
"Reconnaître la structure (somme, produit, quotient).",
"Nommer u et v, écrire u′ et v′.",
"Appliquer la formule.",
"Simplifier, souvent en factorisant pour étudier le signe."
]
},
"piege": "(uv)′ ≠ u′v′ : (x × x)′ vaut 2x, pas 1 × 1 = 1. Et dans le quotient, l'ordre u′v − uv′ compte : l'inverser change le signe.",
"exemple": {
"enonce": "Dériver h(x) = (x + 1)/(x − 2) sur ]2 ; +∞[.",
"solution": [
"u = x + 1, u′ = 1 ; v = x − 2, v′ = 1.",
"h ′(x) = (1 × (x − 2) − (x + 1) × 1)/(x − 2)^{2}.",
"**h ′(x) = −3/(x − 2)^{2}**."
]
},
"medecine": "Si V(t) est le volume (mL) injecté par un pousse-seringue au bout de t heures, V′(t) est le débit en mL/h réglé sur l'appareil : dériver, c'est passer de « combien en tout » à « combien par heure »."
},
"ma-variations": {
"def": [
[
"Extremum local",
"Maximum ou minimum de f au voisinage d'un point."
],
[
"Fonction paire / impaire",
"f(−x) = f(x) : symétrie d'axe (Oy) ; f(−x) = −f(x) : symétrie de centre O."
]
],
"regles": [
"Sur un intervalle : f ′ ≥ 0 ⇒ f croissante ; f ′ ≤ 0 ⇒ f décroissante ; f ′ nulle ⇔ f constante.",
"Un extremum en a intérieur annule f ′ (tangente horizontale), mais la réciproque est fausse : pour x^{3}, f ′(0) = 0 sans extremum.",
"Il y a extremum quand **f ′ s'annule en changeant de signe**.",
"Position de deux courbes : signe de f(x) − g(x), pas des dérivées."
],
"methode": {
"titre": "Pour optimiser",
"etapes": [
"Choisir la variable et son intervalle.",
"Exprimer la grandeur à optimiser.",
"Dériver, étudier le signe, dresser le tableau.",
"Conclure par une phrase en contexte, avec l'unité."
]
},
"piege": "Ne confonds pas l'abscisse et la valeur de l'extremum : pour x^{2} − 4x + 1, le minimum est atteint en 2 et **vaut −3**.",
"exemple": {
"enonce": "B(x) = −x^{2} + 40x − 300 (centaines d'euros), x ∈ [10 ; 30]. Bénéfice maximal ?",
"solution": [
"B ′(x) = −2x + 40 : positive avant 20, négative après.",
"B(20) = −400 + 800 − 300 = 100.",
"Bénéfice maximal **10 000 €** pour 20 objets."
]
},
"medecine": "Après une prise par la bouche, la concentration du médicament monte, atteint un pic C_{max} à l'instant T_{max}, puis redescend : les trouver, c'est chercher un maximum avec la dérivée."
},
"ma-exponentielle": {
"def": [
[
"Fonction exponentielle",
"L'unique fonction dérivable sur ℝ telle que exp′ = exp et exp(0) = 1 ; exp(x) = e^{x}, avec e = exp(1) ≈ 2,718."
]
],
"regles": [
"e^{x+y} = e^{x} × e^{y} ; e^{−x} = 1/e^{x} ; e^{x−y} = e^{x}/e^{y} ; e^{nx} = (e^{x})^{n}.",
"**e^{x} > 0** pour tout x : e^{x} = −2 n'a aucune solution.",
"exp est strictement croissante : e^{a} = e^{b} ⇔ a = b ; e^{a} < e^{b} ⇔ a < b.",
"(e^{at})′ = a e^{at} : e^{kt} croît, e^{−kt} décroît (k > 0).",
"u_{n} = e^{an} est géométrique de raison e^{a}."
],
"methode": {
"titre": "Pour résoudre ou étudier un signe",
"etapes": [
"J'écris chaque membre comme une exponentielle et j'égale les exposants.",
"Pour un signe, j'utilise e^{x} > 0 : (x − 1)e^{x} a le signe de x − 1.",
"Pour dériver xe^{x}, j'applique la formule du produit."
]
},
"piege": "La dérivée de e^{x} n'est pas xe^{x−1} : la variable est l'exposant, et exp′ = exp. De même e^{a+b} ≠ e^{a} + e^{b}.",
"exemple": {
"enonce": "Résoudre e^{2x−1} = e^{5}, puis dériver xe^{x}.",
"solution": [
"2x − 1 = 5, donc 2x = 6 et **x = 3**.",
"(xe^{x})′ = e^{x} + xe^{x} = **(x + 1)e^{x}**."
]
}
},
"ma-trigo": {
"def": [
[
"Radian",
"Un angle mesure x rad s'il intercepte un arc de longueur x sur le cercle de rayon 1."
],
[
"cos x et sin x",
"L'abscisse et l'ordonnée du point M(x), image du réel x sur le cercle trigonométrique."
]
],
"regles": [
"**π rad = 180°** : 90° = π/2, 60° = π/3, 45° = π/4, 30° = π/6. Arc de rayon r : r × θ.",
"x et x + 2π ont la même image ; −1 ≤ cos x ≤ 1, −1 ≤ sin x ≤ 1, cos^{2}x + sin^{2}x = 1.",
"cos(π/6) = √3/2, sin(π/6) = 1/2 ; cos(π/4) = sin(π/4) = √2/2 ; cos(π/3) = 1/2, sin(π/3) = √3/2.",
"cos(−x) = cos x, sin(−x) = −sin x ; cos(π − x) = −cos x, sin(π − x) = sin x ; cos(π + x) = −cos x, sin(π + x) = −sin x."
],
"methode": {
"titre": "Pour placer un point et lire cos, sin",
"etapes": [
"J'écris le réel comme un multiple simple de π.",
"Je retire des tours complets (2π).",
"Je repère le quart de cercle et les signes de cos et sin."
]
},
"piege": "Ne pas échanger cos et sin : cos est l'abscisse, sin l'ordonnée. Et ne pas confondre π/3 (60°) et π/6 (30°).",
"exemple": {
"enonce": "Calculer cos(2π/3), sin(2π/3) et situer 13π/6.",
"solution": [
"2π/3 = π − π/3 : cos(2π/3) = **−1/2**, sin(2π/3) = **√3/2**.",
"13π/6 = 2π + π/6 : même image que **π/6**."
]
}
},
"ma-produit-scalaire": {
"def": [
[
"Produit scalaire",
"Un nombre qui mesure combien un vecteur va dans la direction de l'autre : u · v = ‖u‖ × ‖v‖ × cos θ."
]
],
"regles": [
"Projection : AB · AC = AB × AH (H projeté de C sur (AB)), avec un signe moins si H est du côté opposé à B.",
"En base orthonormée : u · v = xx′ + yy′ ; ‖u‖ = √(x^{2} + y^{2}).",
"**u · v = 0 ⇔ u et v orthogonaux** ; u · u = ‖u‖^{2}.",
"‖u + v‖^{2} = ‖u‖^{2} + 2 u · v + ‖v‖^{2}.",
"Al-Kashi : BC^{2} = AB^{2} + AC^{2} − 2 AB × AC × cos Â.",
"MA · MB = 0 ⇔ M est sur le cercle de diamètre [AB]."
],
"methode": {
"titre": "Pour choisir la formule",
"etapes": [
"Des coordonnées → xx′ + yy′.",
"Des longueurs et un angle → ‖u‖‖v‖cos θ.",
"Un angle droit visible → projection.",
"Seulement des longueurs → formule des normes ou Al-Kashi."
]
},
"piege": "‖u + v‖^{2} ≠ ‖u‖^{2} + ‖v‖^{2}, sauf si u et v sont orthogonaux : il manque le terme 2 u · v.",
"exemple": {
"enonce": "AB = 3, AC = 5, Â = π/3. Calculer BC.",
"solution": [
"BC^{2} = 9 + 25 − 2 × 3 × 5 × 1/2 = 34 − 15 = 19.",
"**BC = √19**."
]
}
},
"ma-geometrie-reperee": {
"def": [
[
"Vecteur normal à d",
"Vecteur non nul orthogonal à tout vecteur directeur de d."
]
],
"regles": [
"ax + by + c = 0 a pour vecteur normal **(a ; b)** et pour vecteur directeur (−b ; a).",
"Droite passant par A, de vecteur normal n : a(x − x_{A}) + b(y − y_{A}) = 0.",
"Deux droites sont perpendiculaires ⇔ leurs vecteurs normaux sont orthogonaux.",
"Cercle de centre Ω(a ; b), rayon r : (x − a)^{2} + (y − b)^{2} = r^{2}.",
"Projeté H de A sur d : H ∈ d et AH colinéaire à un vecteur normal de d."
],
"methode": {
"titre": "Pour reconnaître un cercle",
"etapes": [
"Je complète les carrés en x et en y.",
"Je regroupe les constantes au second membre.",
"Si le second membre vaut r^{2} > 0 : centre et rayon ; s'il est négatif : aucun point."
]
},
"piege": "Signes du centre et rayon : (x + 1)^{2} correspond à a = −1, et si le second membre vaut 16, le rayon est 4, pas 16.",
"exemple": {
"enonce": "Nature de x^{2} + y^{2} − 4x + 6y − 3 = 0.",
"solution": [
"x^{2} − 4x = (x − 2)^{2} − 4 et y^{2} + 6y = (y + 3)^{2} − 9.",
"(x − 2)^{2} + (y + 3)^{2} = 3 + 4 + 9 = 16.",
"Cercle de **centre (2 ; −3)** et de **rayon 4**."
]
}
},
"ma-probas": {
"def": [
[
"Probabilité conditionnelle",
"P_{A}(B) = P(A ∩ B)/P(A) (avec P(A) ≠ 0) : la part de B à l'intérieur de A."
],
[
"Événements indépendants",
"P(A ∩ B) = P(A) × P(B) : savoir que B est réalisé ne change rien pour A."
],
[
"Événements incompatibles",
"P(A ∩ B) = 0 : si l'un arrive, l'autre est impossible."
]
],
"regles": [
"Formule du produit : P(A ∩ B) = P(A) × P_{A}(B).",
"Ne pas confondre P(A ∩ B), P_{A}(B) et P_{B}(A) : le dénominateur dit dans quel ensemble on se place.",
"Arbre pondéré : depuis un nœud, la somme des branches vaut 1 ; un chemin a pour probabilité le **produit** des branches.",
"Probabilités totales : si A_{1}, …, A_{n} forment une partition, P(B) = P(A_{1} ∩ B) + … + P(A_{n} ∩ B).",
"Si A et B sont indépendants, Ā et B le sont aussi."
],
"methode": {
"titre": "Pour traiter un exercice de probabilités conditionnelles",
"etapes": [
"Nommer les événements.",
"Traduire chaque pourcentage (« parmi les… » signale une probabilité conditionnelle).",
"Construire l'arbre, puis appliquer les probabilités totales.",
"Éventuellement « retourner » le conditionnement : P_{T}(M) = P(M ∩ T)/P(T)."
]
},
"piege": "« Au moins un succès » en 3 épreuves avec p = 0,2 ne vaut pas 3 × 0,2 = 0,6 : on passe par le contraire, 1 − 0,8^{3} = 1 − 0,512 = **0,488**.",
"exemple": {
"enonce": "2 % d'une population est malade (M). Le test est positif (T) chez 95 % des malades et 10 % des non-malades. Calculer P_{T}(M).",
"solution": [
"P(T) = 0,02 × 0,95 + 0,98 × 0,10 = 0,019 + 0,098 = 0,117.",
"P_{T}(M) = 0,019/0,117 = 19/117 ≈ **0,16**.",
"Un test positif ne signifie malade qu'environ une fois sur six : ne pas confondre P_{M}(T) = 0,95 et P_{T}(M)."
]
}
},
"ma-va": {
"def": [
[
"Variable aléatoire",
"Fonction qui associe un nombre réel à chaque issue de l'univers."
],
[
"Loi de X",
"Tableau des valeurs x_{i} et des probabilités p_{i} = P(X = x_{i}) ; la somme des p_{i} vaut 1."
],
[
"Jeu équitable",
"Jeu dont l'espérance du gain net est nulle."
]
],
"regles": [
"Espérance : E(X) = x_{1}p_{1} + … + x_{n}p_{n} (moyenne **pondérée** par les probabilités).",
"Variance : V(X) = p_{1}(x_{1} − E(X))^{2} + … + p_{n}(x_{n} − E(X))^{2}.",
"König-Huygens : V(X) = E(X^{2}) − (E(X))^{2}.",
"Écart type : σ(X) = √V(X), dans la même unité que X.",
"Linéarité : E(aX + b) = aE(X) + b ; E(X + Y) = E(X) + E(Y)."
],
"methode": {
"titre": "Pour savoir si un jeu est équitable",
"etapes": [
"J'écris le gain net (gain reçu moins la mise) pour chaque issue.",
"Je dresse la loi : valeurs et probabilités.",
"Je calcule E ; le jeu est équitable si E = 0."
]
},
"piege": "Faire la moyenne des valeurs sans les pondérer : (5 + 1 − 2)/3 = 4/3 est faux ; chaque valeur doit être multipliée par sa probabilité. Et ne pas oublier de retrancher (E(X))^{2} dans la variance.",
"exemple": {
"enonce": "X prend 0, 1, 2 avec les probabilités 0,25 ; 0,5 ; 0,25. Calculer E(X), V(X) et σ.",
"solution": [
"E(X) = 0 × 0,25 + 1 × 0,5 + 2 × 0,25 = 1.",
"E(X^{2}) = 0,5 × 1 + 0,25 × 4 = 1,5.",
"V(X) = 1,5 − 1^{2} = **0,5** et σ = √0,5 ≈ **0,71**."
]
}
},
"tma-limites-suites": {
"def": [
[
"Suite convergente vers ℓ",
"Tout intervalle ouvert contenant ℓ contient tous les termes à partir d'un certain rang."
],
[
"Suite tendant vers +∞",
"Tout intervalle [A ; +∞[ contient tous les termes à partir d'un certain rang."
],
[
"Forme indéterminée",
"(+∞) + (−∞), 0 × ∞, ∞/∞, 0/0 : il faut transformer l'écriture."
]
],
"regles": [
"1/n, 1/n^{2}, 1/√n → 0 ; n, n^{2}, √n → +∞.",
"q^{n} : → +∞ si q > 1 ; → 0 si −1 < q < 1 ; vaut 1 si q = 1 ; pas de limite si q ≤ −1.",
"Comparaison : si u_{n} ≥ v_{n} à partir d'un rang et v_{n} → +∞, alors u_{n} → +∞.",
"Gendarmes : si v_{n} ≤ u_{n} ≤ w_{n} et v_{n}, w_{n} → ℓ, alors u_{n} → ℓ.",
"Croissante majorée ⇒ convergente (limite ≤ majorant) ; croissante non majorée ⇒ → +∞."
],
"methode": {
"titre": "Pour étudier u_{n+1} = f(u_{n})",
"etapes": [
"Montrer par récurrence la monotonie et une borne.",
"Conclure : croissante majorée, donc convergente vers ℓ.",
"f étant continue, résoudre ℓ = f(ℓ)."
]
},
"piege": "« ∞ − ∞ » ne vaut pas 0 : 2^{n} − 3^{n} = 3^{n}((2/3)^{n} − 1) → −∞. On factorise par le terme dominant.",
"exemple": {
"enonce": "u_{0} = 0 et u_{n+1} = 0,5u_{n} + 3. Limite de (u_{n}) ?",
"solution": [
"Par récurrence : 0 ≤ u_{n} ≤ u_{n+1} ≤ 6.",
"(u_{n}) est croissante et majorée par 6, donc elle converge vers ℓ.",
"x ↦ 0,5x + 3 est continue, donc ℓ = 0,5ℓ + 3, d'où **ℓ = 6**."
]
}
},
"tma-limites-fonctions": {
"def": [
[
"Asymptote horizontale",
"Si lim f(x) = ℓ en +∞ (ou −∞), la droite y = ℓ."
],
[
"Asymptote verticale",
"Si lim_{x→a} f(x) = +∞ ou −∞, la droite x = a."
]
],
"regles": [
"En +∞ : x^{n} (n ≥ 1), √x, e^{x} → +∞ et 1/x^{n} → 0. En −∞ : e^{x} → 0.",
"En 0 : 1/x → +∞ à droite, −∞ à gauche : le côté compte.",
"Croissances comparées : e^{x}/x^{n} → +∞ en +∞ et x^{n}e^{x} → 0 en −∞.",
"Un quotient de polynômes se comporte en ±∞ comme le quotient des termes de plus haut degré.",
"Composition : pour e^{−x^{2}}, −x^{2} → −∞ puis e^{X} → 0, donc e^{−x^{2}} → 0."
],
"methode": {
"titre": "Pour une limite en une valeur interdite a",
"etapes": [
"Chercher la limite du numérateur.",
"Étudier le **signe** du dénominateur qui tend vers 0, à droite et à gauche de a.",
"Conclure par quotient, puis : « la droite x = a est asymptote verticale »."
]
},
"piege": "Dans (3x^{2} − x)/(1 − 2x^{2}), le terme dominant du dénominateur est −2x^{2} : la limite est −3/2, pas 3/2.",
"exemple": {
"enonce": "f(x) = (2x + 1)/(x − 3). Asymptotes ?",
"solution": [
"Quand x → 3 avec x > 3 : numérateur → 7, dénominateur → 0 en restant positif, donc f(x) → +∞ (et −∞ si x < 3).",
"La droite **x = 3** est asymptote verticale.",
"En ±∞, f(x) → 2 : la droite **y = 2** est asymptote horizontale."
]
}
},
"tma-continuite-tvi": {
"def": [
[
"Continuité en a",
"lim_{x→a} f(x) = f(a) : la courbe se trace sans lever le crayon."
]
],
"regles": [
"Polynômes, racine carrée, exponentielle… sont continues là où elles sont définies.",
"Dérivable ⇒ continue ; la réciproque est fausse (|x| en 0).",
"TVI : si f est continue sur [a ; b], pour tout k entre f(a) et f(b), f(x) = k a **au moins** une solution dans [a ; b].",
"Si en plus f est strictement monotone, la solution est **unique** (valable aussi avec les limites aux bornes).",
"Si u_{n} → ℓ et f continue en ℓ, f(u_{n}) → f(ℓ) ; si u_{n+1} = f(u_{n}) converge vers ℓ, alors ℓ = f(ℓ)."
],
"methode": {
"titre": "Pour montrer que f(x) = k a une unique solution sur I",
"etapes": [
"f est continue sur I (car dérivable).",
"f est strictement monotone sur I (tableau de variations).",
"k est compris entre les valeurs (ou limites) aux bornes.",
"Corollaire du TVI : unique solution α ; l'encadrer par balayage ou dichotomie."
]
},
"piege": "Le TVI donne l'existence, pas le nombre de solutions : sans stricte monotonie, il peut y en avoir plusieurs. On découpe alors selon le tableau de variations.",
"exemple": {
"enonce": "Montrer que x^{3} + x − 1 = 0 a une unique solution α dans [0 ; 1] et l'encadrer.",
"solution": [
"f est dérivable donc continue ; f′(x) = 3x^{2} + 1 > 0 : f strictement croissante.",
"f(0) = −1 < 0 < 1 = f(1) : unique solution α.",
"f(0,6) = −0,184 et f(0,7) = 0,043, donc **0,6 < α < 0,7**."
]
},
"medecine": "Si la concentration d'un médicament baisse de façon continue et strictement décroissante de 12 mg/L à 2 mg/L, le TVI garantit un unique instant où elle passe par le seuil de 4 mg/L ; décider quand redonner une dose reste une décision médicale."
},
"tma-convexite": {
"def": [
[
"Fonction convexe",
"Courbe en dessous de ses cordes, « en cuvette » (concave : au-dessus, « en dôme »)."
],
[
"Point d'inflexion",
"Point où la courbe traverse sa tangente ; la convexité y change."
]
],
"regles": [
"Composée : (v ∘ u)′ = (v′ ∘ u) × u′.",
"(e^{u})′ = u′e^{u} ; (u^{n})′ = nu′u^{n−1} ; (√u)′ = u′/(2√u) (u > 0).",
"Pour f deux fois dérivable : f convexe ⇔ f″ ≥ 0 ⇔ f′ croissante ⇔ courbe au-dessus de ses tangentes.",
"Si f″ s'annule **en changeant de signe** en a, le point d'abscisse a est un point d'inflexion.",
"L'exponentielle est convexe, donc au-dessus de sa tangente en 0 : e^{x} ≥ 1 + x."
],
"methode": {
"titre": "Pour étudier la convexité",
"etapes": [
"Calculer f′ puis f″.",
"Étudier le signe de f″.",
"Conclure : convexe où f″ ≥ 0, concave où f″ ≤ 0, inflexion où f″ change de signe."
]
},
"piege": "f″(a) = 0 ne suffit pas : il faut un changement de signe (pour x^{4}, f″(0) = 0 mais pas d'inflexion). Et convexe ne veut pas dire croissante.",
"exemple": {
"enonce": "Étudier la convexité de f(x) = x^{3} − 3x^{2}.",
"solution": [
"f′(x) = 3x^{2} − 6x, f″(x) = 6x − 6.",
"f″ < 0 avant 1, > 0 après : f concave sur ]−∞ ; 1], convexe sur [1 ; +∞[.",
"**Point d'inflexion d'abscisse 1** ; les zéros de f′ (0 et 2) sont des extremums."
]
}
},
"tma-logarithme": {
"def": [
[
"Logarithme népérien",
"Pour a > 0, ln a est l'unique réel x tel que e^{x} = a."
]
],
"regles": [
"ln est définie sur ]0 ; +∞[ seulement ; ln 1 = 0, ln e = 1 ; e^{ln a} = a et ln(e^{x}) = x.",
"ln(ab) = ln a + ln b ; ln(a/b) = ln a − ln b ; ln(a^{n}) = n ln a ; ln √a = ½ ln a.",
"ln′(x) = 1/x : ln est strictement croissante ; (ln u)′ = u′/u (u > 0).",
"ln x → −∞ en 0, → +∞ en +∞ ; ln x/x^{n} → 0 en +∞ et x^{n} ln x → 0 en 0.",
"ln a < ln b ⇔ a < b (a, b > 0)."
],
"methode": {
"titre": "Pour résoudre une équation avec ln",
"etapes": [
"Chercher d'abord le **domaine** où tout existe.",
"Regrouper avec les propriétés algébriques.",
"Résoudre, puis ne garder que les solutions du domaine."
]
},
"piege": "ln(a + b) n'est pas ln a + ln b ; ln 6 − ln 2 = ln 3, pas ln 4. Et diviser par ln 0,9 < 0 renverse l'inégalité.",
"exemple": {
"enonce": "Résoudre ln(x − 1) + ln(x + 1) = ln 3.",
"solution": [
"Domaine : x > 1.",
"ln((x − 1)(x + 1)) = ln 3, soit x^{2} − 1 = 3, donc x = 2 ou x = −2.",
"Seul 2 est dans le domaine : l'unique solution est **x = 2**."
]
},
"medecine": "Beaucoup de médicaments sont éliminés selon C(t) = C_{0}e^{−kt} ; leur demi-vie t_{1/2} = ln 2/k aide les médecins à choisir l'écart entre deux prises."
},
"tma-sinus-cosinus": {
"def": [
[
"Fonction paire / impaire",
"cos(−x) = cos x : cos est paire (symétrie par rapport à l'axe des ordonnées) ; sin(−x) = −sin x : sin est impaire (symétrie par rapport à l'origine)."
]
],
"regles": [
"cos(x + 2π) = cos x et sin(x + 2π) = sin x : période 2π ; valeurs dans [−1 ; 1].",
"sin′ = cos et cos′ = −sin.",
"(cos(ax + b))′ = −a sin(ax + b) ; (sin(ax + b))′ = a cos(ax + b).",
"Sur [−π ; π], cos x = cos α ⇔ x = α ou x = −α.",
"t ↦ sin(ωt) (ω > 0) a pour période 2π/ω."
],
"methode": {
"titre": "Pour étudier une fonction trigonométrique",
"etapes": [
"Réduire l'intervalle d'étude grâce à la période et la parité.",
"Dériver.",
"Ramener le signe de f′ à une inéquation lue sur le cercle.",
"Dresser le tableau de variations."
]
},
"piege": "Dériver cos(3x) en −sin(3x) oublie le facteur 3 : la dérivée est −3 sin(3x). Et ne pas oublier la solution −α.",
"exemple": {
"enonce": "Variations de f(x) = x − 2 sin x sur [0 ; π].",
"solution": [
"f′(x) = 1 − 2 cos x.",
"f′(x) ≥ 0 ⇔ cos x ≤ 1/2 ⇔ x ∈ [π/3 ; π].",
"f décroît sur [0 ; π/3], croît sur [π/3 ; π].",
"Minimum : f(π/3) = π/3 − √3 ≈ **−0,68**."
]
}
},
"tma-primitives-equadiff": {
"def": [
[
"Primitive de f",
"Fonction F dérivable sur I telle que F′ = f."
],
[
"Équation différentielle",
"Équation dont l'inconnue est une fonction, comme y′ = ay + b."
]
],
"regles": [
"Deux primitives d'une même fonction diffèrent d'une constante.",
"x^{n} → x^{n+1}/(n + 1) (n ≠ −1) ; 1/x → ln x et 1/√x → 2√x sur ]0 ; +∞[ ; e^{x} → e^{x} ; cos → sin ; sin → −cos.",
"u′e^{u} → e^{u} ; u′u^{n} → u^{n+1}/(n + 1) ; u′/u → ln u (u > 0).",
"y′ = ay : y = Ce^{ax}, C réel.",
"y′ = ay + b (a ≠ 0) : y = Ce^{ax} − b/a ; si a < 0, toutes tendent vers −b/a."
],
"methode": {
"titre": "Pour résoudre y′ = ay + b avec condition initiale",
"etapes": [
"Solution constante : −b/a.",
"Solutions générales : Ce^{ax} − b/a.",
"La condition initiale donne C."
]
},
"piege": "Écrire « e^{ax} + C » au lieu de « Ce^{ax} », ou prendre C = T(0) en oubliant la constante −b/a. Vérifie toujours en dérivant.",
"exemple": {
"enonce": "Un café refroidit selon T′ = −0,1T + 2, avec T(0) = 90 (t en min, T en °C). Trouver T.",
"solution": [
"Solution constante : 2/0,1 = 20.",
"T(t) = Ce^{−0,1t} + 20.",
"T(0) = C + 20 = 90, donc C = 70.",
"**T(t) = 70e^{−0,1t} + 20**, qui tend vers 20 °C."
]
}
},
"tma-integrales": {
"def": [
[
"Intégrale de f positive",
"∫_{a}^{b} f(x) dx : aire, en unités d'aire, entre la courbe, l'axe des abscisses et les droites x = a, x = b."
],
[
"Valeur moyenne",
"μ = (1/(b − a)) ∫_{a}^{b} f(x) dx."
]
],
"regles": [
"Si F est une primitive de f : ∫_{a}^{b} f(x) dx = F(b) − F(a) = [F(x)]_{a}^{b}.",
"Linéarité ; Chasles : ∫_{a}^{b} + ∫_{b}^{c} = ∫_{a}^{c}.",
"Si a ≤ b et f ≤ g sur [a ; b], alors ∫_{a}^{b} f ≤ ∫_{a}^{b} g. Là où f est négative, l'aire compte en négatif.",
"IPP : ∫_{a}^{b} uv′ = [uv]_{a}^{b} − ∫_{a}^{b} u′v.",
"Si f ≥ g sur [a ; b], l'aire entre les courbes est ∫_{a}^{b} (f − g)."
],
"methode": {
"titre": "Pour une intégration par parties",
"etapes": [
"Poser u et v′ (u : le facteur qui se simplifie en dérivant, un polynôme, ln x).",
"Calculer u′ et v.",
"Appliquer [uv]_{a}^{b} − ∫_{a}^{b} u′v."
]
},
"piege": "Si f est négative, ∫_{a}^{b} f est négative : l'aire entre la courbe et l'axe vaut alors −∫_{a}^{b} f.",
"exemple": {
"enonce": "Calculer ∫_{0}^{1} xe^{x} dx.",
"solution": [
"u = x, v′ = e^{x}, donc u′ = 1, v = e^{x}.",
"[xe^{x}]_{0}^{1} − ∫_{0}^{1} e^{x} dx = e − (e − 1).",
"Résultat : **1**."
]
}
},
"tmb-listes": {
"def": [
[
"k-uplet",
"Liste ordonnée de k éléments."
],
[
"Permutation",
"Façon d'ordonner tous les éléments d'un ensemble."
],
[
"Factorielle",
"n! = 1 × 2 × … × n, avec 0! = 1."
]
],
"regles": [
"Principe additif (ensembles disjoints, « ou ») : on additionne.",
"Principe multiplicatif (« puis ») : card(A × B) = card(A) × card(B).",
"k-uplets d'un ensemble à n éléments, répétitions permises : n^{k}.",
"Sans répétition : n(n − 1)…(n − k + 1) = n!/(n − k)! ; permutations : n!.",
"Un ensemble à n éléments a 2^{n} parties."
],
"methode": {
"titre": "Pour dénombrer",
"etapes": [
"L'ordre compte-t-il ?",
"Les répétitions sont-elles permises ? Oui : n^{k} ; non : n!/(n − k)! ; tous rangés : n!.",
"Nommer l'objet compté, citer le principe, calculer."
]
},
"piege": "« Au moins un » : passer par le contraire plutôt que compter « un, deux… » (doublons). Codes à 4 chiffres avec au moins un 0 : 10^{4} − 9^{4}.",
"exemple": {
"enonce": "Combien de codes à 4 chiffres contiennent au moins un 0 ?",
"solution": [
"Tous les codes : 10^{4} = 10 000.",
"Codes sans 0 : 9^{4} = 6 561.",
"10 000 − 6 561 = **3 439**."
]
}
},
"tmb-combinaisons": {
"def": [
[
"Combinaison",
"Partie à k éléments d'un ensemble à n éléments : pas d'ordre, pas de répétition. Notée (^{n}_{k}), « k parmi n »."
]
],
"regles": [
"(^{n}_{k}) = n(n − 1)…(n − k + 1)/k! = n!/(k!(n − k)!).",
"0 parmi n = 1 ; 1 parmi n = n ; 2 parmi n = n(n − 1)/2.",
"Symétrie : (^{n}_{k}) = (^{n}_{n−k}).",
"Pascal : (^{n}_{k}) + (^{n}_{k+1}) = (^{n+1}_{k+1}).",
"Somme d'une ligne : (^{n}_{0}) + … + (^{n}_{n}) = 2^{n}."
],
"methode": {
"titre": "Pour reconnaître une combinaison",
"etapes": [
"Tirage simultané, groupe, main de cartes, comité : l'ordre ne compte pas.",
"Compter « k parmi n », en multipliant pour des choix successifs.",
"« Au moins un » : total moins le cas « aucun »."
]
},
"piege": "Ne mélange pas listes et groupes : « un président et un trésorier » parmi 10 donne 10 × 9 = 90 (rôles différents) ; « deux représentants » parmi 10 donne 45.",
"exemple": {
"enonce": "Jeu de 32 cartes (4 as), mains de 5 cartes : combien en tout ? avec au moins un as ?",
"solution": [
"(^{32}_{5}) = 32 × 31 × 30 × 29 × 28/120 = 201 376.",
"Sans as : (^{28}_{5}) = 98 280.",
"Au moins un as : 201 376 − 98 280 = **103 096**."
]
}
},
"tmb-espace-vecteurs": {
"def": [
[
"Vecteurs colinéaires",
"L'un est un multiple de l'autre."
],
[
"Vecteurs coplanaires",
"L'un est combinaison linéaire des deux autres."
],
[
"Base de l'espace",
"Trois vecteurs non coplanaires : tout vecteur s'écrit de façon unique xi⃗ + yj⃗ + zk⃗."
]
],
"regles": [
"Droite : un point A et un vecteur directeur u⃗ non nul ; M ∈ d ⇔ AM⃗ = tu⃗.",
"Plan : un point A et deux vecteurs non colinéaires ; M ∈ plan ⇔ AM⃗ = au⃗ + bv⃗.",
"Colinéarité en coordonnées : le même coefficient pour les trois coordonnées.",
"Deux droites : coplanaires (sécantes ou parallèles) ou non coplanaires.",
"Deux plans : parallèles (éventuellement confondus) ou sécants selon une droite."
],
"methode": {
"titre": "Pour savoir si A, B, C, D sont coplanaires",
"etapes": [
"Chercher a, b tels que AD⃗ = aAB⃗ + bAC⃗ (AB⃗, AC⃗ non colinéaires).",
"Résoudre avec deux des trois équations.",
"Vérifier la troisième : si elle est fausse, les points ne sont pas coplanaires."
]
},
"piege": "Dans l'espace, deux droites qui ne se coupent pas ne sont pas forcément parallèles : elles peuvent être non coplanaires. Justifie toujours la coplanarité.",
"exemple": {
"enonce": "A(1 ; 0 ; 2), B(3 ; 1 ; 0), C(5 ; 2 ; −2) sont-ils alignés ?",
"solution": [
"AB⃗(2 ; 1 ; −2) et AC⃗(4 ; 2 ; −4).",
"AC⃗ = 2AB⃗ : vecteurs colinéaires.",
"**A, B, C sont alignés.**"
]
}
},
"tmb-espace-orthogonalite": {
"def": [
[
"Vecteur normal à un plan",
"Vecteur non nul qui dirige une droite orthogonale à ce plan."
],
[
"Projeté orthogonal H de M sur P",
"Point de P tel que MH⃗ soit normal à P ; MH est la distance de M à P."
]
],
"regles": [
"En base orthonormée : u⃗·v⃗ = xx′ + yy′ + zz′ et ‖u⃗‖ = √(x^{2} + y^{2} + z^{2}).",
"u⃗ et v⃗ orthogonaux ⇔ u⃗·v⃗ = 0.",
"Une droite est orthogonale à un plan si elle est orthogonale à **deux droites sécantes** de ce plan.",
"Deux droites orthogonales ne se coupent pas forcément (si oui : perpendiculaires).",
"cos(u⃗, v⃗) = u⃗·v⃗/(‖u⃗‖ × ‖v⃗‖)."
],
"methode": {
"titre": "Pour montrer qu'une droite est orthogonale à un plan",
"etapes": [
"Prendre deux vecteurs non colinéaires du plan.",
"Calculer les produits scalaires avec le vecteur directeur de la droite.",
"Les deux sont nuls : droite orthogonale au plan (un seul ne suffit pas)."
]
},
"piege": "u⃗·v⃗ est un nombre, pas un vecteur ; ‖u⃗‖ n'est pas la somme des coordonnées ; la formule xx′ + yy′ + zz′ n'est valable qu'en base orthonormée.",
"exemple": {
"enonce": "Cube d'arête 1, repère (A ; AB⃗, AD⃗, AE⃗), G(1 ; 1 ; 1). Montrer que (AG) ⊥ (BDE).",
"solution": [
"AG⃗(1 ; 1 ; 1), BD⃗(−1 ; 1 ; 0), BE⃗(−1 ; 0 ; 1).",
"AG⃗·BD⃗ = −1 + 1 + 0 = 0 et AG⃗·BE⃗ = −1 + 0 + 1 = 0.",
"AG⃗ est orthogonal à deux vecteurs non colinéaires du plan : **(AG) ⊥ (BDE)**."
]
}
},
"tmb-espace-equations": {
"def": [
[
"Représentation paramétrique",
"Droite par A, dirigée par u⃗(a ; b ; c) : x = x_{A} + at, y = y_{A} + bt, z = z_{A} + ct, t ∈ ℝ."
],
[
"Équation cartésienne d'un plan",
"ax + by + cz + d = 0, avec n⃗(a ; b ; c) non nul normal au plan."
]
],
"regles": [
"Plan par A normal à n⃗ : a(x − x_{A}) + b(y − y_{A}) + c(z − z_{A}) = 0.",
"Un point est sur une droite s'il existe un **même** t pour les trois coordonnées.",
"u⃗·n⃗ = 0 : d parallèle à P (ou incluse) ; sinon d coupe P en un point.",
"n⃗ et n⃗′ colinéaires : plans parallèles ; n⃗·n⃗′ = 0 : plans perpendiculaires.",
"Intersection droite-plan : remplacer x, y, z de la droite dans l'équation du plan, trouver t."
],
"methode": {
"titre": "Pour le projeté orthogonal H de M sur un plan P",
"etapes": [
"Paramétrer la droite passant par M et dirigée par n⃗.",
"La couper avec P : trouver t.",
"En déduire H, vérifier qu'il est dans P ; distance = MH."
]
},
"piege": "Dans l'espace, une seule équation cartésienne décrit un plan, pas une droite. Et une droite (ou un plan) a une infinité de représentations.",
"exemple": {
"enonce": "P : x + 2y + 2z − 9 = 0, M(2 ; 4 ; 4). Projeté H et distance de M à P ?",
"solution": [
"Droite : x = 2 + t, y = 4 + 2t, z = 4 + 2t.",
"(2 + t) + 2(4 + 2t) + 2(4 + 2t) − 9 = 0, soit 9 + 9t = 0, t = −1.",
"**H(1 ; 2 ; 2)** ; vérification : 1 + 4 + 4 − 9 = 0.",
"MH = ‖n⃗‖ = √(1 + 4 + 4) = **3**."
]
}
},
"tmb-binomiale": {
"def": [
[
"Épreuve de Bernoulli",
"Deux issues : succès (probabilité p) ou échec (1 − p)."
],
[
"Schéma de Bernoulli",
"Répétition de n épreuves de Bernoulli identiques et indépendantes."
]
],
"regles": [
"Le nombre X de succès suit ℬ(n ; p) : P(X = k) = (^{n}_{k}) p^{k}(1 − p)^{n−k}.",
"E(X) = np ; V(X) = np(1 − p) ; σ = √(np(1 − p)).",
"« Au moins un succès » : 1 − (1 − p)^{n}.",
"P(k ≤ X ≤ k′) = P(X ≤ k′) − P(X ≤ k − 1) ; P(X ≥ k) = 1 − P(X ≤ k − 1)."
],
"methode": {
"titre": "Pour justifier une loi binomiale",
"etapes": [
"Décrire l'épreuve : deux issues, succès de probabilité p.",
"Dire qu'on la répète n fois de façon identique et indépendante.",
"X compte les succès, donc X suit ℬ(n ; p)."
]
},
"piege": "Un tirage sans remise n'est pas un schéma de Bernoulli : les épreuves ne sont plus identiques et indépendantes.",
"exemple": {
"enonce": "10 lancers francs, réussite p = 0,3. P(X = 2) ? P(X ≥ 1) ? E(X) ?",
"solution": [
"P(X = 2) = 45 × 0,3^{2} × 0,7^{8} ≈ **0,233**.",
"P(X ≥ 1) = 1 − 0,7^{10} ≈ **0,972**.",
"E(X) = 10 × 0,3 = **3** ; V(X) = 2,1."
]
},
"medecine": "Si une intervention réussit avec une probabilité de 0,95, indépendamment d'un patient à l'autre, 20 interventions réussissent toutes avec une probabilité 0,95^{20} ≈ 0,36 : c'est pour ça qu'on suit les complications."
},
"tmb-sommes-va": {
"def": [
[
"Échantillon de taille n",
"Liste (X_{1} ; … ; X_{n}) de variables indépendantes de même loi (espérance μ, variance V)."
]
],
"regles": [
"E(X + Y) = E(X) + E(Y) et E(aX) = aE(X), **toujours**.",
"V(aX) = a^{2}V(X).",
"Si X et Y sont indépendantes : V(X + Y) = V(X) + V(Y).",
"S_{n} = X_{1} + … + X_{n} : E(S_{n}) = nμ, V(S_{n}) = nV, σ(S_{n}) = σ√n.",
"M_{n} = S_{n}/n : E(M_{n}) = μ, V(M_{n}) = V/n, σ(M_{n}) = σ/√n.",
"Binomiale : somme de n variables de Bernoulli, d'où E = np, V = np(1 − p)."
],
"methode": {
"titre": "Pour une variable compliquée",
"etapes": [
"L'écrire comme somme de variables simples.",
"Appliquer la linéarité de l'espérance.",
"Additionner les variances si les variables proviennent d'épreuves indépendantes."
]
},
"piege": "Les écarts types ne s'additionnent pas, ce sont les variances. Et V(2X) = 4V(X), alors que V(X_{1} + X_{2}) = 2V(X) : doubler une mise n'est pas jouer deux parties indépendantes.",
"exemple": {
"enonce": "Une partie rapporte G d'espérance −0,5 € et de variance 4. On joue 40 parties indépendantes. Gain total T ?",
"solution": [
"E(T) = 40 × (−0,5) = **−20 €**.",
"V(T) = 40 × 4 = 160.",
"σ(T) = √160 ≈ **12,6 €**."
]
}
},
"tmb-concentration": {
"def": [
[
"Inégalité de Bienaymé-Tchebychev",
"Si X a pour espérance μ et variance V, pour tout δ > 0 : P(|X − μ| ≥ δ) ≤ V/δ^{2}."
],
[
"Loi des grands nombres",
"P(|M_{n} − μ| ≥ δ) tend vers 0 quand n → +∞."
]
],
"regles": [
"Avec δ = kσ : P(|X − μ| ≥ kσ) ≤ 1/k^{2} (au moins 75 % à moins de 2σ, au moins 8/9 à moins de 3σ).",
"Concentration : P(|M_{n} − μ| ≥ δ) ≤ V/(nδ^{2}).",
"Forme complémentaire : P(|X − μ| < δ) ≥ 1 − V/δ^{2}.",
"L'inégalité vaut pour toutes les lois, donc elle est souvent loin d'être optimale ; si V/δ^{2} ≥ 1, elle n'apprend rien."
],
"methode": {
"titre": "Pour appliquer l'inégalité",
"etapes": [
"Identifier μ et V (de X ou de l'échantillon).",
"Écrire l'événement sous la forme |… − μ| ≥ δ.",
"Appliquer l'inégalité.",
"Conclure dans le contexte."
]
},
"piege": "Le contraire de |X − μ| ≥ δ est |X − μ| < δ, soit μ − δ < X < μ + δ (inégalités strictes). Et n trouvé est une condition **suffisante** : un n plus petit peut convenir.",
"exemple": {
"enonce": "Pièce équilibrée, M_{n} fréquence de pile. Quel n garantit P(|M_{n} − 0,5| ≥ 0,05) ≤ 0,05 ?",
"solution": [
"μ = 0,5 et V = 0,5 × 0,5 = 0,25.",
"Il suffit que 0,25/(n × 0,05^{2}) ≤ 0,05, soit 100/n ≤ 0,05.",
"Donc **n ≥ 2 000**."
]
}
},
"pc-quantite": {
"def": [
[
"Mole",
"Paquet de N_{A} = 6,02×10^{23} entités (constante d'Avogadro, en mol^{−1})."
],
[
"Masse molaire M",
"Masse d'une mole d'entités (g/mol) : somme des masses molaires atomiques."
],
[
"Volume molaire V_{m}",
"Volume d'une mole de gaz (L/mol), le même pour tous les gaz à T et P données."
]
],
"regles": [
"N = n × N_{A}.",
"Masse : n = m/M ; liquide pur : m = ρ × V.",
"Gaz : n = V/V_{m}.",
"Solution : n = C × V, avec C en mol/L.",
"Concentration en masse : C_{m} = C × M (g/L).",
"Résultat avec autant de chiffres significatifs que la donnée la moins précise."
],
"methode": {
"titre": "Pour calculer une quantité de matière",
"etapes": [
"Je relève les données et je convertis (g, L, mol/L) : 250 mL = 0,250 L.",
"J'écris la formule littérale et j'isole la grandeur cherchée.",
"Je calcule, puis je vérifie l'unité par analyse dimensionnelle : g ÷ (g/mol) = mol.",
"Je contrôle l'ordre de grandeur."
]
},
"piege": "Diviser à l'envers : n = **m/M**, pas M/m ni m × M. Et l'indice multiplie l'atome qui le précède : M(H_{2}O) = 2 × 1,0 + 16,0 = 18,0 g/mol.",
"exemple": {
"enonce": "Quelle masse de NaCl (M = 58,5 g/mol) peser pour préparer 100,0 mL de solution à 0,050 mol/L ?",
"solution": [
"n = C × V = 0,050 × 0,1000 = 5,0×10^{−3} mol.",
"m = n × M = 5,0×10^{−3} × 58,5 = **0,29 g**.",
"On dissout ce sel dans une fiole jaugée de 100,0 mL et on complète au trait."
]
},
"medecine": "Le sérum physiologique contient 9 g de NaCl par litre (0,9 %) : 9 ÷ 58,5 ≈ 0,154 mol/L, une solution isotonique au plasma."
},
"pc-absorbance": {
"def": [
[
"Spectre d'absorption",
"Courbe de l'absorbance A en fonction de la longueur d'onde λ ; son maximum λ_{max} donne la couleur la plus absorbée."
],
[
"Absorbance A",
"Grandeur **sans unité**, mesurée au spectrophotomètre."
],
[
"Gamme étalon",
"Solutions de concentrations connues dont on mesure A pour tracer A = f(C)."
]
],
"regles": [
"Une solution paraît de la **couleur complémentaire** de celle qu'elle absorbe le plus.",
"Complémentaires : rouge/cyan, vert/magenta, bleu/jaune.",
"Loi de Beer-Lambert (solution diluée) : A = k × C, avec k = ε × ℓ.",
"On mesure à λ_{max} (mesure la plus sensible), après avoir fait le « blanc » avec le solvant.",
"Solution diluée F fois avant la mesure : on multiplie C par F."
],
"methode": {
"titre": "Pour doser par étalonnage",
"etapes": [
"Je justifie le choix de λ_{max} grâce au spectre.",
"Je trace la droite A = f(C), je vérifie qu'elle passe par l'origine et je lis k (coefficient directeur).",
"Je calcule C = A/k pour la solution inconnue.",
"Je remonte à la solution d'origine (× F), puis C_{m} = C × M si on demande une masse."
]
},
"piege": "Une absorbance plus grande que celle du plus grand étalon ne se lit pas en prolongeant la droite : on dilue la solution et on recommence.",
"exemple": {
"enonce": "Gamme : A = 0,40 pour C = 2,0 mmol/L. Une solution diluée 10 fois donne A = 0,30. Concentration d'origine ?",
"solution": [
"k = 0,40/2,0 = 0,20 L/mmol.",
"Dans la cuve : C = 0,30/0,20 = 1,5 mmol/L.",
"Solution d'origine : 1,5 × 10 = **15 mmol/L**."
]
},
"medecine": "L'oxymètre de pouls envoie de la lumière rouge (vers 660 nm) et infrarouge (vers 940 nm) : le rapport des deux absorbances de l'hémoglobine donne la saturation en oxygène, sans prise de sang."
},
"pc-redox": {
"def": [
[
"Oxydant",
"Espèce capable de **capter** un ou plusieurs électrons."
],
[
"Réducteur",
"Espèce capable de **céder** un ou plusieurs électrons."
],
[
"Couple Ox/Red",
"Un oxydant et le réducteur qu'il devient, l'oxydant écrit en premier (Cu^{2+}/Cu)."
]
],
"regles": [
"Demi-équation : Ox + n e^{−} = Red, par exemple Cu^{2+} + 2 e^{−} = Cu.",
"Le réducteur subit une **oxydation** ; l'oxydant subit une **réduction**.",
"Une réaction d'oxydoréduction associe deux couples : les électrons cédés par l'un sont captés par l'autre.",
"L'équation finale ne contient aucun électron et conserve éléments et charges."
],
"methode": {
"titre": "Pour écrire l'équation d'oxydoréduction",
"etapes": [
"J'écris la demi-équation de chaque couple dans le sens où il réagit.",
"J'ajuste les éléments (en milieu acide : O avec H_{2}O, puis H avec H^{+}), puis les charges avec e^{−}.",
"Je multiplie pour avoir autant d'électrons cédés que captés.",
"J'additionne et je vérifie éléments et charges."
]
},
"piege": "Un oxydant ne contient pas forcément d'oxygène : la définition porte sur les **électrons**. Et Cu^{2+}/Zn n'est pas un couple.",
"exemple": {
"enonce": "Écrire l'équation entre MnO_{4}^{−} (couple MnO_{4}^{−}/Mn^{2+}) et Fe^{2+} (couple Fe^{3+}/Fe^{2+}) en milieu acide.",
"solution": [
"MnO_{4}^{−} + 8 H^{+} + 5 e^{−} = Mn^{2+} + 4 H_{2}O (charges : −1 + 8 − 5 = +2 de chaque côté).",
"Fe^{2+} = Fe^{3+} + e^{−}, multipliée par 5.",
"**MnO_{4}^{−} + 5 Fe^{2+} + 8 H^{+} → Mn^{2+} + 5 Fe^{3+} + 4 H_{2}O.**"
]
},
"medecine": "Beaucoup d'antiseptiques sont des oxydants : le diiode I_{2} de la povidone iodée (avant une incision), l'ion hypochlorite ClO^{−} du soluté de Dakin (plaies), l'eau oxygénée H_{2}O_{2} ; ils oxydent des molécules indispensables aux microbes."
},
"pc-avancement": {
"def": [
[
"Avancement x",
"Nombre de « fournées » de la réaction, en mol."
],
[
"Réactif limitant",
"Réactif qui s'épuise le premier ; il fixe l'avancement maximal x_{max}."
],
[
"Mélange stœchiométrique",
"Réactifs dans les proportions de l'équation : n(A)/a = n(B)/b ; tous s'épuisent ensemble."
]
],
"regles": [
"Dans le tableau : réactif n_{0} − ax, produit n_{0} + cx.",
"x_{max} : le plus petit x qui annule un réactif.",
"Transformation totale : x_{f} = x_{max} ; non totale : x_{f} < x_{max}.",
"Non totale : on tire x_{f} d'une mesure de l'état final."
],
"methode": {
"titre": "Pour faire un bilan de matière",
"etapes": [
"J'écris l'équation ajustée.",
"Je calcule les quantités initiales (n = m/M, C × V…).",
"Je remplis le tableau et je résous n_{0} − ax = 0 pour chaque réactif.",
"Je garde le plus petit x : x_{max} et réactif limitant.",
"J'écris l'état final et je conclus en phrase."
]
},
"piege": "Le limitant n'est pas forcément le réactif dont on a le moins de moles : on compare les quantités **divisées par les coefficients**.",
"exemple": {
"enonce": "CH_{4} + 2 O_{2} → CO_{2} + 2 H_{2}O avec 1,0 mol de CH_{4} et 1,5 mol de O_{2}. État final ?",
"solution": [
"1,0 − x = 0 donne 1,0 mol ; 1,5 − 2x = 0 donne 0,75 mol.",
"x_{max} = 0,75 mol : **O_{2} limitant** (bien qu'il y ait plus de O_{2}).",
"État final : CH_{4} 0,25 mol ; O_{2} 0 ; CO_{2} 0,75 mol ; H_{2}O 1,5 mol."
]
}
},
"pc-titrage": {
"def": [
[
"Titrage",
"Dosage destructif : on fait réagir l'espèce titrée avec une solution titrante de concentration connue, versée à la burette."
],
[
"Équivalence",
"Moment où titré et titrant ont été introduits en proportions stœchiométriques : le réactif limitant change."
],
[
"Volume équivalent V_{E}",
"Volume de titrant versé à l'équivalence."
]
],
"regles": [
"Avant l'équivalence, le titrant est limitant ; après, c'est l'espèce titrée.",
"Pour a A (titré) + b B (titrant) : n(A)/a = C_{B} × V_{E}/b.",
"Un changement de couleur repère l'équivalence (MnO_{4}^{−} violet : teinte persistante).",
"Diiode et thiosulfate : n(I_{2}) = n(S_{2}O_{3}^{2−})_{E}/2 ; l'empois d'amidon rend la décoloration plus nette."
],
"methode": {
"titre": "Pour exploiter un titrage",
"etapes": [
"J'écris l'équation support ajustée.",
"J'écris la relation à l'équivalence littéralement, avec les coefficients.",
"Je calcule n ou C, volumes en litres.",
"Je reviens à l'échantillon (prise d'essai, m = n × M)."
]
},
"piege": "Oublier les coefficients : un ion MnO_{4}^{−} réagit avec 5 ions Fe^{2+}, donc n(Fe^{2+}) = **5** × n(MnO_{4}^{−})_{E}, et non l'inverse.",
"exemple": {
"enonce": "20,0 mL de Fe^{2+} titrés par MnO_{4}^{−} à 0,020 mol/L ; V_{E} = 12,0 mL. C(Fe^{2+}) ?",
"solution": [
"n(MnO_{4}^{−})_{E} = 0,020 × 0,0120 = 2,4×10^{−4} mol.",
"n(Fe^{2+}) = 5 × 2,4×10^{−4} = 1,2×10^{−3} mol.",
"C = 1,2×10^{−3}/0,0200 = **6,0×10^{−2} mol/L**."
]
}
},
"pc-lewis": {
"def": [
[
"Doublet liant",
"Paire d'électrons entre deux atomes : une liaison covalente."
],
[
"Doublet non liant",
"Paire d'électrons portée par un seul atome."
],
[
"Électronégativité χ",
"Tendance d'un atome à attirer les électrons d'une liaison ; le fluor est le plus électronégatif."
]
],
"regles": [
"Règle de l'octet (8 électrons), sauf H : règle du duet (2). Doublet manquant : lacune.",
"Électrons de valence : −1 par charge +, +1 par charge −.",
"Les doublets se repoussent : 4 directions → tétraédrique (CH_{4}), pyramidale si 1 non liant (NH_{3}), coudée si 2 (H_{2}O) ; 2 directions → linéaire (CO_{2}).",
"Liaison polarisée si Δχ ≥ 0,4 : δ− sur l'atome le plus électronégatif ; C–H (Δχ = 0,35) non polarisée.",
"Molécule polaire si les centres des charges partielles + et − ne coïncident pas."
],
"methode": {
"titre": "Pour prévoir la polarité d'une molécule",
"etapes": [
"Schéma de Lewis : électrons de valence, doublets, octet/duet vérifiés.",
"Géométrie : directions autour de l'atome central et doublets non liants.",
"Liaisons polarisées (Δχ), puis : les charges partielles se compensent-elles par symétrie ?"
]
},
"piege": "Liaisons polarisées ne veut pas dire molécule polaire : CO_{2} (linéaire) et CH_{4} sont **apolaires**. On ne conclut jamais sans la géométrie.",
"exemple": {
"enonce": "NH_{3} est-elle polaire ? (χ(N) = 3,04 ; χ(H) = 2,20)",
"solution": [
"5 + 3 = 8 électrons : 3 doublets liants, 1 non liant sur N.",
"Géométrie **pyramidale** (pas tétraédrique).",
"Δχ = 0,84 : liaisons polarisées, N porte δ−.",
"Pyramide non symétrique : NH_{3} est **polaire**."
]
}
},
"pc-cohesion": {
"def": [
[
"Pont hydrogène",
"Liaison entre un H lié à N, O ou F et un doublet non liant d'un autre N, O ou F ; la plus forte des interactions entre molécules."
],
[
"Miscibles",
"Deux liquides qui se mélangent en une seule phase (eau et éthanol)."
],
[
"Amphiphile",
"Entité à tête hydrophile et chaîne lipophile, comme un savon."
]
],
"regles": [
"Cohésion : interactions électrostatiques (solides ioniques), Van der Waals ou ponts hydrogène (solides moléculaires).",
"« Qui se ressemble s'assemble » : solvant polaire pour espèces ioniques ou polaires, apolaire pour espèces apolaires.",
"Dissolution d'un solide ionique : dissociation, solvatation, dispersion.",
"L'équation de dissolution respecte la neutralité : CaCl_{2}(s) → Ca^{2+}(aq) + 2 Cl^{−}(aq).",
"Solvant extracteur : non miscible au premier, dissout mieux l'espèce, le moins dangereux possible."
],
"methode": {
"titre": "Pour justifier une solubilité",
"etapes": [
"Je nomme les entités et leur caractère (ionique, polaire, apolaire).",
"Je dis quelle interaction est possible avec le solvant.",
"Je conclus : soluble ou non, miscible ou non."
]
},
"piege": "Oublier les coefficients de la dissolution : CaCl_{2} à 0,10 mol/L donne [Cl^{−}] = 2 × 0,10 = **0,20 mol/L**, pas 0,10.",
"exemple": {
"enonce": "Dans une ampoule à décanter, on agite de l'eau iodée avec du cyclohexane (densité 0,78). Que se passe-t-il ?",
"solution": [
"Le diiode, apolaire, est très soluble dans le cyclohexane, peu dans l'eau.",
"Le cyclohexane, moins dense, forme la phase supérieure.",
"Elle se colore en violet-rose et la phase aqueuse pâlit : **le diiode est extrait**."
]
}
},
"pc-organique": {
"def": [
[
"Formule brute",
"Compte les atomes : C_{2}H_{6}O."
],
[
"Formule semi-développée",
"Montre les liaisons sauf celles avec H : CH_{3}–CH_{2}–OH."
],
[
"Groupe caractéristique",
"Groupe d'atomes qui fixe la famille et les propriétés."
]
],
"regles": [
"Alcool –OH (-ol) ; aldéhyde –CHO en bout de chaîne (-al) ; cétone C=O dans la chaîne (-one) ; acide –COOH (acide …-oïque).",
"Chaînes : méth- 1 C, éth- 2, prop- 3, but- 4, pent- 5, hex- 6 ; le groupe reçoit le plus petit numéro.",
"Spectre IR : transmittance en fonction du nombre d'onde σ = 1/λ (cm^{−1}).",
"C=O : 1 650 à 1 750 cm^{−1}, bande fine et intense.",
"O–H alcool : 3 200 à 3 400 cm^{−1}, large ; O–H acide : 2 500 à 3 200 cm^{−1}, très large."
],
"methode": {
"titre": "Pour identifier une famille sur un spectre IR",
"etapes": [
"Bande fine et intense vers 1 700 cm^{−1} ? Alors C=O.",
"Bande large vers 3 200-3 400 sans C=O : alcool ; très large de 2 500 à 3 200 avec C=O : acide.",
"C=O sans O–H : aldéhyde ou cétone ; la formule semi-développée tranche."
]
},
"piege": "Le carbone de –COOH compte dans la chaîne : CH_{3}–COOH a 2 carbones, c'est l'acide **éthanoïque**. Et -ol (alcool) ≠ -al (aldéhyde).",
"exemple": {
"enonce": "Un spectre présente une bande large à 3 300 cm^{−1}, des bandes vers 2 900 cm^{−1} et aucune vers 1 700 cm^{−1}. Famille ?",
"solution": [
"Bande large à 3 300 cm^{−1} : O–H ; vers 2 900 cm^{−1} : C–H.",
"Pas de bande vers 1 700 cm^{−1} : pas de C=O.",
"La molécule est un **alcool**."
]
}
},
"pc-synthese": {
"def": [
[
"Montage à reflux",
"Chauffage avec réfrigérant : on accélère la transformation sans perdre de matière."
],
[
"Recristallisation",
"Purification d'un solide par différence de solubilité à chaud et à froid."
],
[
"Rendement η",
"Rapport de ce qu'on obtient au maximum possible, entre 0 et 100 %."
]
],
"regles": [
"Quatre étapes : transformation, isolement, purification, analyse.",
"Isolement : filtration (Büchner) pour un solide, extraction et décantation pour un liquide.",
"Analyse : CCM (produit pur = une seule tache), température de fusion (banc Kofler : un produit impur fond plus bas), spectre IR.",
"η = n_{obtenue}/n_{max} = m_{obtenue}/m_{max}, n_{max} tiré de x_{max}.",
"Un rendement supérieur à 100 % signale un produit humide ou impur."
],
"methode": {
"titre": "Pour calculer un rendement",
"etapes": [
"J'écris l'équation ajustée et les quantités initiales.",
"Je trouve le réactif limitant et x_{max}.",
"Je calcule n_{max} du produit, puis m_{max} = n_{max} × M.",
"η = m_{obtenue}/m_{max}, en %."
]
},
"piege": "Ne pas inverser la fraction : η = m_{obtenue}/m_{max} ; avec m_{max}/m_{obtenue}, on dépasse 100 %. La masse ne se conserve pas d'une espèce à l'autre : on passe par les moles.",
"exemple": {
"enonce": "Synthèse de l'aspirine (M = 180,0 g/mol) à partir de 2,76 g d'acide salicylique (M = 138,0 g/mol), anhydride en excès, coefficients 1. On obtient 2,70 g sec. Rendement ?",
"solution": [
"n = 2,76/138,0 = 0,0200 mol = x_{max}.",
"m_{max} = 0,0200 × 180,0 = 3,60 g.",
"η = 2,70/3,60 = 0,750, soit **75,0 %**."
]
}
},
"pc-combustion": {
"def": [
[
"Combustion",
"Oxydoréduction entre un combustible (réducteur) et le dioxygène (oxydant, comburant)."
],
[
"Énergie de liaison",
"Énergie à fournir pour rompre une mole de liaisons (kJ/mol)."
],
[
"Pouvoir calorifique PC",
"Énergie libérée par la combustion d'un kilogramme de combustible (J/kg)."
]
],
"regles": [
"Combustion complète d'un alcane ou d'un alcool : CO_{2} + H_{2}O seulement. Si O_{2} manque : CO toxique et suies.",
"Ajuster C, puis H, puis O (sans oublier l'O de l'alcool).",
"E_{r} = Σ E(rompues) − Σ E(formées), négative pour une réaction exothermique.",
"PC = |E_{r}|/M ; Q = n × |E_{r}| = m × PC."
],
"methode": {
"titre": "Pour estimer E_{r}",
"etapes": [
"J'écris l'équation ajustée et les schémas de Lewis pour compter les liaisons.",
"Je multiplie par les coefficients stœchiométriques.",
"Rompues moins formées, signe compris : négatif, exothermique."
]
},
"piege": "Inverser l'ordre : c'est rompues **moins** formées. Pour le méthane, on trouve −804 kJ/mol, pas +804.",
"exemple": {
"enonce": "E_{r} de CH_{4} + 2 O_{2} → CO_{2} + 2 H_{2}O ? (C–H 415, O=O 498, C=O 804, O–H 463 kJ/mol)",
"solution": [
"Rompues : 4 × 415 + 2 × 498 = 2 656 kJ.",
"Formées : 2 × 804 + 4 × 463 = 3 460 kJ.",
"E_{r} = 2 656 − 3 460 = **−804 kJ/mol** : exothermique.",
"PC = 804 ÷ 16,0 = 50,3 kJ/g, soit environ 50 MJ/kg."
]
}
},
"pc-champs": {
"def": [
[
"Charge élémentaire",
"e = 1,6×10^{−19} C ; toute charge en est un multiple."
],
[
"Champ",
"Propriété de l'espace : g⃗ (N/kg) ou E⃗ (N/C) donne la force subie en chaque point."
],
[
"Ligne de champ",
"Courbe tangente en chaque point au vecteur champ, orientée dans son sens."
]
],
"regles": [
"Charges de même signe : répulsion ; de signes contraires : attraction.",
"Coulomb : F = k·|q_{A}·q_{B}|/d^{2}, k = 9,0×10^{9} N·m^{2}·C^{−2}.",
"Gravitation, toujours attractive : F = G·m_{A}·m_{B}/d^{2}, G = 6,67×10^{−11} N·m^{2}·kg^{−2}.",
"F⃗ = q·E⃗ (opposée à E⃗ si q < 0) et F⃗ = m·g⃗, avec g = G·M_{T}/R^{2}.",
"En 1/d^{2} : distance doublée, force divisée par 4."
],
"methode": {
"titre": "Pour calculer une force",
"etapes": [
"Je convertis : mètres, coulombs (1 µC = 10^{−6} C).",
"J'écris la loi littérale.",
"Je calcule avec les puissances de 10, d au carré.",
"Je donne direction et sens : attraction ou répulsion."
]
},
"piege": "Ne pas élever d au carré ou garder des centimètres. Et ne pas confondre champ (N/C, N/kg) et force (N).",
"exemple": {
"enonce": "q_{A} = 2,0 µC et q_{B} = 3,0 µC sont à 30 cm. Force ?",
"solution": [
"F = 9,0×10^{9} × (2,0×10^{−6} × 3,0×10^{−6}) / (0,30)^{2}.",
"F = 5,4×10^{−2} / 9,0×10^{−2} = **0,60 N**.",
"Même signe : répulsion."
]
}
},
"pc-fluides": {
"def": [
[
"Pression P",
"Due aux chocs des molécules sur les parois, en Pa ; 1 bar = 10^{5} Pa, 1 hPa = 100 Pa."
],
[
"Force pressante",
"Force perpendiculaire à la surface, dirigée vers elle : F = P·S."
],
[
"Masse volumique",
"ρ = m/V (kg/m^{3}) : eau ≈ 1,0×10^{3}, air ≈ 1,2."
]
],
"regles": [
"T(K) = θ(°C) + 273,15.",
"Mariotte (gaz, quantité et température fixées) : P_{1}·V_{1} = P_{2}·V_{2}.",
"Liquide au repos, z vers le haut : P_{2} − P_{1} = ρ·g·(z_{1} − z_{2}).",
"La pression augmente avec la profondeur ; même hauteur, même pression.",
"Au niveau de la mer : P ≈ 1,013×10^{5} Pa."
],
"methode": {
"titre": "Pour résoudre un problème de pression",
"etapes": [
"Je convertis en SI (1 L = 10^{−3} m^{3} ; 1 cm^{2} = 10^{−4} m^{2}) ; pour Mariotte, V peut rester en mL.",
"Je vérifie les conditions de validité de la loi.",
"J'oriente z vers le haut et je vérifie qu'un point plus profond a une pression plus grande."
]
},
"piege": "ρ·g·h n'est que l'**augmentation** de pression : il faut ajouter la pression de surface pour avoir la pression totale.",
"exemple": {
"enonce": "Pression à 10 m sous l'eau (ρ = 1,0×10^{3} kg/m^{3}, 1,013×10^{5} Pa en surface) ?",
"solution": [
"Augmentation : 1,0×10^{3} × 9,81 × 10 ≈ 9,8×10^{4} Pa.",
"P ≈ 1,013×10^{5} + 9,8×10^{4} ≈ **2,0×10^{5} Pa**, environ le double.",
"Mariotte : un ballon d'air souple y voit son volume réduit environ de moitié."
]
},
"medecine": "Une poche de perfusion 80 cm au-dessus du bras crée une surpression ρgΔz ≈ 1 000 × 9,81 × 0,80 ≈ 7,8 kPa, environ 59 mmHg (1 mmHg ≈ 133 Pa), assez pour vaincre la pression d'une veine."
},
"pc-mouvement": {
"def": [
[
"Inertie",
"Plus la masse est grande, moins la vitesse change pour une même force."
],
[
"Δv⃗",
"Variation du vecteur vitesse : v⃗_{2} − v⃗_{1}."
]
],
"regles": [
"Entre deux instants voisins : m·Δv⃗/Δt ≈ ΣF⃗.",
"Δv⃗ a la direction et le sens de ΣF⃗.",
"ΣF⃗ = 0⃗ : repos ou mouvement rectiligne uniforme (principe d'inertie).",
"Chute libre : Δv⃗/Δt ≈ g⃗, indépendant de la masse.",
"Mouvement circulaire uniforme : Δv⃗ et ΣF⃗ pointent vers le centre."
],
"methode": {
"titre": "Pour relier forces et vitesse",
"etapes": [
"Je précise système, référentiel (terrestre, supposé galiléen) et forces.",
"J'écris la relation vectorielle.",
"Forces connues : Δv ≈ ΣF·Δt/m ; mouvement connu : ΣF ≈ m·Δv/Δt."
]
},
"piege": "C'est Δv⃗, pas v⃗, qui a le sens de la force : un objet qui freine subit une force opposée à sa vitesse. En virage à vitesse constante, la force n'est pas nulle.",
"exemple": {
"enonce": "Une voiture de 1 200 kg passe de 20 m/s à 14 m/s en 1,0 s en ligne droite. Force résultante ?",
"solution": [
"Δv = 14 − 20 = −6,0 m/s.",
"|ΣF| ≈ 1 200 × 6,0 / 1,0 = **7,2×10^{3} N**.",
"Dirigée vers l'arrière."
]
}
},
"pc-electricite": {
"def": [
[
"Intensité",
"Débit de charges : I = Q/Δt (A, C, s)."
],
[
"Source réelle",
"Source idéale E en série avec une résistance interne r."
],
[
"Effet Joule",
"Conversion de l'énergie électrique en énergie thermique dans un conducteur ohmique."
]
],
"regles": [
"P = U·I ; E = P·Δt (J avec W et s ; kWh avec kW et h ; 1 kWh = 3,6×10^{6} J).",
"Source réelle : U = E − r·I.",
"Effet Joule : P_{J} = R·I^{2}.",
"Bilan : E·I = U·I + r·I^{2}.",
"Rendement : η = P_{utile}/P_{reçue} < 1."
],
"methode": {
"titre": "Pour faire un bilan énergétique",
"etapes": [
"Je dessine la chaîne énergétique : reçue → convertisseur → utile + pertes.",
"Je vérifie que la somme des sorties égale l'entrée.",
"Je garde des unités cohérentes."
]
},
"piege": "Écrire U = E + r·I : la tension disponible est **plus petite** que E. Et ne pas oublier le carré dans R·I^{2}.",
"exemple": {
"enonce": "Pile E = 4,5 V, r = 1,5 Ω, I = 0,40 A. Tension, puissances et rendement ?",
"solution": [
"U = 4,5 − 1,5 × 0,40 = 3,9 V.",
"Produite : 4,5 × 0,40 = 1,8 W ; fournie : 3,9 × 0,40 = 1,56 W.",
"Perdue : 1,5 × 0,40^{2} = 0,24 W ; 1,56 + 0,24 = 1,8 W.",
"η = 1,56/1,8 ≈ **0,87**."
]
},
"medecine": "Un défibrillateur délivre environ 150 à 200 J chez l'adulte en quelques millisecondes : 200 J en 10 ms, c'est P = 200 ÷ 0,010 = 20 000 W."
},
"pc-energie-mecanique": {
"def": [
[
"Énergie mécanique",
"E_{m} = E_{c} + E_{pp}."
],
[
"Force conservative",
"Force dont le travail ne dépend pas du chemin (le poids)."
]
],
"regles": [
"E_{c} = (1/2)·m·v^{2} ; E_{pp} = m·g·z (z vers le haut).",
"W_{AB}(F⃗) = F·AB·cos α : moteur si α < 90°, nul si 90°, résistant si α > 90°.",
"Poids : W_{AB} = m·g·(z_{A} − z_{B}) ; frottement constant : W = −f·AB.",
"Théorème de l'énergie cinétique : ΔE_{c} = ΣW_{AB}(F⃗).",
"ΔE_{m} = travail des forces non conservatives : sans frottement E_{m} se conserve, avec frottements elle diminue."
],
"methode": {
"titre": "Pour résoudre un problème d'énergie",
"etapes": [
"Je précise système, référentiel et forces.",
"Sans frottement : conservation de E_{m} ; sinon TEC ou bilan ΔE_{m}.",
"J'écris les énergies en A et en B, puis je résous."
]
},
"piege": "Oublier le carré de v ou laisser v en km/h (90 km/h = 25 m/s). Doubler v multiplie E_{c} par **4**.",
"exemple": {
"enonce": "Une skateuse de 50 kg part au repos de z = 4,0 m et arrive en bas à 8,0 m/s. Travail des frottements ?",
"solution": [
"E_{m} initiale = 50 × 9,81 × 4,0 ≈ 1 962 J.",
"E_{m} finale = (1/2) × 50 × 8,0^{2} = 1 600 J.",
"W = 1 600 − 1 962 ≈ **−3,6×10^{2} J** (résistant)."
]
}
},
"pc-ondes": {
"def": [
[
"Onde mécanique progressive",
"Propagation d'une perturbation dans un milieu matériel, sans transport de matière mais avec transport d'énergie."
],
[
"Célérité v",
"Vitesse de propagation : v = d/Δt ; dépend du milieu."
],
[
"Longueur d'onde λ",
"Plus petite distance entre deux points qui vibrent en phase."
]
],
"regles": [
"Transversale : le milieu bouge perpendiculairement (corde) ; longitudinale : parallèlement (son).",
"Retard : τ = d/v. Son : ≈ 340 m/s dans l'air, ≈ 1 500 m/s dans l'eau.",
"Onde périodique : période T (temps), f = 1/T ; λ = v·T = v/f.",
"Représentation temporelle → T ; spatiale → λ.",
"Écho : la distance vaut v × t / 2 (aller et retour)."
],
"methode": {
"titre": "Pour exploiter une représentation d'onde",
"etapes": [
"J'identifie l'axe : secondes → T ; mètres → λ.",
"Je mesure sur plusieurs motifs (5λ, puis ÷ 5).",
"J'applique λ = v·T en unités SI."
]
},
"piege": "Oublier l'aller-retour d'un écho : un sonar qui reçoit l'écho après 0,40 s dans l'eau mesure 1 500 × 0,40 / 2 = 3,0×10^{2} m, pas 6,0×10^{2} m.",
"exemple": {
"enonce": "Longueur d'onde d'un son de 440 Hz dans l'air (340 m/s) ?",
"solution": [
"λ = v/f = 340/440.",
"λ ≈ **0,77 m**."
]
},
"medecine": "En échographie, les ultrasons vont à environ 1 540 m/s dans les tissus mous : un écho revenu après 65 µs vient de d = 1 540 × 65×10^{−6} / 2 ≈ 5,0 cm de profondeur."
},
"pc-lentilles": {
"def": [
[
"Distance focale f′",
"f′ = OF′, positive pour une lentille convergente."
],
[
"Vergence",
"C = 1/f′, en dioptries (δ) avec f′ en mètres."
],
[
"Image réelle",
"Image recueillie sur un écran ; une image virtuelle se voit seulement à travers la lentille."
]
],
"regles": [
"Rayons : par O, non dévié ; parallèle à l'axe, ressort par F′ ; par F, ressort parallèle.",
"Conjugaison : 1/OA′ − 1/OA = 1/f′ (grandeurs algébriques ; OA < 0 pour un objet réel).",
"Grandissement : γ = A′B′/AB = OA′/OA.",
"OA′ > 0 : réelle ; OA′ < 0 : virtuelle ; γ < 0 : renversée ; |γ| > 1 : agrandie.",
"Objet entre F et O : image virtuelle, droite, agrandie (loupe)."
],
"methode": {
"titre": "Pour calculer une image",
"etapes": [
"J'écris les valeurs avec leur signe.",
"J'isole 1/OA′ = 1/f′ + 1/OA, puis j'inverse.",
"Je calcule γ = OA′/OA puis A′B′ = γ·AB.",
"Je conclus : réelle ou virtuelle, droite ou renversée, agrandie ou réduite."
]
},
"piege": "Oublier le signe moins de OA : avec OA = +30 cm on trouve 7,5 cm au lieu de 15 cm.",
"exemple": {
"enonce": "f′ = 10 cm, OA = −30 cm, AB = 2,0 cm. Image ?",
"solution": [
"1/OA′ = 1/10 − 1/30 = 2/30, donc OA′ = 15 cm.",
"γ = 15/(−30) = −0,50 ; A′B′ = −1,0 cm.",
"Image **réelle, renversée**, de 1,0 cm, à 15 cm derrière la lentille."
]
},
"medecine": "Pour les gestes fins (vaisseaux, nerfs, œil), les chirurgiens utilisent loupes binoculaires ou microscope opératoire, à lentilles convergentes dont la vergence se mesure en dioptries : V = 1/f′, f′ en mètres."
},
"pc-couleurs": {
"def": [
[
"Trichromie",
"L'œil possède trois types de cônes, plus sensibles au bleu, au vert et au rouge ; le cerveau compose les couleurs à partir de leurs trois réponses."
],
[
"Couleurs complémentaires",
"Deux lumières dont la superposition donne du blanc : rouge et cyan, vert et magenta, bleu et jaune."
]
],
"regles": [
"**Synthèse additive** (lumières : écrans, projecteurs) : R + V = jaune ; R + B = magenta ; V + B = cyan ; R + V + B = blanc.",
"**Synthèse soustractive** (filtres, encres) : primaires cyan, magenta, jaune ; un filtre **absorbe sa couleur complémentaire**.",
"Filtre cyan : absorbe le rouge ; magenta : absorbe le vert ; jaune : absorbe le bleu. Les trois superposés → noir.",
"Un objet absorbe, diffuse et parfois transmet la lumière : il paraît de la couleur de la lumière qu'il **diffuse** (ou transmet), donc sa couleur dépend de l'éclairage.",
"Un objet blanc diffuse les trois couleurs ; un objet noir les absorbe toutes."
],
"methode": {
"titre": "Méthode « R V B »",
"etapes": [
"J'écris la lumière incidente en composantes R, V, B.",
"Je raye ce que chaque filtre ou objet absorbe.",
"Ce qui reste donne la couleur perçue (rien ne reste : noir)."
]
},
"piege": "Mélanger des lumières rouge et verte ne donne pas du marron (c'est le mélange de peintures) : en synthèse additive, on obtient du **jaune**.",
"exemple": {
"enonce": "Une banane jaune (diffuse R et V, absorbe B) est éclairée en bleu, puis en rouge. Quelle couleur paraît-elle ?",
"solution": [
"Lumière bleue : B est absorbé, rien n'est diffusé → elle paraît **noire**.",
"Lumière rouge : R est diffusé → elle paraît **rouge**."
]
}
},
"pc-photon": {
"def": [
[
"Photon",
"« Grain » d'énergie dont est formée la lumière (Einstein, 1905)."
],
[
"Niveaux d'énergie",
"Valeurs que peut seulement prendre l'énergie d'un atome (Bohr, 1913) : état fondamental (le plus bas) et états excités."
]
],
"regles": [
"Ondes électromagnétiques : se propagent même dans le vide à c = 3,00×10^{8} m/s ; λ = c/ν.",
"Par λ croissante : gamma, X, UV, visible (≈ 400 nm violet à 800 nm rouge), infrarouge, micro-ondes, radio.",
"Énergie d'un photon : **E = h·ν = h·c/λ**, h = 6,63×10^{−34} J·s : plus λ est courte, plus le photon est énergétique.",
"Absorption ou émission d'un photon d'énergie **exactement** ΔE = E_{2} − E_{1} ; 1 eV = 1,6×10^{−19} J.",
"Chaque élément a ses raies : émission (raies colorées sur fond noir), absorption (raies noires sur fond coloré), aux mêmes λ."
],
"methode": {
"titre": "Pour trouver la λ d'une transition",
"etapes": [
"Je lis ΔE sur le diagramme (niveau haut moins niveau bas, toujours positif).",
"Je convertis en joules : × 1,6×10^{−19}.",
"Je calcule λ = h·c/ΔE.",
"Je situe λ dans le spectre."
]
},
"piege": "E = h·λ est faux : l'énergie **diminue** quand λ augmente, E = hc/λ. Et λ doit être en mètres (600 nm = 6,00×10^{−7} m).",
"exemple": {
"enonce": "Hydrogène : transition de −1,51 eV à −3,40 eV. Quelle est la λ du photon émis ?",
"solution": [
"ΔE = 3,40 − 1,51 = 1,89 eV = 1,89 × 1,6×10^{−19} = 3,024×10^{−19} J.",
"λ = 6,63×10^{−34} × 3,00×10^{8} / 3,024×10^{−19} ≈ 6,58×10^{−7} m.",
"λ ≈ **658 nm** : une raie rouge."
]
},
"medecine": "En radiographie, un photon X de 0,1 nm transporte E = hc/λ ≈ 2×10^{−15} J, des milliers de fois plus qu'un photon visible : il traverse les tissus mous, les os en absorbent bien davantage, et cette énergie explique qu'on limite les doses."
},
"tpc-acide-base": {
"def": [
[
"Acide / base (Brønsted)",
"Un acide est une espèce capable de céder un ion H^{+} ; une base, de capter un ion H^{+}."
],
[
"Amphotère",
"Espèce acide dans un couple et base dans un autre (ex. H_{2}O, HCO_{3}^{−})."
]
],
"regles": [
"Couple acide/base (acide en premier) : CH_{3}COOH/CH_{3}COO^{−} ; demi-équation CH_{3}COOH ⇌ CH_{3}COO^{−} + H^{+}.",
"Réaction acide-base : transfert de H^{+} de l'acide d'un couple vers la base d'un autre couple.",
"Couples de l'eau : H_{3}O^{+}/H_{2}O et H_{2}O/HO^{−}.",
"**pH = −log([H_{3}O^{+}]/c°)**, c° = 1 mol/L ; [H_{3}O^{+}] = c°×10^{−pH}. Le pH n'a pas d'unité.",
"À 25 °C : acide si pH < 7, neutre si pH = 7, basique si pH > 7.",
"Diluer un acide fort 10 fois divise [H_{3}O^{+}] par 10 : le pH augmente de 1."
],
"methode": {
"titre": "Pour écrire une réaction acide-base",
"etapes": [
"Je repère l'espèce qui cède H^{+} (acide 1) et celle qui le capte (base 2).",
"J'écris : acide 1 ⇌ base 1 + H^{+} et base 2 + H^{+} ⇌ acide 2.",
"J'additionne : H^{+} disparaît du bilan."
]
},
"piege": "pH = 3 et pH = 4 : la première solution n'est pas « un peu » plus acide, sa [H_{3}O^{+}] est **10 fois** plus grande (échelle logarithmique).",
"exemple": {
"enonce": "Écrire la réaction de l'acide éthanoïque avec l'ion hydroxyde.",
"solution": [
"CH_{3}COOH ⇌ CH_{3}COO^{−} + H^{+} ; HO^{−} + H^{+} ⇌ H_{2}O.",
"Bilan : **CH_{3}COOH + HO^{−} → CH_{3}COO^{−} + H_{2}O**.",
"Couples : CH_{3}COOH/CH_{3}COO^{−} et H_{2}O/HO^{−}."
]
},
"medecine": "Le pH du sang artériel est maintenu entre 7,35 et 7,45 : en dessous, acidose ; au-dessus, alcalose ; on le surveille au bloc et en réanimation par une gazométrie (pH, oxygène, CO_{2})."
},
"tpc-force-acides": {
"def": [
[
"Acide fort / faible",
"Un acide fort réagit de façon quasi totale avec l'eau ; un acide faible, partiellement ([H_{3}O^{+}] < C)."
],
[
"Solution tampon",
"Solution dont le pH varie peu par ajout modéré d'acide, de base ou par dilution."
]
],
"regles": [
"Acide fort à la concentration C : [H_{3}O^{+}] = C et pH = −log(C/c°).",
"K_{A} = [A^{−}]_{éq}·[H_{3}O^{+}]_{éq}/([AH]_{éq}·c°) ; pK_{A} = −log K_{A}. **pK_{A} petit = acide fort.**",
"K_{e} = [H_{3}O^{+}]·[HO^{−}]/c°^{2} = 1,0×10^{−14} à 25 °C.",
"**pH = pK_{A} + log([A^{−}]/[AH])** : AH prédomine si pH < pK_{A}, A^{−} si pH > pK_{A}.",
"Indicateur coloré : zone de virage ≈ pK_{A} ± 1 ; elle doit contenir le pH à l'équivalence.",
"Taux d'avancement final τ = [H_{3}O^{+}]/C ; tampon (acide faible + base conjuguée) : pH ≈ pK_{A}."
],
"methode": {
"titre": "Pour estimer K_{A} à partir d'un pH",
"etapes": [
"[H_{3}O^{+}] = 10^{−pH} = [A^{−}].",
"τ = [H_{3}O^{+}]/C (fort si τ ≈ 1).",
"[AH] = C − [H_{3}O^{+}].",
"K_{A} = [H_{3}O^{+}]^{2}/[AH], puis pK_{A} = −log K_{A}."
]
},
"piege": "Un petit pK_{A} ne signifie pas un acide faible : pK_{A} = −log K_{A}, donc petit pK_{A} = grand K_{A} = acide **fort**.",
"exemple": {
"enonce": "Acide éthanoïque à C = 1,0×10^{−2} mol/L, pH mesuré 3,4. Trouver τ et pK_{A}.",
"solution": [
"[H_{3}O^{+}] = 10^{−3,4} ≈ 4,0×10^{−4} mol/L ; τ = 4,0×10^{−4}/1,0×10^{−2} = 0,040, soit 4 % : acide faible.",
"[CH_{3}COOH] ≈ 1,0×10^{−2} − 4,0×10^{−4} = 9,6×10^{−3} mol/L.",
"K_{A} = (4,0×10^{−4})^{2}/9,6×10^{−3} ≈ 1,7×10^{−5}, **pK_{A} ≈ 4,8**."
]
}
},
"tpc-titrage-ph-conducti": {
"def": [
[
"Équivalence",
"Moment où les réactifs ont été introduits dans les proportions stœchiométriques."
],
[
"Loi de Kohlrausch",
"σ = Σ λ_{i}·[X_{i}] (solutions diluées), σ en S/m, λ_{i} en S·m^{2}/mol, [X_{i}] en mol/m^{3}."
]
],
"regles": [
"Réaction 1:1 : **C_{A}·V_{A} = C_{B}·V_{E}** ; pour aA + bB : n_{A}/a = n_{B,E}/b.",
"Suivi pH-métrique : saut de pH autour de V_{E} (méthode des tangentes ou maximum de dpH/dV).",
"Suivi conductimétrique : deux portions de droites qui se coupent à l'équivalence.",
"1 mol/L = 10^{3} mol/m^{3}.",
"pH_{E} = 7 seulement pour acide fort + base forte ; acide faible titré par la soude : pH_{E} > 7.",
"Solution commerciale : C = w·ρ/M, avec ρ = d × 1,00 kg/L."
],
"methode": {
"titre": "Pour rédiger un titrage",
"etapes": [
"J'écris la réaction support et je vérifie qu'elle est totale.",
"Je définis l'équivalence par une phrase.",
"J'écris la relation à l'équivalence avec les coefficients.",
"Je calcule avec unités et chiffres significatifs (m = n·M, facteur de dilution éventuel)."
]
},
"piege": "HCl titré par la soude : σ **diminue** avant l'équivalence, car chaque H_{3}O^{+} très conducteur (35,0) est remplacé par un Na^{+} peu conducteur (5,0) ; après, σ augmente.",
"exemple": {
"enonce": "V_{A} = 20,0 mL d'acide chlorhydrique titrés par la soude à C_{B} = 1,00×10^{−1} mol/L ; V_{E} = 12,0 mL. Trouver C_{A}.",
"solution": [
"À l'équivalence : C_{A}·V_{A} = C_{B}·V_{E}.",
"C_{A} = 1,00×10^{−1} × 12,0/20,0 = **6,00×10^{−2} mol/L**."
]
}
},
"tpc-cinetique": {
"def": [
[
"Catalyseur",
"Espèce qui accélère une transformation sans figurer dans son équation : consommée puis régénérée, elle ne change pas l'état final."
],
[
"Temps de demi-réaction t_{1/2}",
"Durée au bout de laquelle l'avancement atteint la moitié de sa valeur finale."
],
[
"Intermédiaire réactionnel",
"Espèce formée puis consommée au cours du mécanisme."
]
],
"regles": [
"Facteurs cinétiques : plus de **température** ou de **concentration** → transformation plus rapide.",
"v(P) = d[P]/dt ; v(A) = −d[A]/dt, en mol·L^{−1}·s^{−1} : pente de la tangente à la courbe.",
"Ordre 1 : v = k[A], [A](t) = [A]_{0}·e^{−kt} ; t_{1/2} = ln 2/k, indépendant de [A]_{0}.",
"Flèche courbe : d'un site **donneur** (doublet, liaison multiple, charge partielle −) vers un site **accepteur**.",
"Concentration : chocs plus fréquents ; température : chocs plus fréquents et plus souvent efficaces."
],
"methode": {
"titre": "Pour lire t_{1/2} sur une courbe",
"etapes": [
"Je repère la valeur finale de [P].",
"J'en prends la moitié.",
"Je lis l'abscisse correspondante."
]
},
"piege": "Un catalyseur ne change pas le rendement : il fait atteindre **plus vite le même état final**, et il ne rend pas possible une réaction impossible.",
"exemple": {
"enonce": "La tangente à l'origine de [P](t) passe par 0 et par (100 s ; 0,050 mol/L). Vitesse initiale ? Et t_{1/2} d'une réaction d'ordre 1 avec k = 1,0×10^{−2} s^{−1} ?",
"solution": [
"v(P)_{0} = 0,050/100 = **5,0×10^{−4} mol·L^{−1}·s^{−1}**.",
"t_{1/2} = ln 2/k = 0,693/1,0×10^{−2} ≈ **69 s**."
]
}
},
"tpc-radioactivite": {
"def": [
[
"Isotopes",
"Noyaux de même Z mais de A différents."
],
[
"Demi-vie t_{1/2}",
"Durée au bout de laquelle la moitié des noyaux présents s'est désintégrée."
],
[
"Activité",
"Nombre de désintégrations par seconde : A = −dN/dt = λN, en becquerels (Bq)."
]
],
"regles": [
"α : ^{4}_{2}He ; β^{−} : électron ^{0}_{−1}e (trop de neutrons) ; β^{+} : positon ^{0}_{+1}e (trop de protons).",
"Lois de Soddy : conservation de la somme des A et de la somme des Z.",
"Désintégration aléatoire pour un noyau, loi régulière pour un grand nombre : **N(t) = N_{0}·e^{−λt}**.",
"**t_{1/2} = ln 2/λ** ; après n demi-vies, il reste N_{0}/2^{n}.",
"Datation : t = (1/λ)·ln(A_{0}/A) ; carbone 14 : t_{1/2} = 5 730 ans.",
"Protection : distance, durée, écran (α : papier ; β : quelques mm d'aluminium ; γ : plomb ou béton)."
],
"methode": {
"titre": "Pour écrire une équation nucléaire",
"etapes": [
"J'écris la conservation de A et de Z.",
"J'en déduis la particule ou le noyau manquant (tableau périodique).",
"Je nomme le type : ^{4}_{2}He → α, ^{0}_{−1}e → β^{−}, ^{0}_{+1}e → β^{+}."
]
},
"piege": "« Après deux demi-vies tout a disparu » est faux : il reste **un quart**. Et λ et t doivent être dans des unités cohérentes.",
"exemple": {
"enonce": "Un os a conservé 40 % de son carbone 14 (t_{1/2} = 5 730 ans). Quel est son âge ?",
"solution": [
"N/N_{0} = 0,40 = e^{−λt}, donc t = t_{1/2}·ln(1/0,40)/ln 2.",
"t = 5 730 × 0,916/0,693 ≈ **7,6×10^{3} ans**."
]
},
"medecine": "Le technétium 99m, radio-isotope le plus utilisé en scintigraphie, a une demi-vie d'environ 6 heures : assez pour faire l'examen, et son activité est divisée par 16 en 24 heures (4 demi-vies)."
},
"tpc-equilibre": {
"def": [
[
"Équilibre dynamique",
"État où les sens direct et indirect ont lieu à la même vitesse : la composition ne change plus, tous les réactifs et produits sont présents."
],
[
"Taux d'avancement final",
"τ = x_{f}/x_{max} ; τ = 1 : transformation totale."
]
],
"regles": [
"Pour aA + bB ⇌ cC + dD : **Q_{r} = [C]^{c}·[D]^{d}/([A]^{a}·[B]^{b})**, concentrations divisées par c° ; sans unité.",
"Le solvant et les solides n'apparaissent pas dans Q_{r} (valeur 1).",
"À l'équilibre, Q_{r} = K(T), constante qui ne dépend que de la température.",
"**Q_{r} < K** : sens direct ; **Q_{r} > K** : sens indirect ; Q_{r} = K : pas d'évolution macroscopique.",
"Si K > 10^{4} environ, la transformation est considérée comme totale."
],
"methode": {
"titre": "Pour prévoir le sens d'évolution",
"etapes": [
"J'écris Q_{r} (sans solvant ni solides).",
"Je calcule Q_{r,i} avec les concentrations initiales après mélange (divisées par le volume total).",
"Je compare à K et je conclus par une phrase."
]
},
"piege": "« Équilibre » ne veut pas dire que plus aucune réaction n'a lieu : les réactions directe et inverse continuent **à la même vitesse**.",
"exemple": {
"enonce": "A + B ⇌ C, K = 10. Mélange : [A]_{i} = 0,10 mol/L, [B]_{i} = 0,20 mol/L, [C]_{i} = 0,050 mol/L. Sens d'évolution ?",
"solution": [
"Q_{r,i} = 0,050/(0,10 × 0,20) = 2,5.",
"2,5 < 10 : évolution dans le **sens direct**."
]
}
},
"tpc-piles-electrolyse": {
"def": [
[
"Anode / cathode",
"L'anode est le siège de l'oxydation, la cathode celui de la réduction (pile comme électrolyseur)."
],
[
"Électrolyse",
"Transformation forcée par un générateur, dans le sens opposé au sens spontané ; elle consomme de l'énergie électrique."
]
],
"regles": [
"Pile : réactifs séparés, transformation spontanée ; anode = pôle **−**, cathode = pôle **+**.",
"Électrons dans le fil du pôle − vers le pôle + ; le pont salin ferme le circuit par des **ions**.",
"Électrolyseur : anode reliée au pôle + du générateur, cathode au pôle −.",
"**Q = n(e^{−})·F = I·Δt**, F = 96 500 C/mol ; 1 mAh = 3,6 C.",
"Pile Daniell : Zn → Zn^{2+} + 2 e^{−} (anode) ; Cu^{2+} + 2 e^{−} → Cu (cathode) ; ≈ 1,1 V à vide."
],
"methode": {
"titre": "Pour calculer la capacité d'une pile",
"etapes": [
"Je trouve le réactif limitant.",
"J'en déduis n(e^{−}) grâce à la demi-équation.",
"Q = n(e^{−})·F, puis Δt = Q/I (en secondes)."
]
},
"piege": "L'anode n'est pas toujours le pôle − : vrai dans une pile, faux dans un électrolyseur, où elle est reliée au **+**.",
"exemple": {
"enonce": "Cuivrage pendant 30 min sous 0,50 A (M(Cu) = 63,5 g/mol). Masse de cuivre déposée ?",
"solution": [
"Q = 0,50 × 1 800 = 900 C.",
"n(e^{−}) = 900/96 500 ≈ 9,3×10^{−3} mol ; n(Cu) = n(e^{−})/2 ≈ 4,7×10^{−3} mol.",
"m = 4,7×10^{−3} × 63,5 ≈ **0,30 g**."
]
},
"medecine": "Un stimulateur cardiaque fonctionne sur une pile au lithium scellée dans un boîtier de titane ; elle dure souvent 7 à 10 ans, puis on change tout le boîtier lors d'une petite intervention."
},
"tpc-strategie-synthese": {
"def": [
[
"Formule topologique",
"Chaîne en zigzag : chaque sommet ou extrémité est un carbone ; les H des carbones ne sont pas dessinés."
],
[
"Isomères de constitution",
"Même formule brute, enchaînements d'atomes différents (éthanol et méthoxyméthane, C_{2}H_{6}O)."
],
[
"Protection / déprotection",
"On masque un groupe réactif, on transforme l'autre, puis on retire le groupe protecteur."
]
],
"regles": [
"Familles : ester −COO− ; amine (N lié à un carbone) ; amide −CO−N< ; halogénoalcane (halogène sur un C tétraédrique).",
"Vitesse : chauffer (souvent à reflux), catalyseur, concentrations plus grandes.",
"Rendement : réactif **en excès** ou **élimination d'un produit** (Dean-Stark) → sens direct.",
"Réactions : substitution, addition, élimination, acide-base, oxydoréduction.",
"Rendement global = **produit** des rendements des étapes."
],
"methode": {
"titre": "Pour comparer deux protocoles (chimie écoresponsable)",
"etapes": [
"Je compare l'énergie (température, durée).",
"Je compare la toxicité et la quantité des solvants (eau ou éthanol plutôt que chlorés).",
"Je regarde les sous-produits, le catalyseur et le nombre d'étapes."
]
},
"piege": "Un catalyseur accélère mais **n'augmente pas** le rendement final ; un excès de réactif, si.",
"exemple": {
"enonce": "Une synthèse en deux étapes a des rendements de 80 % et 70 %. Rendement global ?",
"solution": [
"On multiplie (pas de moyenne) : 0,80 × 0,70 = 0,56.",
"Rendement global : **56 %**."
]
}
},
"tpc-newton": {
"def": [
[
"Accélération",
"a⃗ = dv⃗/dt, en m/s^{2} : freiner ou tourner, c'est aussi accélérer."
],
[
"Référentiel galiléen",
"Référentiel où vaut la 2^{e} loi de Newton ; le terrestre l'est en bonne approximation pour des mouvements courts."
]
],
"regles": [
"**ΣF⃗_{ext} = m·a⃗_{G}** (masse constante, référentiel galiléen).",
"Circulaire uniforme : a⃗ vers le centre, a = v^{2}/R.",
"Chute libre : a⃗ = g⃗ quelle que soit la masse ; x = v_{0}cos α·t ; y = −½g t^{2} + v_{0}sin α·t : parabole plane.",
"Condensateur plan : champ uniforme E = U/d, de la plaque + vers la plaque − ; F⃗ = qE⃗ (poids en général négligeable).",
"Accélérateur : chaque passage sous la tension U apporte l'énergie |q|·U."
],
"methode": {
"titre": "Méthode Newton en 5 étapes",
"etapes": [
"Système et référentiel (supposé galiléen).",
"Bilan des forces.",
"a⃗ = ΣF⃗/m.",
"Je projette sur les axes et j'intègre avec les conditions initiales.",
"J'exploite : sommet (v_{y} = 0), portée (y = 0), date d'arrivée."
]
},
"piege": "Au sommet de la trajectoire, l'accélération n'est pas nulle : elle vaut toujours g⃗ ; c'est **v_{y}** qui s'annule.",
"exemple": {
"enonce": "Une balle quitte la main horizontalement à v_{0} = 5,0 m/s, d'une hauteur h = 1,25 m (g = 9,81 m/s^{2}). Durée de chute et distance horizontale ?",
"solution": [
"½g t^{2} = h ⇒ t = √(2 × 1,25/9,81) ≈ **0,50 s**.",
"x = v_{0}·t = 5,0 × 0,505 ≈ **2,5 m**."
]
}
},
"tpc-kepler": {
"def": [
[
"Satellite géostationnaire",
"Satellite fixe au-dessus d'un point de l'équateur : plan équatorial, même sens que la Terre, T ≈ 23 h 56 min, altitude ≈ 35 800 km."
]
],
"regles": [
"1^{re} loi : orbite elliptique, l'astre central occupe **un foyer**.",
"2^{e} loi : aires égales balayées en des durées égales (plus vite près du Soleil).",
"3^{e} loi : T^{2}/a^{3} identique pour tous les corps d'un même astre central.",
"Orbite circulaire : mouvement uniforme, a = GM/r^{2}, **v = √(GM/r)**, indépendante de la masse du satellite.",
"T = 2πr/v ⇒ **T^{2}/r^{3} = 4π^{2}/(GM)** ; masse d'un astre : M = 4π^{2}r^{3}/(GT^{2})."
],
"methode": {
"titre": "Pour un calcul d'orbite",
"etapes": [
"Je choisis le référentiel : géocentrique (satellite terrestre) ou héliocentrique (planète).",
"r = R + h : j'ajoute le rayon de l'astre.",
"Je passe en unités SI (m, kg, s).",
"Pour deux satellites du même astre : T_{1}^{2}/r_{1}^{3} = T_{2}^{2}/r_{2}^{3}."
]
},
"piege": "r se mesure depuis le **centre** de l'astre : pour la station à 400 km d'altitude, r = 6 371 + 400 km, pas 4,00×10^{5} m.",
"exemple": {
"enonce": "Station spatiale à 400 km d'altitude ; R_{T} = 6 371 km, M_{T} = 5,97×10^{24} kg, G = 6,67×10^{−11} SI. Vitesse et période ?",
"solution": [
"r = 6,77×10^{6} m.",
"v = √(6,67×10^{−11} × 5,97×10^{24}/6,77×10^{6}) ≈ **7,7×10^{3} m/s**.",
"T = 2π × 6,77×10^{6}/7,7×10^{3} ≈ 5,5×10^{3} s ≈ **92 min**."
]
}
},
"tpc-bernoulli": {
"def": [
[
"Poussée d'Archimède",
"Force verticale vers le haut, égale au poids du fluide déplacé."
],
[
"Débit volumique",
"Volume qui traverse une section par seconde : D_{v} = S·v (m^{3}/s)."
]
],
"regles": [
"**Π = ρ_{fluide}·V_{immergé}·g** (masse volumique du fluide, volume immergé).",
"Fluide incompressible, régime permanent : **S_{1}·v_{1} = S_{2}·v_{2}** ; section plus petite → vitesse plus grande.",
"Bernoulli (sans frottements, ligne de courant) : **P + ½ρv^{2} + ρgz = constante**.",
"Effet Venturi : à même altitude, là où la vitesse augmente, la pression baisse.",
"Torricelli : v = √(2gh) à un orifice situé h sous la surface libre.",
"Un objet plein flotte si ρ_{objet} < ρ_{fluide} ; fraction immergée = ρ_{objet}/ρ_{fluide}."
],
"methode": {
"titre": "Méthode Bernoulli",
"etapes": [
"Je choisis deux points A et B sur une même ligne de courant.",
"J'écris la relation de Bernoulli entre A et B.",
"Je relie v_{A} et v_{B} par la conservation du débit.",
"Je simplifie (même altitude, pression atmosphérique, vitesse négligeable à la surface d'un grand réservoir)."
]
},
"piege": "Les sections sont proportionnelles au **carré** des diamètres (S = πd^{2}/4) : diviser le diamètre par 4 multiplie la vitesse par 16, pas par 4.",
"exemple": {
"enonce": "Tuyau de diamètre 2,0 cm, eau à 1,0 m/s, embout de diamètre 0,50 cm. Vitesse dans l'embout ?",
"solution": [
"S_{1}/S_{2} = (2,0/0,50)^{2} = 16.",
"v_{2} = 16 × 1,0 = **16 m/s**."
]
}
},
"tpc-thermo": {
"def": [
[
"Énergie interne U",
"Énergie stockée à l'échelle microscopique : agitation des molécules et énergie de leurs interactions."
],
[
"Résistance thermique",
"R_{th} (K/W) d'une paroi : Φ = (T_{chaud} − T_{froid})/R_{th} ; bien isoler, c'est l'augmenter."
]
],
"regles": [
"Gaz parfait : **P·V = n·R·T**, P en Pa, V en m^{3}, R = 8,314 J·mol^{−1}·K^{−1}, T = θ + 273,15 (kelvins).",
"Premier principe : **ΔU = W + Q**, comptés positifs s'ils sont reçus.",
"Incompressible : ΔU = m·c·ΔT (eau : c = 4,18×10^{3} J·kg^{−1}·K^{−1}).",
"Transferts thermiques : du chaud vers le froid, par conduction, convection ou rayonnement (même dans le vide).",
"Refroidissement de Newton : T(t) = T_{ext} + (T_{0} − T_{ext})·e^{−t/τ} ; 63 % de l'écart à τ, ≈ 5τ pour finir.",
"Terre sans effet de serre : (1 − A) × 340 = σT^{4}, T ≈ 255 K ≈ −18 °C (réel ≈ 15 °C)."
],
"methode": {
"titre": "Méthode du bilan d'énergie",
"etapes": [
"Je définis le système.",
"J'identifie les transferts (travail, transfert thermique) et leur signe.",
"J'écris ΔU = W + Q.",
"J'exprime ΔU (= mcΔT si incompressible)."
]
},
"piege": "Dans PV = nRT, la température en °C et le volume en litres donnent des résultats faux : il faut des **kelvins** et des **m^{3}**.",
"exemple": {
"enonce": "Chauffer 0,50 kg d'eau de 20 °C à 100 °C avec une bouilloire de 2 000 W, sans pertes. Énergie et durée ?",
"solution": [
"ΔU = 0,50 × 4,18×10^{3} × 80 ≈ **1,7×10^{5} J** (ΔT = 80 K).",
"Δt = 1,67×10^{5}/2 000 ≈ **84 s**."
]
}
},
"tpc-ondes": {
"def": [
[
"Diffraction",
"Étalement d'une onde après une ouverture ou un obstacle de taille comparable à λ ou plus petite."
],
[
"Différence de marche",
"δ = S_{2}M − S_{1}M, qui fixe le résultat des interférences en M."
],
[
"Effet Doppler",
"Fréquence reçue plus grande si l'émetteur se rapproche, plus petite s'il s'éloigne."
]
],
"regles": [
"**L = 10·log(I/I_{0})**, I_{0} = 1,0×10^{−12} W/m^{2} ; ×10 sur I : +10 dB ; ×2 : ≈ +3 dB.",
"Fente de largeur a : **θ = λ/a** (radians) ; tache centrale L ≈ 2λD/a.",
"Constructives si δ = k·λ ; destructives si δ = (k + ½)·λ (sources cohérentes).",
"Trous d'Young : interfrange **i = λ·D/b**.",
"Émetteur qui s'approche : f' = f·v/(v − v_{E}) ; qui s'éloigne : f' = f·v/(v + v_{E})."
],
"methode": {
"titre": "Pour mesurer une vitesse par effet Doppler",
"etapes": [
"Je mesure f' et je connais f et la célérité v.",
"Approche : v_{E} = v(1 − f/f').",
"Je vérifie le sens : approche ⇒ f' > f."
]
},
"piege": "Les décibels ne s'additionnent pas : 60 dB + 60 dB ne font pas 120 dB ; ce sont les **intensités** qui s'ajoutent (deux sources : +3 dB environ).",
"exemple": {
"enonce": "Sirène à f = 440 Hz, v_{E} = 20 m/s, son à v = 340 m/s. Fréquence perçue en approche et en éloignement ?",
"solution": [
"Approche : f' = 440 × 340/320 ≈ **468 Hz**.",
"Éloignement : f' = 440 × 340/360 ≈ **416 Hz**."
]
}
},
"tpc-lunette-photons": {
"def": [
[
"Lunette afocale",
"Objectif (grande focale f'_{1}) et oculaire (petite focale f'_{2}) avec F'_{1} = F_{2} : un objet à l'infini donne une image à l'infini."
],
[
"Travail d'extraction W",
"Énergie minimale, propre au métal, pour arracher un électron."
]
],
"regles": [
"Grossissement : **G = θ'/θ = f'_{1}/f'_{2}** (rapport d'angles, sans unité) ; image renversée.",
"Effet photoélectrique : **hν = W + E_{c,max}**.",
"Fréquence seuil ν_{0} = W/h (λ_{0} = hc/W) : aucun électron si ν < ν_{0}.",
"L'intensité change le **nombre** d'électrons, pas leur énergie cinétique maximale.",
"Photovoltaïque : η = P_{élec}/P_{lumineuse}."
],
"methode": {
"titre": "Pour tracer une lunette afocale",
"etapes": [
"Je place F'_{1} = F_{2} sur l'axe.",
"Le rayon passant par le centre de L_{1} (non dévié) donne B' dans le plan focal.",
"Les autres rayons du faisceau convergent en B'.",
"Après L_{2}, tous sortent parallèles au rayon qui joint B' au centre de L_{2}."
]
},
"piege": "Une lumière rouge très intense n'arrache aucun électron au zinc : c'est la **fréquence** (énergie de chaque photon) qui compte, pas l'intensité.",
"exemple": {
"enonce": "Métal de W = 2,0 eV éclairé à 400 nm. Énergie cinétique maximale des électrons ?",
"solution": [
"E = hc/λ = 6,63×10^{−34} × 3,00×10^{8}/4,00×10^{−7} ≈ 4,97×10^{−19} J ≈ 3,1 eV.",
"E_{c,max} = 3,1 − 2,0 ≈ **1,1 eV**."
]
}
},
"tpc-circuit-rc": {
"def": [
[
"Condensateur",
"Deux armatures conductrices séparées par un isolant, portant +q et −q."
],
[
"Temps caractéristique",
"τ = R·C, en secondes, qui fixe le rythme du circuit RC."
]
],
"regles": [
"**q = C·u_{C}** (C en farads) ; **i = C·du_{C}/dt** : à tension constante, i = 0.",
"Charge : u_{C}(t) = E·(1 − e^{−t/τ}) ; ≈ 63 % de E à τ, ≈ 99 % à 5τ.",
"Décharge : u_{C}(t) = E·e^{−t/τ} ; il reste 37 % à τ.",
"La tangente à l'origine coupe l'asymptote à t = τ.",
"Pendant la charge, i = (E/R)·e^{−t/τ} : maximale au début. La tension u_{C} ne saute pas."
],
"methode": {
"titre": "Pour déterminer τ expérimentalement",
"etapes": [
"Je lis la date où u_{C} = 0,63 E (charge) ou 0,37 E (décharge).",
"Ou je trace la tangente à l'origine et je lis son intersection avec l'asymptote.",
"Je compare à R·C."
]
},
"piege": "La charge n'est pas complète à τ : seulement **63 %** de E ; il faut environ 5τ. Attention aussi aux préfixes (µF = 10^{−6} F, kΩ = 10^{3} Ω).",
"exemple": {
"enonce": "R = 10 kΩ, C = 100 µF, E = 5,0 V, condensateur déchargé. Trouver τ, i(0) et u_{C} à 1,0 s.",
"solution": [
"τ = 1,0×10^{4} × 1,00×10^{−4} = **1,0 s**.",
"i(0) = E/R = 5,0/1,0×10^{4} = **0,50 mA**.",
"u_{C}(τ) = 5,0 × (1 − e^{−1}) ≈ **3,2 V**."
]
},
"medecine": "Le cœur d'un défibrillateur est un condensateur chargé lentement puis déchargé en quelques millisecondes à travers le thorax : E = ½CU^{2}, soit ≈ 190 J avec C = 150 µF et U = 1 600 V."
},
"svt-divisions": {
"def": [
[
"Diploïde",
"Cellule à paires de chromosomes : 2n = 46 chez l'humain."
],
[
"Haploïde",
"Cellule à un seul chromosome de chaque paire : n = 23 (gamètes)."
],
[
"Caryotype",
"Image des chromosomes classés par paires (taille, position du centromère), faite en métaphase."
]
],
"regles": [
"Cycle cellulaire : **G1** (1 chromatide par chromosome) → **S** (réplication : 2 chromatides reliées au centromère) → **G2** → **mitose**. G1 + S + G2 = interphase.",
"Mitose : prophase (condensation, fuseau), métaphase (plaque équatoriale), anaphase (les chromatides sœurs migrent aux pôles), télophase (2 noyaux).",
"**Mitose** : 1 cellule à 46 → 2 cellules à 46, même caryotype : reproduction conforme.",
"**Méiose** : 1 réplication puis 2 divisions → 4 cellules haploïdes (n = 23), à l'origine des gamètes. La fécondation redonne 2n.",
"Les chromosomes, décondensés en interphase, se condensent pendant la division."
],
"methode": {
"titre": "Pour lire une courbe de quantité d'ADN par cellule",
"etapes": [
"Une montée progressive (q → 2q) signale une phase S.",
"Un plateau à 2q : G2.",
"Une chute brutale signale une division.",
"Méiose : 2q → q (1re division) puis q → q/2 (2de division)."
]
},
"piege": "Un chromosome répliqué compte **deux chromatides** mais reste **un** chromosome (on compte les centromères). Après l'anaphase, chaque chromatide devient un chromosome à une chromatide.",
"exemple": {
"enonce": "Une cellule en G1 contient 6,4 pg d'ADN. Quelle quantité en G2, après mitose, après méiose ?",
"solution": [
"G2 : l'ADN a été répliqué en S : 12,8 pg.",
"Chaque cellule fille de mitose : 6,4 pg.",
"Chaque cellule issue de méiose (deux divisions) : 3,2 pg."
]
},
"medecine": "Au bloc : après une incision, la peau se referme grâce aux mitoses de la couche profonde de l'épiderme, qui reforment un tissu aux cellules génétiquement identiques ; le chirurgien rapproche les bords, les mitoses font le reste."
},
"svt-replication": {
"def": [
[
"Réplication semi-conservative",
"Chaque molécule fille garde un brin ancien et reçoit un brin neuf."
],
[
"ADN polymérase",
"Enzyme qui assemble le nouveau brin complémentaire en face du brin modèle."
]
],
"regles": [
"Appariement des bases : **A avec T**, **G avec C** (pas de U dans l'ADN).",
"En phase S, les deux brins se séparent ; chacun sert de modèle.",
"Les deux chromatides d'un chromosome portent la même séquence ; une suite de mitoses donne un **clone**.",
"Meselson et Stahl (1958), ^{15}N puis ^{14}N : génération 1 = une bande intermédiaire ; génération 2 = moitié intermédiaire, moitié légère. Seul le modèle semi-conservatif le prédit.",
"Longueur = nombre de pb × 0,34 nm. PCR : chaque cycle double les copies, n cycles → 2^{n}."
],
"methode": {
"titre": "Pour calculer une durée de réplication",
"etapes": [
"Je prends le nombre de paires de bases.",
"Je divise par (nombre de fourches × vitesse d'une fourche).",
"Une origine = deux fourches qui avancent en même temps.",
"Je convertis en minutes."
]
},
"piege": "Le modèle conservatif aurait donné dès la génération 1 une bande lourde et une légère : c'est la prédiction réfutée par Meselson et Stahl.",
"exemple": {
"enonce": "E. coli : 4,6 × 10^{6} pb, une origine, deux fourches à 1 000 nucléotides/s chacune. Durée de réplication ?",
"solution": [
"Durée = 4,6 × 10^{6} / (2 × 1 000) = 2 300 s.",
"Soit environ **38 min** (et non 4 600 s : il y a deux fourches)."
]
},
"medecine": "En cancérologie, certaines chimiothérapies bloquent la réplication : elles touchent les cellules qui se divisent vite, cancéreuses mais aussi follicules pileux, moelle osseuse et tube digestif, d'où perte des cheveux, baisse des globules et troubles digestifs."
},
"svt-mutations": {
"def": [
[
"Mutation",
"Modification de la séquence de l'ADN."
],
[
"Allèle",
"Version différente d'un même segment d'ADN, créée par une mutation."
],
[
"Agent mutagène",
"Agent qui augmente la fréquence des mutations : physique (UV, rayons X) ou chimique (benzopyrène du tabac)."
]
],
"regles": [
"Mutation **spontanée** : erreur aléatoire de l'ADN polymérase ; **induite** : fréquence augmentée par un mutagène.",
"Les enzymes de réparation corrigent la plupart des erreurs ; non réparée, la mutation persiste et passe aux cellules filles.",
"Types : **substitution**, **délétion**, **insertion** d'un ou plusieurs nucléotides.",
"**Somatique** : reste dans le clone de cellules. **Germinale** : peut être transmise à la descendance.",
"Chaque enfant porte quelques dizaines de mutations nouvelles absentes chez ses parents."
],
"methode": {
"titre": "Pour comparer deux séquences",
"etapes": [
"J'aligne les deux séquences.",
"Je repère la position de la différence.",
"Je nomme le type (compter les bases : si la séquence raccourcit, c'est une délétion).",
"Je cherche l'effet sur la protéine avec le code génétique."
]
},
"piege": "Le mutagène n'oriente pas la mutation : il augmente la fréquence de mutations **aléatoires**, il ne crée pas « la » mutation utile.",
"exemple": {
"enonce": "Témoin : 1 mutant pour 10 000 colonies. Après 30 s d'UV : 20 mutants pour 10 000. Conclure.",
"solution": [
"On compare par un rapport : 20 ÷ 1 = 20.",
"La fréquence des mutants est **multipliée par 20** : les UV sont mutagènes."
]
}
},
"svt-genome-histoire": {
"def": [
[
"Diversité allélique",
"Différences entre humains en des millions de positions de leur séquence d'ADN."
]
],
"regles": [
"La diversité allélique identifie une personne et révèle les parentés : plus on est apparenté, plus on partage d'allèles.",
"2010 : équipe de **Svante Pääbo**, génome de Néandertal, puis des **Dénisoviens** (os de doigt, grotte de Denisova). Nobel de médecine 2022.",
"Les humains actuels non africains portent environ **2 %** d'ADN néandertalien : métissage. Des populations d'Océanie portent des allèles dénisoviens.",
"La sélection rend fréquents certains allèles : tolérance au lactose chez des éleveurs, allèle EPAS1 dénisovien au Tibet (altitude).",
"Premier génome humain : version de travail 2001, version dite complète 2003."
],
"methode": {
"titre": "Pour comparer des séquences",
"etapes": [
"J'aligne les séquences et je compte les différences.",
"Moins de différences = parenté plus proche.",
"Un allèle présent chez Néandertal et des Européens, absent chez des Africains subsahariens, signe un métissage hors d'Afrique."
]
},
"piege": "Le nombre d'ancêtres **double** à chaque génération (2, 4, 8…) : il vaut 2^{n}, il ne croît pas de 2 en 2.",
"exemple": {
"enonce": "Combien d'ancêtres théoriques il y a 1 000 ans (25 ans par génération) ?",
"solution": [
"1 000 ÷ 25 = 40 générations.",
"2^{40} ≈ 1,1 × 10^{12}, plus de mille milliards.",
"La Terre n'avait que quelques centaines de millions d'habitants : les mêmes personnes apparaissent de nombreuses fois dans l'arbre."
]
}
},
"svt-expression": {
"def": [
[
"ARN",
"Acide nucléique à un brin, avec ribose et uracile (U) à la place de T."
],
[
"Codon",
"Groupe de 3 nucléotides de l'ARNm : un acide aminé ou un signal stop."
],
[
"Code génétique",
"Règle de correspondance codon → acide aminé : le dictionnaire, pas le message."
]
],
"regles": [
"**Transcription** (noyau) : ADN → ARNm par complémentarité. **Traduction** (cytoplasme) : ARNm → protéine.",
"4^{3} = 64 codons : 61 pour 20 acides aminés, 3 stop (UAA, UAG, UGA). Départ au codon **AUG** (méthionine).",
"Le code est **redondant** et **universel**.",
"Phénotype à trois échelles (albinisme : enzyme inactive, pas de mélanine, peau très claire) ; il dépend du génotype et de son expression.",
"Mutation : codon synonyme sans effet, acide aminé remplacé, ou stop prématuré ; une délétion décale la lecture."
],
"methode": {
"titre": "Pour traduire un gène",
"etapes": [
"J'écris l'ARNm complémentaire du brin transcrit (A→U, T→A, G→C, C→G).",
"Je cherche le premier AUG et je découpe en codons.",
"Je lis chaque codon dans le tableau jusqu'au premier stop."
]
},
"piege": "Le codon stop n'ajoute **pas** d'acide aminé ; et l'ARN contient U, jamais T.",
"exemple": {
"enonce": "Traduire l'ARNm AUG UUU GGC UAA.",
"solution": [
"Met – Phe – Gly – stop.",
"La protéine compte **3 acides aminés**."
]
},
"medecine": "Le code étant universel, depuis 1982 des bactéries ayant reçu le gène de l'insuline produisent une insuline humaine, identique à l'hormone, pour les personnes diabétiques de type 1 qui n'en produisent plus."
},
"svt-enzymes": {
"def": [
[
"Enzyme",
"Protéine catalyseur : accélère une réaction sans être consommée."
],
[
"Site actif",
"Région où se fixe le substrat ; sa forme dépend de la séquence d'acides aminés, donc du gène."
],
[
"Vitesse initiale v_{i}",
"Pente de la tangente à la courbe produit = f(t) en t = 0."
]
],
"regles": [
"Double spécificité : **de substrat** (forme complémentaire du site actif) et **d'action** (une seule réaction).",
"Trois temps : complexe enzyme-substrat, réaction, libération du produit.",
"L'amylase hydrolyse l'amidon en maltose, pas le saccharose. Eau iodée : bleu-noir si amidon ; liqueur de Fehling chauffée : rouge brique si sucre réducteur.",
"Chaque type cellulaire n'exprime qu'une partie de ses gènes : équipement enzymatique propre.",
"À enzyme fixée, v_{i} augmente avec le substrat puis plafonne (sites actifs occupés) ; v_{i} augmente avec la quantité d'enzyme."
],
"methode": {
"titre": "Pour mesurer une vitesse initiale",
"etapes": [
"Je trace la tangente à la courbe en t = 0.",
"Je lis deux points de cette tangente.",
"v_{i} = quantité de produit ÷ temps."
]
},
"piege": "C'est le **substrat** qui est consommé, pas l'enzyme, qui ressort intacte et resservira.",
"exemple": {
"enonce": "La tangente à l'origine passe par (0 ; 0) et (2 min ; 8 mmol/L). Calculer v_{i}.",
"solution": [
"v_{i} = 8 ÷ 2 = **4 mmol·L^{−1}·min^{−1}** (et non 2 ÷ 8 = 0,25)."
]
},
"medecine": "Des cellules du foie abîmées libèrent des transaminases dans le sang : leur dosage renseigne sur l'état du foie. Nos enzymes travaillent au mieux vers 37 °C : forte fièvre ou hypothermie perturbent le métabolisme."
},
"svt-globe": {
"def": [
[
"Moho",
"Limite croûte-manteau."
],
[
"Lithosphère",
"Couche rigide : croûte + sommet du manteau, sur l'asthénosphère ductile."
],
[
"Séisme",
"Libération brutale d'énergie quand des roches sous contrainte se rompent le long d'une faille."
]
],
"regles": [
"Croûte continentale : ≈ 30 km (jusqu'à 70), surtout granite, densité ≈ 2,7. Croûte océanique : ≈ 7 km, basalte et gabbro, densité ≈ 2,9 à 3,0. Manteau : péridotite, ≈ 3,3. Noyau : surtout fer.",
"Ondes **P** : traversent solides et liquides ; ondes **S** : pas les liquides.",
"Vers 2 900 km (Gutenberg) : S disparaissent, P ralentissent : noyau externe **liquide**. Vers 5 150 km (Lehmann) : P accélèrent : noyau interne **solide**.",
"Vers 100 km : zone de moindre vitesse = asthénosphère.",
"Chaleur : **conduction** dans la lithosphère (fort gradient), **convection** dans le manteau (gradient faible)."
],
"methode": {
"titre": "Pour lire une courbe de vitesse des ondes",
"etapes": [
"Je repère chaque saut brusque et sa profondeur.",
"J'interprète : changement de matériau ou d'état.",
"Un arrêt des ondes S signale un liquide."
]
},
"piege": "Le manteau est **solide** (les ondes S le traversent) : c'est le noyau externe qui est liquide.",
"exemple": {
"enonce": "Le gradient de surface est d'environ 30 °C/km. Peut-on le prolonger jusqu'au centre (6 371 km) ?",
"solution": [
"30 × 6 371 ≈ 190 000 °C.",
"Or le noyau interne est solide ; on estime quelques milliers de degrés (5 000 à 6 000 °C).",
"Le gradient ne se prolonge pas : la convection du manteau transporte efficacement la chaleur."
]
}
},
"svt-lithosphere": {
"def": [
[
"Plan de Wadati-Benioff",
"Plan incliné dessiné par les séismes dans la plaque qui plonge en subduction."
]
],
"regles": [
"1912 : **Wegener** propose la dérive des continents, sans mécanisme ; la tectonique des plaques s'impose dans les années 1960.",
"Preuves du mouvement : GPS (quelques cm/an), âge des fonds qui augmente symétriquement depuis la dorsale, anomalies magnétiques symétriques, points chauds (Hawaï).",
"**Dorsale** : le manteau remonte, fond par **décompression** ; nouvelle croûte (basalte, gabbro) ; la lithosphère se refroidit, s'épaissit, devient plus dense.",
"**Subduction** : la lithosphère dense plonge ; l'eau libérée **hydrate** le coin de manteau, qui fond : volcanisme explosif (andésites, rhyolites), minéraux hydroxylés (amphibole, biotite).",
"**Collision** (Alpes, Himalaya) : raccourcissement et empilement (plis, failles inverses, chevauchements, nappes)."
],
"methode": {
"titre": "Pour reconnaître un contexte",
"etapes": [
"Flux de chaleur fort, failles normales, basaltes, séismes peu profonds : dorsale.",
"Fosse, séismes de plus en plus profonds, volcans explosifs : subduction.",
"Croûte très épaisse, plis, chevauchements : collision."
]
},
"piege": "À la dorsale, la fusion vient de la **décompression** ; en subduction, de l'**hydratation**. Ne les inverse pas.",
"exemple": {
"enonce": "Un basalte de 10 Ma est à 200 km de l'axe de la dorsale. Vitesse de la plaque ?",
"solution": [
"200 km / 10 Ma = 20 km/Ma.",
"1 km/Ma = 1 mm/an : 20 mm/an = **2 cm/an** par rapport à l'axe.",
"L'écartement total vaut le double si l'expansion est symétrique."
]
}
},
"svt-ecosystemes": {
"def": [
[
"Écosystème",
"Biocénose (êtres vivants) + biotope (milieu, conditions abiotiques) en interaction."
],
[
"Résilience",
"Capacité à retrouver un état proche de l'initial après une perturbation, jusqu'à un seuil."
]
],
"regles": [
"Interactions selon la valeur sélective : **compétition** (− −), **exploitation** : prédation, parasitisme (+ −), **coopération** : mutualisme (+ +) ; durable et intime, c'est une **symbiose** (mycorhize).",
"La matière entre (photosynthèse, absorption racinaire), circule dans le réseau trophique, sort (respiration, évapotranspiration, érosion) ; les décomposeurs la recyclent.",
"Bilan = entrées − sorties : positif, l'écosystème stocke du carbone.",
"La résilience est favorisée par la complexité du réseau et la diversité ; l'équilibre est **dynamique**."
],
"methode": {
"titre": "Pour nommer une interaction",
"etapes": [
"Je note pour chaque partenaire s'il y gagne (+) ou y perd (−).",
"− − : compétition ; + − : prédation ou parasitisme.",
"+ + : mutualisme ; durable et obligatoire : symbiose."
]
},
"piege": "Les végétaux **respirent aussi**, jour et nuit : le jour, la photosynthèse masque la respiration sans l'arrêter.",
"exemple": {
"enonce": "Une forêt fixe 12 t C/ha/an par photosynthèse et en rejette 10 par respiration. Bilan ?",
"solution": [
"Bilan = 12 − 10 = **+2 t C/ha/an** (une différence, pas une somme).",
"Elle stocke du carbone."
]
}
},
"svt-services": {
"def": [
[
"Services écosystémiques",
"Bénéfices gratuits que l'humanité tire des écosystèmes."
],
[
"Ingénierie écologique",
"Techniques pour manipuler, exploiter ou réparer les écosystèmes et en tirer durablement des bénéfices."
]
],
"regles": [
"L'humain est un élément des écosystèmes, en interaction avec des espèces parasites, commensales, domestiquées ou exploitées.",
"Trois services : **approvisionnement** (bois, fruits, pollinisation des cultures), **régulation** (épuration, lutte contre l'érosion, fixation du carbone), **culturels** (loisirs, valeur esthétique).",
"Impacts : exploitation, modification du biotope local ou global (climat, espèces invasives) → perte de biodiversité.",
"Ingénierie écologique : **conservation**, **restauration**, **compensation** (recréer ailleurs un milieu équivalent).",
"Gestion rationnelle : couper chaque année moins de bois que la forêt n'en produit."
],
"methode": {
"titre": "Pour classer un service",
"etapes": [
"Je me demande : que reçoit l'humain ?",
"Un produit récolté : approvisionnement.",
"Un processus qui protège ou nettoie : régulation.",
"Une valeur pour l'esprit ou les loisirs : culturel."
]
},
"piege": "Une forêt qui stocke du carbone ne fournit rien à récolter : c'est un service de **régulation**, pas d'approvisionnement.",
"exemple": {
"enonce": "Classer les services d'une mangrove.",
"solution": [
"Protection de la côte contre l'érosion et les vagues : régulation.",
"Abri des jeunes poissons pêchés plus tard : approvisionnement.",
"Attrait pour les promeneurs : culturel."
]
}
},
"svt-mutations-sante": {
"def": [
[
"Maladie monogénique",
"Maladie qui dépend d'un seul gène ; autosomique si ce gène n'est pas sur un chromosome sexuel."
],
[
"Porteur sain",
"Hétérozygote (un allèle normal, un muté) non malade."
]
],
"regles": [
"Maladie **autosomique récessive** : seuls les homozygotes m//m sont atteints ; un allèle normal suffit à produire assez de protéine.",
"Deux porteurs N//m : risque **1/2 × 1/2 = 1/4** à chaque grossesse.",
"Deux parents sains avec un enfant atteint : allèle récessif. Une fille atteinte de père sain exclut une transmission récessive liée à X.",
"Mucoviscidose : gène CFTR (protéine canal), plus de 2 000 allèles mutés connus.",
"Traitements : médicaments, contrôle du milieu (régime, kinésithérapie respiratoire), thérapie génique (apporter un allèle fonctionnel)."
],
"methode": {
"titre": "Pour calculer un risque",
"etapes": [
"J'écris les génotypes certains (atteint m//m, ses parents sains N//m).",
"Pour une personne saine incertaine, je calcule sa probabilité d'être porteuse.",
"Je multiplie les probabilités de transmission."
]
},
"piege": "Chez une personne **saine**, on retire le cas mm : le frère sain d'un atteint est porteur avec 2/3, pas 1/2. Et 1/4 n'est pas « un enfant sur quatre exactement » : chaque grossesse est un tirage indépendant.",
"exemple": {
"enonce": "Le frère sain d'une personne atteinte a un enfant avec une porteuse certaine. Risque ?",
"solution": [
"Cas NN, Nm, mN (mm exclu) : porteur avec 2/3.",
"Risque = 2/3 × 1/2 × 1/2 = **1/6**."
]
}
},
"svt-multifactoriel": {
"def": [
[
"Maladie multigénique",
"Maladie qui dépend de l'interaction de nombreux gènes."
],
[
"Prédisposition",
"Allèle qui rend une maladie plus probable, sans la rendre certaine."
],
[
"Maladie multifactorielle",
"Maladie due aux gènes, au mode de vie et au milieu (diabète de type 2, maladies cardiovasculaires)."
]
],
"regles": [
"Le fond génétique, le mode de vie (alimentation, activité, tabac) et le milieu (soleil) interagissent.",
"Épidémiologie **descriptive** : où, quand, chez qui. **Analytique** : cherche les facteurs de risque.",
"**Cohorte** : on suit exposés et non-exposés, puis on compare la maladie (solide, longue, coûteuse).",
"**Cas-témoins** : on part de malades et de non-malades, on compare l'exposition passée (rapide, dépend de la mémoire et du choix des témoins).",
"**Corrélation n'est pas causalité** : glaces et noyades montent ensemble à cause de la chaleur."
],
"methode": {
"titre": "Pour juger un titre « On a trouvé le gène de… »",
"etapes": [
"Combien de personnes étudiées ?",
"Y avait-il un groupe témoin ?",
"L'allèle rend-il la maladie certaine ou plus probable ?",
"Les autres facteurs ont-ils été contrôlés ?"
]
},
"piege": "Un exemple individuel (le grand-père fumeur jamais malade) ne contredit pas une statistique : un risque augmenté reste une probabilité.",
"exemple": {
"enonce": "Cohorte : 30 malades sur 1 000 exposés, 10 sur 1 000 non-exposés. Conclure.",
"solution": [
"Fréquences : 3 % contre 1 %.",
"Rapport : 3 ÷ 1 = **risque relatif de 3** (on compare par un rapport).",
"Le facteur est suspect, pas coupable à coup sûr : éliminer les autres facteurs, chercher un mécanisme."
]
}
},
"svt-cancers": {
"def": [
[
"Cancérisation",
"Une lignée de cellules somatiques à prolifération incontrôlée, formant une tumeur (clone)."
]
],
"regles": [
"Origines des altérations : mutations **spontanées**, mutations **induites** (UV, tabac, pollutions), **virus** (HPV, hépatite B).",
"Il faut en général plusieurs altérations successives dans la même lignée : le risque augmente avec l'âge.",
"Mutations **somatiques** : non transmises aux enfants ; seule une susceptibilité peut être héritée.",
"Facteurs dominants : poumon/tabac, peau/UV, foie/hépatite B et alcool, col de l'utérus/HPV.",
"Prévention : éviter les mutagènes, dépister, vacciner (hépatite B, HPV)."
],
"methode": {
"titre": "Pour estimer l'effet d'un facteur",
"etapes": [
"Je relève l'incidence avec et sans exposition.",
"Je calcule le rapport (pas la différence).",
"Je conclus : le risque est multiplié par ce rapport."
]
},
"piege": "Le vaccin HPV ne soigne pas un cancer : il empêche l'infection, donc les altérations qu'elle favorise. L'effet se voit des années plus tard (vaccination dès 11 ans, filles et garçons, en France).",
"exemple": {
"enonce": "Cancer du poumon : 150 pour 100 000 chez les fumeurs, 10 pour 100 000 chez les non-fumeurs (données fictives). Comparer.",
"solution": [
"150 ÷ 10 = 15.",
"Le risque est **multiplié par 15** (et non « +140 »)."
]
}
},
"svt-antibiotiques": {
"def": [
[
"Antibiotique",
"Molécule qui tue les bactéries ou bloque leur multiplication, sans effet sur les virus."
],
[
"Antibiogramme",
"Test : un halo d'inhibition autour d'une pastille = antibiotique efficace ; pas de halo = résistance."
]
],
"regles": [
"1928 : **Fleming** découvre la pénicilline (moisissure Penicillium).",
"Des mutations aléatoires rendent quelques bactéries résistantes **avant** tout traitement.",
"L'antibiotique **sélectionne** : les sensibles meurent, les résistantes se multiplient.",
"L'usage massif (santé, élevage, agriculture) augmente les résistances et crée des multirésistantes.",
"Usage raisonné : jamais contre un virus, durée prescrite par le médecin, moins en élevage."
],
"methode": {
"titre": "Pour rédiger le raisonnement évolutionniste",
"etapes": [
"Variation : des mutations aléatoires créent des résistantes avant le traitement.",
"Sélection : l'antibiotique élimine les sensibles.",
"Les résistantes, sans compétitrices, se multiplient et transmettent leur allèle."
]
},
"piege": "« L'antibiotique provoque une mutation de résistance » est faux : la mutation précède le traitement. Et ce sont les bactéries, pas le patient, qui deviennent résistantes.",
"exemple": {
"enonce": "Une culture compte 10^{9} bactéries ; taux de mutation de résistance : 10^{−7}. Nombre de résistantes ?",
"solution": [
"10^{9} × 10^{−7} = 10^{9 − 7} = 10^{2} = **100**.",
"Avec des milliards de bactéries, des résistantes sont presque sûrement là avant le traitement."
]
},
"medecine": "Au bloc, l'antibioprophylaxie (SFAR) injecte un antibiotique juste avant certaines opérations, en général dans l'heure qui précède l'incision, et reste volontairement courte, sur décision médicale : chaque jour en trop sélectionne des bactéries résistantes."
},
"svt-immunite-innee": {
"def": [
[
"Immunité innée",
"Défense génétiquement déterminée, présente dès la naissance, rapide, sans apprentissage, chez tous les animaux."
],
[
"Phagocytose",
"Adhésion, englobement dans une vésicule, digestion de l'intrus (macrophages, granulocytes)."
]
],
"regles": [
"Elle reconnaît des **motifs moléculaires partagés** par de nombreux intrus : elle n'est pas spécifique d'un microbe.",
"Réaction inflammatoire : **rougeur et chaleur** (vaisseaux dilatés), **gonflement** (plasma dans les tissus), **douleur** (terminaisons nerveuses stimulées).",
"Sentinelles (mastocytes, macrophages, cellules dendritiques) → médiateurs (histamine, prostaglandines, interleukines) → arrivée de granulocytes et monocytes.",
"Les cellules dendritiques migrent vers les ganglions : elles préparent l'immunité adaptative.",
"AINS (ibuprofène, aspirine) : bloquent la synthèse des prostaglandines ; paracétamol : antalgique, très peu anti-inflammatoire."
],
"methode": {
"titre": "Pour comparer un tissu avant/pendant l'inflammation",
"etapes": [
"Je regarde les vaisseaux : dilatés ?",
"Je repère les globules blancs sortis dans le tissu.",
"Je cherche l'œdème entre les cellules."
]
},
"piege": "La rougeur vient de l'afflux de sang dans des vaisseaux dilatés, pas d'une sortie de globules rouges. Un anti-inflammatoire ne tue pas les bactéries : c'est le rôle d'un antibiotique.",
"exemple": {
"enonce": "Des cellules produisent moins de prostaglandines avec ibuprofène que sans. Interpréter.",
"solution": [
"L'ibuprofène bloque la synthèse de ce médiateur.",
"D'où la baisse de la douleur et du gonflement.",
"Nuance : l'inflammation reste utile à la défense ; avis médical."
]
}
},
"svt-immunite-adaptative": {
"def": [
[
"Antigène",
"Motif moléculaire précis reconnu par l'immunité adaptative."
],
[
"Anticorps",
"Protéine en Y (2 chaînes lourdes, 2 légères) dont les extrémités variables fixent un antigène : complexe immun."
]
],
"regles": [
"Propre aux **vertébrés**, spécifique. **LB** → plasmocytes → anticorps ; **LT CD8** → T cytotoxiques (tuent les cellules infectées) ; **LT CD4** → T auxiliaires (interleukines).",
"Diversité par **recombinaison** au hasard de segments de gènes : on **multiplie** les possibilités.",
"Élimination des lymphocytes anti-soi, puis **sélection, amplification, différenciation clonales** (effecteurs + mémoire) : délai de plusieurs jours.",
"Réponse secondaire, grâce aux cellules mémoire : plus rapide et plus intense.",
"Le VIH détruit les LT CD4 : réponses B et T CD8 effondrées, maladies opportunistes (sida)."
],
"methode": {
"titre": "Pour analyser la réponse à un virus (grippe)",
"etapes": [
"Immunité innée : freine le virus.",
"Anticorps : neutralisent les virus libres.",
"T cytotoxiques : détruisent les cellules infectées.",
"T auxiliaires : activent les deux ; phagocytose des complexes immuns."
]
},
"piege": "Un plasmocyte sécrète des anticorps mais ne phagocyte pas ; les T cytotoxiques tuent des cellules infectées, pas des virus libres, et ne produisent pas d'anticorps.",
"exemple": {
"enonce": "40 × 25 × 6 segments pour la chaîne lourde, 200 chaînes légères. Nombre d'anticorps ?",
"solution": [
"Chaîne lourde : 40 × 25 × 6 = 6 000.",
"Total : 6 000 × 200 = **1 200 000** (on multiplie, on n'additionne pas)."
]
},
"medecine": "Après une greffe de rein ou de cœur, le receveur reconnaît comme étrangères les molécules HLA du donneur ; surtout des LT, aidés parfois d'anticorps, attaquent le greffon : on prévient ce rejet par un donneur compatible et des immunosuppresseurs."
},
"svt-vaccination": {
"def": [
[
"Vaccin préventif",
"Produit immunogène non pathogène (virus atténué ou inactivé, particules, fragments) qui crée des cellules mémoire."
],
[
"Adjuvant",
"Déclenche la réaction innée, indispensable à la réaction adaptative."
],
[
"Anticorps monoclonaux",
"Anticorps tous identiques, issus d'un clone, dirigés contre un seul antigène."
]
],
"regles": [
"Vaccin : réponse primaire + cellules mémoire ; au vrai contact, réponse secondaire rapide et forte. Rappels pour entretenir la mémoire.",
"Repères : **1796** Jenner (vaccine), **1885** Pasteur (rage, Joseph Meister), **1980** variole éradiquée (OMS).",
"Au-delà d'un seuil de couverture, l'agent ne circule plus et les non-vaccinés sont protégés : **p = 1 − 1/R_{0}**.",
"Plus l'agent est contagieux, plus le seuil est élevé.",
"Immunothérapie : soigne (vaccins thérapeutiques, anticorps monoclonaux, hybridomes de Köhler et Milstein, 1975 ; trastuzumab)."
],
"methode": {
"titre": "Pour calculer un seuil de couverture",
"etapes": [
"Je relève R_{0}.",
"Je calcule 1/R_{0}.",
"Seuil : p = 1 − 1/R_{0} (et non 1/R_{0})."
]
},
"piege": "Vaccin préventif (avant l'infection, chez une personne saine) et immunothérapie (traitement d'une maladie installée) ne se confondent pas.",
"exemple": {
"enonce": "Seuil de couverture pour la rougeole (R_{0} ≈ 15) et pour un agent de R_{0} = 4 ?",
"solution": [
"Rougeole : p = 1 − 1/15 ≈ 0,93, soit environ **93 %**.",
"R_{0} = 4 : p = 1 − 1/4 = **75 %** (pas 25 %)."
]
}
},
"tsvt-brassage": {
"def": [
[
"Clone",
"Cellules génétiquement identiques issues de mitoses, aux mutations près."
],
[
"Crossing-over",
"Échange de portions de chromatides entre homologues, aux chiasmas, en prophase I."
]
],
"regles": [
"Un clone ne se diversifie que par **mutations** ; une mutation irréversible donne un sous-clone.",
"Méiose (2n → n) + fécondation (n → 2n) : caryotype stable, allèles brassés.",
"**Interchromosomique** (anaphase I) : paires séparées indépendamment ; A//a B//b → AB, Ab, aB, ab à 25 % ; n paires → 2^{n} (2^{23} ≈ 8,4 millions chez l'humain).",
"**Intrachromosomique** (prophase I) : gènes liés AB//ab → parentaux majoritaires, recombinés minoritaires.",
"Accidents : non-disjonction → n + 1 ou n − 1 (trisomie 21) ; crossing-over inégal → duplication, famille multigénique (globines)."
],
"methode": {
"titre": "Pour schématiser la méiose avec deux gènes",
"etapes": [
"Je dessine la cellule mère, allèles sur chaque chromatide.",
"Gènes indépendants : les deux dispositions en métaphase I → 4 types à 25 %.",
"Gènes liés : un crossing-over en prophase I entre les deux gènes → recombinés."
]
},
"piege": "Le crossing-over crée de nouvelles **combinaisons**, pas de nouveaux allèles : seules les mutations créent des allèles.",
"exemple": {
"enonce": "Non-disjonction : combien de gamètes anormaux sur 4 ?",
"solution": [
"Homologues ensemble en anaphase I : **4 sur 4** (deux à n + 1, deux à n − 1).",
"Chromatides sœurs ensemble en anaphase II : **2 sur 4**."
]
}
},
"tsvt-genetique": {
"def": [
[
"Test-cross",
"Croisement F1 × homozygote récessif : révèle les gamètes de la F1."
],
[
"Codominance",
"Deux allèles exprimés tous les deux (A et B donnent le groupe AB ; O est récessif)."
]
],
"regles": [
"Lignées pures croisées → F1 homogène hétérozygote, dont le phénotype révèle l'allèle dominant (Mendel, 1866).",
"Test-cross, 2 gènes **indépendants** : 4 phénotypes à **25 %**. F1 × F1 : 9/16, 3/16, 3/16, 1/16.",
"Gènes **liés** : parentaux majoritaires, recombinés minoritaires (< 50 %), dus aux crossing-over (Morgan, drosophile).",
"Gène sur X : résultats différents selon le sexe ; croisements réciproques différents.",
"Chez l'humain : arbres généalogiques et séquençage (trios, bases de données, CFTR)."
],
"methode": {
"titre": "Pour exploiter un test-cross à deux gènes",
"etapes": [
"J'écris les génotypes (A//a) et la dominance déduite de la F1.",
"Le parent récessif ne donne que des gamètes ab : chaque phénotype [ ] traduit un gamète de la F1.",
"Je calcule les % et je classe parentaux / recombinés.",
"4 × 25 % : indépendants ; parentaux très majoritaires : liés."
]
},
"piege": "9/16, 3/16, 3/16, 1/16 sont les proportions d'un croisement F1 × F1, pas d'un test-cross.",
"exemple": {
"enonce": "Test-cross : 412 [gris, longues], 405 [noir, vestigiales], 93 [gris, vestigiales], 90 [noir, longues].",
"solution": [
"Total : 1 000.",
"Parentaux : (412 + 405) / 1 000 = 81,7 %.",
"Recombinés : (93 + 90) / 1 000 = 18,3 %, loin des 25 % attendus.",
"Gènes **liés** : 18,3 % des gamètes de la F1 sont recombinés."
]
}
},
"tsvt-transferts": {
"def": [
[
"Transfert horizontal",
"Passage de gènes entre organismes contemporains, pas forcément apparentés, hors reproduction sexuée."
],
[
"Endosymbiose",
"Une cellule englobe une bactérie qui survit, se divise en elle, et l'association est transmise aux générations suivantes."
]
],
"regles": [
"L'ADN a la même structure chez tous les êtres vivants : un fragment venu d'ailleurs peut être intégré et utilisé.",
"Voies de transfert horizontal : **transformation** (ADN libre capté), conjugaison entre bactéries, virus qui transportent des gènes.",
"Les gènes de **résistance aux antibiotiques** circulent ainsi d'une bactérie à l'autre même entre espèces.",
"Mitochondries et chloroplastes descendent de bactéries : ADN propre circulaire, double membrane, division binaire, gènes proches de groupes bactériens.",
"La diversité vient aussi d'associations (microbiote), d'objets recrutés (phénotype étendu) et de comportements appris (évolution culturelle)."
],
"methode": {
"titre": "Pour argumenter l'origine endosymbiotique d'un organite",
"etapes": [
"Je relève un ADN circulaire propre.",
"Je relève double membrane et division autonome.",
"Je place ses gènes dans un arbre phylogénétique, près d'un groupe bactérien.",
"Je conclus par la **convergence** des arguments."
]
},
"piege": "La transformation ne crée pas de mutation : elle apporte un ADN déjà existant. Et le transfert des parents aux enfants est vertical, pas horizontal.",
"exemple": {
"enonce": "Griffith (1928) injecte à des souris des R vivants + des S tués par la chaleur. Elles meurent et leur sang contient des S vivants. Conclusion ?",
"solution": [
"Seuls, R vivants et S tués ne tuent pas.",
"Le mélange tue : des R ont été **transformés** par une substance des S morts, transmise à leur descendance.",
"Avery (1944) : seul l'ADN extrait des S transforme les R ; le détruire supprime la transformation. Le principe transformant est l'**ADN**."
]
}
},
"tsvt-populations": {
"def": [
[
"Population",
"Individus d'une même espèce vivant au même endroit et se reproduisant entre eux."
],
[
"Dérive génétique",
"Variation aléatoire des fréquences alléliques due au hasard de la reproduction, forte dans les petites populations."
],
[
"Spéciation",
"Deux populations séparées accumulent des différences qui empêchent les échanges réguliers de gènes."
]
],
"regles": [
"Hardy-Weinberg (1908) : fréquences stables si population très grande, unions au hasard, ni mutation, ni sélection, ni migration.",
"Avec p + q = 1, génotypes : **p^{2}** (AA), **2pq** (Aa), **q^{2}** (aa).",
"Aucune population réelle ne remplit ces conditions : mutations, sélection naturelle (Darwin, 1859), dérive, migrations et préférences sexuelles changent les fréquences. L'évolution est inéluctable.",
"La sélection est orientée ; la dérive est aléatoire (un allèle peut être fixé sans être meilleur). Cas extrêmes : effet fondateur, goulot d'étranglement."
],
"methode": {
"titre": "Pour interpréter un écart à Hardy-Weinberg",
"etapes": [
"Je compte 2N allèles pour N diploïdes (AA compte 2 A, Aa en compte 1).",
"Je calcule p et q, puis les effectifs attendus p^{2}N, 2pqN, q^{2}N.",
"Si observé ≠ attendu, je cherche la condition non remplie : petite population → dérive ; survie inégale → sélection ; arrivées → migration ; choix des partenaires → appariement non aléatoire."
]
},
"piege": "Ne confonds pas q (fréquence d'un allèle) et q^{2} (fréquence d'un génotype) : si q^{2} est la fréquence des malades, il faut prendre la racine carrée pour avoir q.",
"exemple": {
"enonce": "Une maladie récessive touche 1 naissance sur 2 500. Quelle est la fréquence des porteurs hétérozygotes ?",
"solution": [
"q^{2} = 1/2 500, donc q = 1/50 = 0,02 et p = 0,98.",
"2pq = 2 × 0,98 × 0,02 ≈ 0,039.",
"Environ **1 personne sur 25** est porteuse (ne pas oublier le facteur 2)."
]
}
},
"tsvt-datation": {
"def": [
[
"Fossile stratigraphique",
"Espèce à courte durée d'existence et vaste répartition, qui permet des corrélations entre couches éloignées."
],
[
"Demi-vie",
"Durée au bout de laquelle la moitié des atomes pères s'est désintégrée."
],
[
"Fermeture du système",
"Moment où le minéral cesse tout échange avec son environnement : c'est l'âge mesuré."
]
],
"regles": [
"Chronologie relative (avant/après) : **superposition** (Sténon, 1669), **recoupement** (ce qui recoupe est postérieur), **inclusion** (l'inclus est plus ancien).",
"Chronologie absolue : les éléments pères se désintègrent en fils de façon continue et irréversible ; plus il y a de fils par rapport aux pères, plus la roche est vieille.",
"La demi-vie ne dépend ni de la température, ni de la pression : après 1, 2, 3 demi-vies, il reste 1/2, 1/4, 1/8 des pères.",
"Demi-vies : carbone 14 ≈ 5 730 ans, potassium 40 ≈ 1,25 milliard d'années, uranium 238 ≈ 4,5 milliards d'années. On choisit le chronomètre selon l'âge supposé."
],
"methode": {
"titre": "Pour reconstituer une histoire sur une coupe",
"etapes": [
"Je numérote les couches de bas en haut.",
"Je repère failles, filons, plutons, surfaces d'érosion : chacun est postérieur à ce qu'il coupe.",
"Une discordance signifie : dépôt, déformation, érosion, nouveau dépôt.",
"Je corrèle avec les fossiles et j'encadre les âges grâce à une roche magmatique datée."
]
},
"piege": "Le carbone 14 ne date que des restes organiques de moins de quelques dizaines de milliers d'années : inutile pour un granite. La radiochronologie se limite ici aux roches magmatiques.",
"exemple": {
"enonce": "Un minéral contient encore le quart de ses atomes pères (potassium 40). Quel âge a-t-il ?",
"solution": [
"1/4 = 1/2 × 1/2 : il s'est écoulé deux demi-vies.",
"Âge ≈ 2 × 1,25 = **2,5 milliards d'années** (âge de la fermeture du système)."
]
}
},
"tsvt-traces": {
"def": [
[
"Ophiolite",
"Morceau de lithosphère océanique retrouvé sur un continent."
],
[
"Suture",
"Longue bande d'ophiolites dans une chaîne : cicatrice d'un océan fermé puis d'une collision."
],
[
"Marge passive",
"Bord continental d'un océan ouvert, étiré par des failles normales en blocs basculés."
]
],
"regles": [
"Les continents sont des mosaïques : vieux cœurs et ceintures orogéniques (en France : chaîne hercynienne, puis chaîne alpine).",
"Ophiolite, de bas en haut : péridotites, gabbros, **basaltes en coussins** (refroidis sous l'eau), sédiments marins profonds.",
"Remontée : **obduction** (l'océanique chevauche le continent, Oman) ou subduction suivie d'exhumation.",
"Rift continental (Afars) → failles normales, blocs basculés → dorsale → deux marges passives face à face.",
"La Terre alterne réunions des continents (Pangée) et fragmentations."
],
"methode": {
"titre": "Pour ordonner les sédiments d'une marge passive",
"etapes": [
"Je repère les failles inclinées vers l'océan et les blocs aux couches penchées.",
"Les couches en éventail, déposées pendant le jeu des failles, sont **syn-rift**.",
"Les couches horizontales qu'aucune faille ne coupe sont **post-rift** : l'étirement a cessé quand l'océan s'est ouvert."
]
},
"piege": "Faille normale = étirement ; faille inverse et plis = compression. Et une ophiolite n'est pas de la croûte continentale : elle vient d'un plancher océanique.",
"exemple": {
"enonce": "Comment démontrer l'origine océanique du massif du Chenaillet (Alpes) ?",
"solution": [
"On y trouve la succession péridotite, gabbro, basalte en coussins, sédiments profonds.",
"C'est le même ordre et la même nature que dans une lithosphère océanique actuelle.",
"Les coussins prouvent un refroidissement sous l'eau : c'est un reste d'océan fermé."
]
}
},
"tsvt-paleoclimats": {
"def": [
[
"Actualisme",
"Les processus d'aujourd'hui fonctionnaient de la même façon autrefois."
],
[
"δ^{18}O",
"Rapport entre ^{18}O (lourd) et ^{16}O (léger), utilisé comme thermomètre isotopique."
],
[
"Tillite",
"Moraine fossile, témoin d'une glaciation ancienne."
]
],
"regles": [
"Dernière glaciation : environ −120 000 à −11 000 ans ; indices : moraines, pollens froids, faune froide, mer plus basse d'environ 120 m. Depuis : l'Holocène, un interglaciaire.",
"Les carottes antarctiques couvrent environ 800 000 ans d'alternance glaciaire/interglaciaire.",
"Milankovitch : excentricité (≈ 100 000 ans), obliquité (≈ 41 000 ans), précession (≈ 20 000 ans), amplifiées par l'**albédo** et la solubilité du CO_{2}.",
"Échelles longues : refroidissement cénozoïque (altération des chaînes), Crétacé chaud (dorsales actives), glaciation carbonifère-permienne.",
"Altération : CaSiO_{3} + CO_{2} → CaCO_{3} + SiO_{2} : une chaîne qui s'érode piège du CO_{2}."
],
"methode": {
"titre": "Pour lire un δ^{18}O sans se tromper de sens",
"etapes": [
"Glace polaire : δ^{18}O bas → climat froid.",
"Carbonates des foraminifères : δ^{18}O élevé → froid (l'eau légère est stockée dans les calottes).",
"Les deux courbes en miroir sont logiques ; je replace aussi chaque indice à sa paléolatitude."
]
},
"piege": "Les cycles de Milankovitch n'expliquent pas seuls l'amplitude des glaciations : les rétroactions (albédo, CO_{2} océanique) l'amplifient.",
"exemple": {
"enonce": "On trouve des tillites carbonifères en Inde. Y faisait-il froid à l'équateur ?",
"solution": [
"Non : ces continents étaient alors réunis près du **pôle Sud**.",
"Les tillites attestent une vaste glaciation polaire, favorisée par l'altération de la chaîne hercynienne et l'enfouissement du charbon, qui ont retiré du CO_{2}."
]
}
},
"tsvt-rechauffement": {
"def": [
[
"Climat",
"Moyenne des conditions sur au moins trente ans (la météo décrit quelques jours)."
],
[
"Atténuation",
"Réduire les émissions et stocker du carbone."
],
[
"Adaptation",
"Réduire les dégâts du réchauffement."
]
],
"regles": [
"Depuis 150 ans : environ +1 °C (GIEC : 1,1 °C pour 2011-2020 par rapport à 1850-1900), corrélé aux gaz à effet de serre émis par les humains.",
"Un **consensus scientifique** : milliers d'études, mesures indépendantes, modèles testés sur le passé, synthèse par le GIEC (créé en 1988).",
"Effets directs (espèces vers les pôles ou en altitude, vagues de chaleur) et indirects (écosystèmes et leurs services perturbés).",
"Le CO_{2} favorise la photosynthèse, bénéfice limité par désertification, montée de la mer, pathogènes, manque d'eau.",
"Atténuation et adaptation sont complémentaires, comme gestes individuels et politiques collectives (PNACC en France)."
],
"methode": {
"titre": "Pour analyser une stratégie climatique",
"etapes": [
"J'identifie : atténuation ou adaptation ?",
"Je précise le mécanisme : réservoir ou flux de carbone, ou risque réduit.",
"Je chiffre les bénéfices avec les documents.",
"J'indique les limites (durée du stockage, coût, effets secondaires, échelle) et je nuance."
]
},
"piege": "Corrélation ≠ causalité : deux courbes qui montent ensemble ne prouvent rien seules ; la cause s'établit par un mécanisme (l'effet de serre) et l'exclusion des autres explications.",
"exemple": {
"enonce": "Analyse la plantation d'une forêt.",
"solution": [
"Atténuation : la biomasse stocke du carbone chaque année (puits).",
"Bénéfices : puits de carbone, parfois services écosystémiques (sols, eau).",
"Limites : stockage réversible (incendie, sécheresse, coupe), lent, ne compense qu'une partie des émissions."
]
}
},
"tsvt-plante-organisation": {
"def": [
[
"Stomate",
"Orifice microscopique de la feuille par lequel elle échange des gaz avec l'air."
],
[
"Mycorhize",
"Association racine-champignon qui augmente la surface d'absorption."
],
[
"Méristème",
"Zone de cellules qui se divisent par mitose, à l'extrémité des tiges et des racines."
],
[
"Phytomère",
"Module répété : un morceau de tige, une feuille et un bourgeon à son aisselle."
]
],
"regles": [
"Fixée à l'interface sol-air, la plante développe d'immenses surfaces d'échange (feuilles, racines à poils absorbants, mycorhizes).",
"**Xylème** : sève brute (eau, ions) des racines vers les feuilles. **Phloème** : sève élaborée (sucres) vers les organes qui consomment ou stockent.",
"Croissance : mitoses dans le méristème, puis élongation, puis différenciation ; organisation modulaire.",
"L'auxine stimule l'élongation : côté ombragé plus allongé → phototropisme (Darwin père et fils, 1880 : la pointe perçoit la lumière)."
],
"methode": {
"titre": "Pour localiser la zone d'élongation d'une racine",
"etapes": [
"Je trace des repères équidistants à l'encre.",
"J'observe après un ou deux jours.",
"Les repères qui se sont écartés désignent la zone d'élongation, juste au-dessus de l'extrémité."
]
},
"piege": "Les stomates n'absorbent pas l'eau : ils échangent des gaz, l'eau entre par les racines. Et la sève élaborée ne fait pas que monter : elle va vers tous les organes consommateurs, y compris vers le bas.",
"exemple": {
"enonce": "Repères tous les 1 mm. Après 24 h, depuis la pointe : 1,2 ; 3,5 ; 2,0 ; 1,0 ; 1,0 mm. Où est la zone d'élongation ?",
"solution": [
"Les 2^{e} et 3^{e} intervalles se sont le plus allongés (3,5 et 2,0 mm).",
"L'élongation se fait surtout dans les **2^{e} et 3^{e} millimètres** ; plus haut, les cellules ne s'allongent plus."
]
}
},
"tsvt-plante-matiere": {
"def": [
[
"Photosynthèse",
"Production de matière organique à partir de CO_{2} et d'eau, grâce à l'énergie lumineuse, dans les chloroplastes."
],
[
"Photolyse de l'eau",
"Décomposition de l'eau grâce à la lumière, qui libère le dioxygène."
],
[
"Autotrophe",
"Qui fabrique toute sa matière organique à partir de matière minérale."
]
],
"regles": [
"Bilan : 6 CO_{2} + 6 H_{2}O → C_{6}H_{12}O_{6} + 6 O_{2} (lumière, chloroplastes).",
"Le CO_{2} est **réduit** en glucose et sucres solubles ; le dioxygène vient de l'**eau**.",
"Les sucres voyagent dans la sève élaborée, puis des enzymes les transforment : cellulose et lignine (parois), réserves (amidon, saccharose, protéines, lipides), anthocyanes (attirer) et tanins (repousser herbivores).",
"Ingenhousz (1779) : la plante ne « restaure » l'air qu'à la lumière."
],
"methode": {
"titre": "Pour mettre l'amidon en évidence",
"etapes": [
"Je garde la feuille 48 h à l'obscurité, puis j'en cache une partie et j'éclaire.",
"Je décolore à l'alcool, puis j'ajoute de l'eau iodée.",
"Seule la partie éclairée bleuit (bleu-violet) : il faut la lumière. Feuille panachée : seules les zones vertes bleuissent, il faut la chlorophylle."
]
},
"piege": "La plante respire aussi, jour et nuit : elle ne fait pas que « respirer à l'envers ». Ne confonds pas amidon (réserve insoluble) et glucose (sucre soluble qui circule).",
"exemple": {
"enonce": "Avec H_{2}^{18}O, le dioxygène dégagé est marqué ; avec C^{18}O_{2} et de l'eau normale, il ne l'est pas. Conclusion ?",
"solution": [
"Seul l'oxygène de l'eau se retrouve dans le dioxygène.",
"Le dioxygène vient de **l'eau**, par photolyse, et non du CO_{2}."
]
}
},
"tsvt-plante-reproduction": {
"def": [
[
"Totipotence",
"Capacité d'une cellule à redonner tous les types de cellules."
],
[
"Pollinisation",
"Transport du pollen des étamines jusqu'au pistil (avant la fécondation)."
],
[
"Coévolution",
"Influence réciproque de deux espèces au cours de l'évolution, comme plantes et pollinisateurs."
]
],
"regles": [
"Reproduction asexuée : un fragment redonne une plante entière (stolon, tubercule, bouture) → un **clone**.",
"Fleur : étamines (pollen, gamètes mâles), pistil (ovules dans l'ovaire, gamètes femelles).",
"Autofécondation possible chez certaines espèces ; ailleurs, l'incompatibilité impose une fécondation croisée.",
"Après fécondation : l'**ovaire devient le fruit**, l'**ovule devient la graine** (embryon + réserves).",
"Pollen transporté par un animal (fleur entomogame si insectes) ou le vent ; dispersion des graines par animaux, vent, eau ou la plante elle-même."
],
"methode": {
"titre": "Pour disséquer une fleur entomogame",
"etapes": [
"J'enlève les pièces de l'extérieur vers l'intérieur : sépales, pétales, étamines, pistil.",
"Je les dispose en cercles.",
"Je relie chaque pièce à une fonction : attirer, produire le pollen, recevoir le pollen, protéger les ovules."
]
},
"piege": "Le fruit ne vient pas de la graine : c'est l'ovaire qui devient fruit, l'ovule qui devient graine. Et le grain de pollen n'est pas une graine.",
"exemple": {
"enonce": "On ouvre une gousse de petit pois. Que sont la gousse et chaque petit pois ?",
"solution": [
"La gousse est le **fruit** (ancien ovaire).",
"Chaque petit pois est une **graine** (ancien ovule).",
"Le haricot vert qu'on mange est donc un fruit."
]
}
},
"tsvt-domestication": {
"def": [
[
"Domestication",
"Transformation d'une espèce sauvage en espèce cultivée par sélection artificielle."
],
[
"Déhiscence",
"Ouverture spontanée des épis ou gousses qui libère les graines."
],
[
"Transgénèse",
"Introduction dans une plante d'un gène d'une autre espèce (OGM)."
]
],
"regles": [
"Sélection d'abord empirique, aujourd'hui programmée (agriculture : environ 10 000 ans au Proche-Orient pour le blé).",
"Caractères retenus utiles à l'humain : graines plus grosses et nombreuses, **perte de la déhiscence**, maturité regroupée, moins de défenses chimiques.",
"Relation **mutualiste** ; les nombreuses variétés (chou, brocoli…) d'une même espèce viennent de mutations dans quelques gènes.",
"La domestication appauvrit la diversité allélique : maladies facilitées (mildiou en Irlande dès 1845, environ un million de morts).",
"Hybridation, transgénèse, édition génomique accélèrent la création de variétés ; un régime riche en amidon a aussi favorisé chez l'humain plus de copies du gène de l'amylase."
],
"methode": {
"titre": "Pour comparer une plante sauvage et sa forme cultivée",
"etapes": [
"Je fais un tableau : colonnes sauvage / cultivée.",
"Lignes : taille et nombre des graines, déhiscence, défenses, précocité, diversité génétique.",
"Pour chaque caractère, je dis s'il sert la plante ou l'humain."
]
},
"piege": "Ne confonds pas sélection (choisir parmi des variations déjà présentes, sans toucher l'ADN) et transgénèse (ajouter un gène d'une autre espèce).",
"exemple": {
"enonce": "Compare la téosinte et le maïs.",
"solution": [
"Téosinte : quelques grains enfermés dans une enveloppe dure, qui se détachent seuls.",
"Maïs : centaines de grains nus qui restent attachés.",
"Le maïs ne peut plus se ressemer seul : il **dépend de l'agriculteur**."
]
}
},
"tsvt-reflexe": {
"def": [
[
"Réflexe myotatique",
"Contraction d'un muscle en réponse à son propre étirement."
],
[
"Potentiel d'action",
"Brève inversion, toujours identique, de la tension de la membrane du neurone."
],
[
"Synapse",
"Relais chimique : un neurotransmetteur traverse la fente synaptique."
]
],
"regles": [
"Arc réflexe : fuseau neuromusculaire → neurone sensoriel → moelle épinière → neurone moteur → muscle.",
"Réflexe **monosynaptique** : une seule synapse entre neurone sensoriel et neurone moteur ; le cerveau n'est pas nécessaire.",
"Intensité codée par la **fréquence** des potentiels d'action (amplitude constante ≈ 100 mV, de −70 à +30 mV) ; à la synapse, par la concentration de neurotransmetteur.",
"Synapse neuromusculaire : acétylcholine → potentiel d'action → sortie de calcium du réticulum sarcoplasmique → contraction.",
"L'antagoniste est inhibé par un petit neurone de la moelle et se relâche."
],
"methode": {
"titre": "Pour raisonner sur une lésion",
"etapes": [
"Si le réflexe disparaît, un des cinq éléments est atteint.",
"Racine dorsale lésée : plus de sensibilité ni de réflexe.",
"Neurone moteur lésé : plus de réflexe ni de mouvement volontaire du muscle."
]
},
"piege": "L'intensité n'est pas codée par l'amplitude des potentiels d'action (constante), mais par leur nombre par seconde. Et ce n'est pas le cerveau qui commande le réflexe.",
"exemple": {
"enonce": "Le message parcourt 0,9 m du récepteur à la moelle en 15 ms. Vitesse ?",
"solution": [
"15 ms = 0,015 s.",
"v = 0,9 / 0,015 = **60 m/s**."
]
}
},
"tsvt-cerveau": {
"def": [
[
"Aires motrices",
"Bande de cortex qui s'active avant chaque mouvement volontaire."
],
[
"Plasticité cérébrale",
"Modification des connexions et de l'étendue des zones du cortex par l'apprentissage ou la récupération."
],
[
"Molécule exogène",
"Substance venue de l'extérieur (alcool, nicotine, cannabis, cocaïne) qui perturbe les messages nerveux."
]
],
"regles": [
"Chaque hémisphère commande surtout le côté **opposé** du corps.",
"Trajet : aires motrices → faisceaux dans la moelle → synapse avec les neurones moteurs → muscles.",
"Le neurone moteur intègre synapses excitatrices et inhibitrices : sommation **spatiale** (plusieurs synapses en même temps) et **temporelle** (une synapse, messages rapprochés) ; au-delà d'un seuil, un message unique codé en fréquence.",
"Chaque fibre musculaire ne dépend que d'un seul neurone moteur.",
"Nicotine : récepteurs de l'acétylcholine ; cocaïne : bloque le recaptage de la dopamine ; système de récompense → addiction."
],
"methode": {
"titre": "Pour lire une IRMf",
"etapes": [
"Je repère quelle zone s'allume pour quel mouvement.",
"Je note le côté : main droite → cortex moteur gauche.",
"Après une lésion, des zones voisines actives signalent la plasticité."
]
},
"piege": "Le cerveau adulte change encore (plasticité). Et ne confonds pas neurotransmetteur (produit par le corps) et molécule exogène (venue de l'extérieur).",
"exemple": {
"enonce": "Après un AVC dans l'hémisphère gauche, un patient bouge mal le bras droit. Après six mois de rééducation, l'IRMf montre des zones voisines de la lésion actives. Interprète.",
"solution": [
"L'hémisphère gauche commande le côté droit.",
"Les neurones morts ne repoussent pas : d'autres neurones ont pris le relais.",
"C'est la **plasticité cérébrale**."
]
}
},
"tsvt-muscle-energie": {
"def": [
[
"Sarcomère",
"Unité répétée de filaments d'actine et de myosine dans la fibre musculaire."
],
[
"ATP",
"Monnaie d'énergie des cellules, non stockée, refabriquée en permanence."
],
[
"Fermentation lactique",
"Voie sans dioxygène : pyruvate → lactate, 2 ATP par glucose."
]
],
"regles": [
"Le muscle **tire** en raccourcissant ; les muscles vont par paires antagonistes.",
"Les têtes de myosine accrochent l'actine, pivotent, se décrochent : glissement des filaments, grâce au calcium et à l'ATP.",
"Respiration : glycolyse (**hyaloplasme**, glucose → 2 pyruvate), cycle de Krebs et chaîne respiratoire (**mitochondrie**).",
"Bilan : C_{6}H_{12}O_{6} + 6 O_{2} → 6 CO_{2} + 6 H_{2}O, environ **30 à 32 ATP** par glucose (36 à 38 dans des manuels plus anciens).",
"Sprint : large place à la fermentation ; effort long : respiration."
],
"methode": {
"titre": "Pour calculer un rendement",
"etapes": [
"J'écris : rendement = énergie stockée dans l'ATP / énergie du glucose.",
"Je multiplie le nombre d'ATP par 30,5 kJ.",
"Je divise par 2 860 kJ et j'exprime en %."
]
},
"piege": "La fermentation lactique ne produit pas de CO_{2}, et la glycolyse n'a pas lieu dans la mitochondrie mais dans le hyaloplasme.",
"exemple": {
"enonce": "Glucose : 2 860 kJ/mol ; ATP : 30,5 kJ/mol ; respiration : 32 ATP par glucose (énoncé). Compare les rendements.",
"solution": [
"Respiration : 32 × 30,5 = 976 kJ ; 976 / 2 860 ≈ **34 %** (avec 30 ATP : 915 kJ, ≈ 32 %).",
"Fermentation : 2 × 30,5 = 61 kJ ; 61 / 2 860 ≈ **2,1 %**.",
"La respiration fournit 32 / 2 = 16 fois plus d'ATP par glucose."
]
}
},
"tsvt-glycemie": {
"def": [
[
"Glycémie",
"Concentration de glucose dans le sang, maintenue autour de 1 g/L."
],
[
"Glycogène",
"Grand polymère de glucose, réserve du foie et des muscles."
],
[
"Insulinorésistance",
"L'insuline est produite mais les cellules y répondent mal."
]
],
"regles": [
"Pancréas, îlots de Langerhans : **insuline** (cellules β, hypoglycémiante) fait entrer et stocker le glucose dans muscles et foie.",
"**Glucagon** (cellules α, hyperglycémiant) fait sortir le glucose du foie ; le muscle garde son glycogène.",
"Régulation : consigne, capteurs (îlots), messagers, effecteurs, rétrocontrôle. Une hormone n'agit que sur les cellules portant son récepteur.",
"Diabète : glycémie à jeun ≥ 1,26 g/L (deux mesures). Type 1 : cellules β détruites, plus d'insuline. Type 2 : insulinorésistance.",
"Claude Bernard (1855) : le foie libère du glucose ; Banting et Best (1921) isolent l'insuline."
],
"methode": {
"titre": "Pour lire une hyperglycémie provoquée",
"etapes": [
"Je compare le pic et le retour de la glycémie à 2 h.",
"Je regarde l'insulinémie en parallèle.",
"Glycémie haute + insuline nulle → type 1 ; glycémie haute + insuline élevée → type 2."
]
},
"piege": "L'insuline ne « détruit » pas le sucre : elle le fait entrer dans les cellules et stocker. Ne confonds pas glucagon (hormone) et glycogène (réserve).",
"exemple": {
"enonce": "B : pic à 2,3 g/L, encore 2,0 g/L à 2 h, insuline presque nulle. C : même glycémie, insuline très élevée. Diagnostic ?",
"solution": [
"B : absence de sécrétion d'insuline → **type 1**.",
"C : l'insuline est abondante mais les cellules répondent mal → insulinorésistance, **type 2**."
]
}
},
"tsvt-stress": {
"def": [
[
"Stress aigu",
"Réponse normale et utile de l'organisme à un agent stresseur."
],
[
"Rétrocontrôle négatif",
"Le cortisol freine lui-même la sécrétion de CRH, ce qui ramène au calme."
],
[
"Résilience",
"Retour à un fonctionnement durable après le stress."
]
],
"regles": [
"Voie rapide (secondes) : système limbique (amygdale) → voie nerveuse → **médullosurrénale** → adrénaline (cœur, respiration, glucose).",
"Voie lente (minutes) : hypothalamus → CRH → hypophyse → ACTH → **corticosurrénale** → cortisol (glucose mobilisé, immunité freinée).",
"Stress chronique : système débordé, amygdale, hippocampe et cortex préfrontal modifiés (plasticité mal-adaptative).",
"Benzodiazépines : renforcent le GABA ; sédation, dépendance : uniquement sur prescription. Alternatives : sommeil, respiration lente, détente, activité physique.",
"Adaptabilité physiologique ≠ adaptation évolutive (sélection sur des générations)."
],
"methode": {
"titre": "Pour construire le schéma bilan",
"etapes": [
"Stresseur → système limbique.",
"Voie rapide : médullosurrénale → adrénaline.",
"Voie lente : hypothalamus → CRH → hypophyse → ACTH → corticosurrénale → cortisol → effets.",
"Flèche « − » du cortisol vers l'hypothalamus ; j'ajoute les systèmes nerveux, endocrinien, immunitaire."
]
},
"piege": "N'inverse pas : adrénaline au centre (médullosurrénale), cortisol à l'extérieur (corticosurrénale). Et le stress n'est pas toujours nocif : le stress aigu est adaptatif.",
"exemple": {
"enonce": "On injecte un analogue du cortisol à un animal : CRH et ACTH diminuent. Que démontre-t-on ?",
"solution": [
"Le cortisol freine l'hypothalamus et l'hypophyse.",
"C'est un **rétrocontrôle négatif** ; en stress chronique, ce frein est moins efficace et le cortisol reste élevé."
]
}
},
"mx-recurrence": {
"def": [
[
"Hypothèse de récurrence",
"On suppose P(n) vraie pour un entier n ≥ n_{0} fixé, pour en déduire P(n+1)."
]
],
"regles": [
"**Initialisation** : P(n_{0}) est vraie (le premier domino tombe).",
"**Hérédité** : pour tout n ≥ n_{0}, si P(n) est vraie, alors P(n+1) est vraie.",
"Conclusion : P(n) est vraie pour tout n ≥ n_{0}. Vérifier quelques cas ne prouve rien.",
"Les deux étapes sont indispensables : « 10^{n} + 1 divisible par 9 » est héréditaire mais fausse (10^{0} + 1 = 2).",
"On choisit n_{0} selon la propriété : 2^{n} > n^{2} est vraie à partir de 5."
],
"methode": {
"titre": "Pour rédiger une récurrence",
"etapes": [
"J'énonce P(n).",
"J'initialise au rang de départ annoncé.",
"« Supposons P(n) vraie pour un entier n ≥ n_{0} fixé » : j'écris le but au rang n+1 et j'y fais apparaître le rang n (factoriser, ajouter et retrancher).",
"Je conclus en citant les deux étapes."
]
},
"piege": "Le sens compte : on va de P(n) vers P(n+1), jamais l'inverse. Écrire « P(n+1) est vraie » sans s'appuyer sur P(n) n'est pas une hérédité.",
"exemple": {
"enonce": "Montrer que 3 divise 4^{n} − 1 pour tout n ∈ ℕ.",
"solution": [
"Initialisation : 4^{0} − 1 = 0, divisible par 3.",
"Hérédité : 4^{n+1} − 1 = 4(4^{n} − 1) + 3.",
"Si 3 divise 4^{n} − 1, il divise 4(4^{n} − 1) et 3, donc leur somme.",
"Conclusion : 3 divise 4^{n} − 1 pour tout n."
]
}
},
"mx-divisibilite": {
"def": [
[
"a divise b",
"Il existe un entier k tel que b = ka (7 divise 91 car 91 = 7 × 13)."
],
[
"Division euclidienne",
"Pour a ∈ ℤ et b ≥ 1 : a = bq + r avec 0 ≤ r < b, couple (q ; r) unique."
],
[
"Congruence",
"a ≡ b (mod n) ⇔ n divise a − b ⇔ a et b ont le même reste dans la division par n."
]
],
"regles": [
"Le reste est **positif ou nul** : −17 = 5 × (−4) + 3, reste 3.",
"Si a ≡ b et c ≡ d (mod n) : a + c ≡ b + d, ac ≡ bd et a^{k} ≡ b^{k} (mod n).",
"On remplace un grand nombre par un **petit représentant** avant de calculer.",
"On ne simplifie pas librement : 2 × 3 ≡ 2 × 0 (mod 6) mais 3 n'est pas congru à 0.",
"Si d divise a et b, d divise toute combinaison au + bv (u, v entiers).",
"Un carré vaut 0 ou 1 modulo 4 (tableau de restes)."
],
"methode": {
"titre": "Pour trouver le reste d'une grande puissance",
"etapes": [
"Je cherche un petit représentant de la base (2 ≡ −1 mod 3) ou le cycle des puissances.",
"Je fais la division euclidienne de l'exposant par la longueur du cycle.",
"Je lis le reste à la bonne position du cycle."
]
},
"piege": "47 = 5 × 8 + 7 est juste mais ne donne pas le reste : il doit être strictement inférieur au diviseur (47 = 5 × 9 + 2, reste 2).",
"exemple": {
"enonce": "Dernier chiffre de 3^{2026} ?",
"solution": [
"Modulo 10, les puissances de 3 valent 3, 9, 7, 1 puis recommencent (cycle de longueur 4).",
"2026 = 4 × 506 + 2.",
"Donc 3^{2026} ≡ 3^{2} = **9** (mod 10)."
]
}
},
"mx-pgcd": {
"def": [
[
"Premiers entre eux",
"PGCD(a, b) = 1 (4 et 9, sans être premiers)."
],
[
"Nombre premier",
"Entier qui a exactement deux diviseurs positifs : 1 et lui-même."
]
],
"regles": [
"Euclide : si a = bq + r, PGCD(a, b) = PGCD(b, r) ; le **dernier reste non nul** est le PGCD.",
"Bézout : a et b premiers entre eux ⇔ il existe u, v entiers avec au + bv = 1.",
"Gauss : si a divise bc et PGCD(a, b) = 1, alors a divise c.",
"Décomposition unique en facteurs premiers : 360 = 2^{3} × 3^{2} × 5 ; on teste les diviseurs premiers jusqu'à √n.",
"Fermat : p premier, a non divisible par p ⇒ a^{p−1} ≡ 1 (mod p).",
"ax + by = c a des solutions entières ⇔ PGCD(a, b) divise c."
],
"methode": {
"titre": "Pour résoudre ax + by = c (ex. 5x + 3y = 1)",
"etapes": [
"Je trouve une solution particulière : (2 ; −3).",
"Je soustrais : 5(x − 2) = 3(−3 − y).",
"Par Gauss, 3 divise x − 2 : (x ; y) = (2 + 3k ; −3 − 5k), k ∈ ℤ.",
"Je vérifie que ces couples conviennent."
]
},
"piege": "Le PGCD est le dernier **reste** non nul, pas un quotient (36 = 3 × 12 + 0 : le PGCD est 12, pas 3). Ne pas confondre avec le PPCM.",
"exemple": {
"enonce": "Calculer PGCD(84, 36), puis le reste de 3^{100} par 7.",
"solution": [
"84 = 2 × 36 + 12 ; 36 = 3 × 12 + 0 : PGCD = **12**.",
"Fermat : 3^{6} ≡ 1 (mod 7) ; 100 = 6 × 16 + 4.",
"3^{100} ≡ 3^{4} = 81 ≡ **4** (mod 7)."
]
}
},
"mx-complexes": {
"def": [
[
"i",
"Nombre tel que i^{2} = −1."
],
[
"Forme algébrique",
"z = a + ib, a partie réelle, b partie imaginaire (un réel, sans i)."
],
[
"Conjugué",
"Le conjugué de z = a + ib est a − ib."
],
[
"Module",
"|z| = √(a^{2} + b^{2}), distance de O au point (a ; b) : |3 + 4i| = 5."
]
],
"regles": [
"On calcule comme avec des polynômes en remplaçant i^{2} par −1 : (1 + i)^{2} = 2i.",
"z × conjugué(z) = a^{2} + b^{2}, réel positif ; pour diviser, on multiplie par le conjugué du dénominateur.",
"Multiplier par i = **quart de tour** (+90°) ; deux quarts de tour = demi-tour, d'où i^{2} = −1.",
"Si Δ < 0 (coefficients réels) : z = (−b ± i√−Δ)/(2a), deux solutions conjuguées.",
"Pas d'ordre dans ℂ : jamais z > 0 pour un complexe non réel.",
"Nés des équations du 3^{e} degré : Cardan (Ars Magna, 1545), Bombelli (1572)."
],
"methode": {
"titre": "Pour résoudre az^{2} + bz + c = 0 avec Δ < 0",
"etapes": [
"Je calcule Δ et je l'écris (i√−Δ)^{2}.",
"J'applique z = (−b ± i√−Δ)/(2a), sans oublier de diviser par 2a.",
"Je vérifie en remplaçant z."
]
},
"piege": "La partie imaginaire de 3 − 7i est **−7**, pas −7i : c'est le réel b, sans le i.",
"exemple": {
"enonce": "Résoudre z^{2} − 2z + 5 = 0.",
"solution": [
"Δ = 4 − 20 = −16 = (4i)^{2}.",
"z = (2 ± 4i)/2 = **1 ± 2i**.",
"Vérification : (1 + 2i)^{2} = −3 + 4i ; −3 + 4i − 2 − 4i + 5 = 0."
]
}
},
"mx-matrices-graphes": {
"def": [
[
"Degré d'un sommet",
"Nombre d'arêtes qui en partent."
],
[
"Graphe connexe",
"Deux sommets quelconques sont reliés par une chaîne."
],
[
"Matrice d'adjacence",
"Coefficient (i, j) = 1 si les sommets i et j sont reliés, 0 sinon ; symétrique si le graphe est non orienté."
]
],
"regles": [
"Somme des degrés = **2 × nombre d'arêtes**.",
"Produit : coefficient (i, j) = ligne i × colonne j ; **non commutatif**.",
"(a b ; c d) inversible ⇔ ad − bc ≠ 0 ; inverse (1/(ad − bc)) × (d −b ; −c a).",
"Le coefficient (i, j) de A^{n} compte les chemins de longueur n de i à j.",
"Markov : lignes de P de somme 1 ; π_{n+1} = π_{n}P, donc π_{n} = π_{0}P^{n}.",
"État stable : πP = π."
],
"methode": {
"titre": "Pour trouver l'état stable d'une chaîne à 2 états",
"etapes": [
"J'écris π = (p 1 − p).",
"Je traduis πP = π par une équation en p.",
"Je résous et j'interprète."
]
},
"piege": "Avec une distribution en ligne, on écrit **πP**, pas Pπ ; et le produit se fait ligne × colonne, jamais terme à terme.",
"exemple": {
"enonce": "P = (0,9 0,1 ; 0,4 0,6), π_{0} = (1 0). Calculer π_{2} et l'état stable.",
"solution": [
"π_{1} = (0,9 0,1).",
"π_{2} = (0,9 × 0,9 + 0,1 × 0,4 ; 0,9 × 0,1 + 0,1 × 0,6) = (0,85 0,15).",
"p = 0,9p + 0,4(1 − p) ⇔ 0,5p = 0,4 ⇔ p = 0,8.",
"À long terme, **80 %** de jours de beau temps."
]
}
},
"mc-arithmetico-geometriques": {
"def": [
[
"Suite arithmético-géométrique",
"u_{n+1} = a u_{n} + b : on multiplie par a, puis on ajoute b."
],
[
"Point fixe",
"Valeur ℓ telle que ℓ = aℓ + b."
]
],
"regles": [
"Pour a ≠ 1 : ℓ = **b/(1 − a)**.",
"v_{n} = u_{n} − ℓ est géométrique de raison a.",
"u_{n} = ℓ + (u_{0} − ℓ)a^{n} ; si 0 < a < 1, u_{n} → ℓ.",
"Si a > 1, la suite s'éloigne de ℓ (sauf si u_{0} = ℓ).",
"Pour 0 ≤ q < 1 : 1 + q + q^{2} + … tend vers 1/(1 − q).",
"Une limite n'est pas « atteinte » : ici u_{n} < 200 pour tout n."
],
"methode": {
"titre": "Pour obtenir u_{n} en fonction de n",
"etapes": [
"Je résous ℓ = aℓ + b.",
"Je pose v_{n} = u_{n} − ℓ et je montre v_{n+1} = a v_{n}.",
"J'écris v_{n} = v_{0}a^{n}, puis u_{n} = ℓ + v_{n}.",
"Pour un seuil, j'utilise ln (le sens change si je divise par ln a < 0)."
]
},
"piege": "Le point fixe n'est pas b/a mais b/(1 − a) : pour u_{n+1} = 0,8u_{n} + 3, ℓ = 3/0,2 = 15 (et non 3,75).",
"exemple": {
"enonce": "Doses : u_{n+1} = 0,5u_{n} + 100, u_{0} = 100 (mg). Limite ? Rang où u_{n} ≥ 199 ?",
"solution": [
"ℓ = 0,5ℓ + 100 ⇔ ℓ = 200 ; v_{0} = −100.",
"u_{n} = 200 − 100 × 0,5^{n} → **200 mg**.",
"0,5^{n} ≤ 0,01 ⇔ n ≥ ln 0,01 / ln 0,5 ≈ 6,64.",
"Donc **n = 7**, soit la 8^{e} prise."
]
}
},
"mc-modeles-evolution": {
"def": [
[
"Modèle discret",
"Une relation de récurrence (suite)."
],
[
"Modèle continu",
"Une équation différentielle, qui relie la vitesse de variation à la quantité."
]
],
"regles": [
"y′ = ay a pour solutions t ↦ Ke^{at} ; C′ = −kC donne C(t) = C_{0}e^{−kt}.",
"Demi-vie : t_{1/2} = **ln 2 / k** ; une croissance Ke^{at} double toutes les ln 2 / a.",
"Relevé à pas constant, C_{0}e^{−kt} forme une suite géométrique de raison e^{−k}.",
"y′ = −ky + b tend vers le plateau **b/k**.",
"Taux par période 2 % : e^{a} = 1,02, a = ln 1,02 ≈ 0,0198 (≠ 0,02).",
"Un modèle exponentiel n'est valable que sur une plage de temps."
],
"methode": {
"titre": "Pour traduire une phrase en équation",
"etapes": [
"« diminue de 18 % par heure » → u_{n+1} = 0,82u_{n}.",
"« vitesse de disparition proportionnelle à la quantité » → y′ = −ky.",
"« apport constant b, élimination proportionnelle » → y′ = −ky + b."
]
},
"piege": "C(t) = 10 − 0,2t décrit une vitesse constante, pas proportionnelle à C : la bonne solution est 10e^{−0,2t}.",
"exemple": {
"enonce": "Injection : C(t) = 10e^{−0,2t} (mg/L, t en h). C(5), demi-vie, passage sous 1 mg/L ?",
"solution": [
"C(5) = 10e^{−1} ≈ **3,68 mg/L**.",
"t_{1/2} = ln 2 / 0,2 ≈ **3,47 h**.",
"10e^{−0,2t} < 1 ⇔ t > ln 10 / 0,2 ≈ **11,5 h**.",
"Perfusion C′ = −0,2C + 4 : plateau 4/0,2 = 20 mg/L."
]
}
},
"mc-bayes": {
"def": [
[
"Sensibilité",
"P_{M}(T) : chance qu'un malade soit détecté."
],
[
"Spécificité",
"P_{M̄}(T̄) : chance qu'une personne saine ait un test négatif."
],
[
"VPP",
"P_{T}(M) : probabilité d'être malade sachant le test positif."
]
],
"regles": [
"Bayes : P_{B}(A) = P_{A}(B) × P(A) / P(B) (a priori P(A), a posteriori P_{B}(A)).",
"P(B) s'obtient par la formule des **probabilités totales**.",
"La VPP dépend fortement de la **prévalence** : plus la maladie est rare, plus les faux positifs pèsent.",
"Second test (indépendant sachant l'état) : l'a posteriori du premier devient l'a priori du second."
],
"methode": {
"titre": "Pour calculer une VPP",
"etapes": [
"Je nomme les événements et je traduis chaque pourcentage (« parmi les malades, 99 % » → P_{M}(T) = 0,99).",
"Je dresse l'arbre ou le tableau d'effectifs.",
"Je calcule P(T) par les probabilités totales.",
"J'applique P_{T}(M) = P(M ∩ T)/P(T) et j'interprète."
]
},
"piege": "Confondre P_{T}(M) et P_{M}(T) : un test sensible à 99 % peut avoir une VPP de 17 %.",
"exemple": {
"enonce": "Prévalence 1 %, sensibilité 99 %, spécificité 95 %. VPP ?",
"solution": [
"Sur 10 000 : 100 malades dont 99 positifs ; 9 900 sains dont 495 positifs.",
"P(T) = 0,01 × 0,99 + 0,99 × 0,05 = 0,0594.",
"VPP = 0,0099/0,0594 = 99/594 ≈ **16,7 %**.",
"Avec 20 % de malades testés : 0,198/0,238 ≈ 83,2 %."
]
}
},
"mc-loi-geometrique": {
"def": [
[
"Loi géométrique de paramètre p",
"Loi du rang X du premier succès dans des épreuves de Bernoulli identiques et indépendantes."
]
],
"regles": [
"P(X = k) = (1 − p)^{k−1} p, pour k ≥ 1.",
"P(X > k) = (1 − p)^{k} ; P(X ≤ k) = 1 − (1 − p)^{k}.",
"E(X) = **1/p**.",
"**Sans mémoire** : P_{X>m}(X > m + n) = P(X > n).",
"Loi uniforme sur les entiers de 1 à n : chacun a la probabilité 1/n, espérance (n + 1)/2."
],
"methode": {
"titre": "Pour reconnaître et utiliser la loi",
"etapes": [
"Je justifie : épreuves de Bernoulli identiques, indépendantes, X = rang du premier succès.",
"J'identifie p.",
"J'utilise P(X = k) ou P(X > k) ; pour un seuil, ln (sens inversé car ln(1 − p) < 0)."
]
},
"piege": "L'exposant est k − 1 dans P(X = k), mais k dans P(X > k). Et après dix échecs, la probabilité de succès reste p (erreur du joueur).",
"exemple": {
"enonce": "Dé équilibré, X = rang du premier 6. P(X = 3), P(X > 4), E(X) ?",
"solution": [
"P(X = 3) = (5/6)^{2} × 1/6 = 25/216 ≈ **0,116**.",
"P(X > 4) = (5/6)^{4} ≈ **0,482**.",
"E(X) = 1/(1/6) = **6** lancers."
]
}
},
"mc-lois-densite": {
"def": [
[
"Densité sur I",
"Fonction f continue (par morceaux), positive sur I, d'aire totale 1."
],
[
"Fonction de répartition",
"F(x) = P(X ≤ x), croissante de 0 à 1."
]
],
"regles": [
"P(a ≤ X ≤ b) = ∫_{a}^{b} f(x) dx : une probabilité est une **aire**.",
"P(X = a) = 0 : < ou ≤ ne changent rien.",
"E(X) = ∫_{I} x f(x) dx ; V(X) = ∫_{I} (x − E(X))^{2} f(x) dx.",
"Uniforme sur [a ; b] : f = 1/(b − a), P(c ≤ X ≤ d) = (d − c)/(b − a).",
"Uniforme : E = (a + b)/2, V = (b − a)^{2}/12."
],
"methode": {
"titre": "Pour vérifier une densité et calculer",
"etapes": [
"Je vérifie : f continue (par morceaux), f ≥ 0, ∫_{I} f = 1.",
"J'écris l'intégrale avant de calculer.",
"Je contrôle : probabilité entre 0 et 1, espérance dans I."
]
},
"piege": "Une densité peut dépasser 1 (uniforme sur [0 ; 0,5] : densité 2) : c'est l'aire, pas la hauteur, qui est une probabilité.",
"exemple": {
"enonce": "f(x) = 3x^{2} sur [0 ; 1]. Densité ? P(X > 0,5) ? E(X) ?",
"solution": [
"f ≥ 0, continue, ∫_{0}^{1} 3x^{2} dx = 1 : oui.",
"P(X > 0,5) = 1 − 0,5^{3} = **0,875**.",
"E(X) = ∫_{0}^{1} 3x^{3} dx = **3/4**.",
"Bus toutes les 10 min (uniforme sur [0 ; 10]) : P(X > 7) = 0,3 ; E = 5 min."
]
}
},
"mc-loi-exponentielle": {
"def": [
[
"Loi exponentielle de paramètre λ > 0",
"Densité f(x) = λe^{−λx} sur [0 ; +∞[ : durée de vie sans vieillissement."
]
],
"regles": [
"P(X ≤ t) = 1 − e^{−λt} ; P(X > t) = **e^{−λt}**.",
"P(a ≤ X ≤ b) = e^{−λa} − e^{−λb}.",
"E(X) = **1/λ** (durée de vie moyenne).",
"Médiane (demi-vie) : ln 2 / λ, plus petite que la moyenne.",
"Sans mémoire : P_{X>s}(X > s + t) = P(X > t).",
"Ne convient pas à ce qui s'use (pneu, organisme âgé)."
],
"methode": {
"titre": "Pour trouver λ",
"etapes": [
"Durée moyenne donnée : λ = 1/E(X).",
"Demi-vie donnée : λ = ln 2 / t_{1/2}.",
"Probabilité donnée, ex. P(X > 100) = 0,8 : λ = −ln 0,8 / 100 ≈ 0,00223."
]
},
"piege": "P(X > t) = e^{−λt}, pas 1 − e^{−λt} ; et l'espérance est 1/λ, pas λ ni la médiane ln 2/λ.",
"exemple": {
"enonce": "Composant, λ = 0,0005 (h). Durée moyenne ? P(X > 1 000) ? Médiane ?",
"solution": [
"E(X) = 1/0,0005 = **2 000 h**.",
"P(X > 1 000) = e^{−0,5} ≈ **0,607**.",
"Médiane : ln 2 / 0,0005 ≈ 1 386 h.",
"Encore en marche à 1 000 h : P(tenir 2 000 h de plus) = e^{−1} ≈ 0,368, comme un neuf."
]
}
},
"mc-stats-deux-variables": {
"def": [
[
"Point moyen",
"G(x̄ ; ȳ), moyennes des x_{i} et des y_{i}."
],
[
"Droite des moindres carrés",
"Droite y = ax + b qui minimise la somme des carrés des écarts verticaux."
],
[
"Coefficient r",
"Entre −1 et 1, mesure l'intensité du lien **affine** ; signe de la pente."
]
],
"regles": [
"La droite des moindres carrés passe par G : b = ȳ − a x̄.",
"a = Σ(x_{i} − x̄)(y_{i} − ȳ) / Σ(x_{i} − x̄)^{2}.",
"r proche de 0 : pas de lien affine, pas forcément aucun lien.",
"Changement de variable z = ln y pour une évolution exponentielle.",
"**Corrélation n'est pas causalité** ; extrapoler avec prudence."
],
"methode": {
"titre": "Pour faire un ajustement",
"etapes": [
"Je trace le nuage ; s'il est courbé, je pose z = ln y.",
"Je calcule G, puis a, b, r à la calculatrice.",
"J'utilise l'équation (estimer y ou résoudre ax + b = k).",
"Je reviens à y = e^{z} et je commente la fiabilité."
]
},
"piege": "Ventes de glaces et coups de soleil sont corrélés à cause d'un facteur de confusion, l'ensoleillement : les glaces ne causent rien.",
"exemple": {
"enonce": "Points (1 ; 3), (2 ; 5), (3 ; 6), (4 ; 8), (5 ; 9). Droite des moindres carrés ?",
"solution": [
"x̄ = 3 ; ȳ = 31/5 = 6,2.",
"Σ(x_{i} − 3)(y_{i} − 6,2) = 15 ; Σ(x_{i} − 3)^{2} = 10 ; a = 1,5.",
"b = 6,2 − 1,5 × 3 = 1,7 : **y = 1,5x + 1,7** (r ≈ 0,993)."
]
}
},
"med-organisation": {
"def": [
[
"Licence portail santé (LPS)",
"Voie unique d'accès aux études de santé à partir de la rentrée 2027 (décret n° 2026-988 du 23 octobre 2026)."
],
[
"Sous-vœu",
"Discipline étudiée à côté de la santé (biologie, chimie, droit, STAPS…)."
]
],
"regles": [
"PACES jusqu'en 2020 ; PASS et L.AS de 2020 à 2027 ; LPS ensuite.",
"Quatre filières : médecine, pharmacie, odontologie, maïeutique.",
"60 crédits : bloc santé 24–30, bloc disciplinaire 24–30, bloc transversal 6–12.",
"Classement : 60 crédits et blocs santé et disciplinaire validés **sans compensation**.",
"Classement par tranches dans chaque mention, puis sur les seules notes du bloc santé.",
"**Deux candidatures** au plus : la seconde après la L2 ; un redoublement ne donne pas de candidature (sauf dérogation)."
],
"methode": {
"titre": "Pour choisir son sous-vœu",
"etapes": [
"Je lis les attendus publiés sur Parcoursup par chaque faculté.",
"Je choisis une discipline où je peux réussir et où j'accepterais de continuer en L2.",
"Je me fie aux textes officiels, pas aux forums (« majeure », « mineure », oraux = PASS/L.AS)."
]
},
"piege": "Il n'y a pas de « petite » discipline qui garantit un bon rang : on est d'abord classée à l'intérieur de sa mention.",
"exemple": {
"enonce": "Une étudiante a 15 de moyenne au bloc santé mais 8/20 au bloc disciplinaire. Est-elle classée ?",
"solution": [
"Les deux blocs doivent être validés sans compensation.",
"**Non** : même excellente en santé, elle n'entre pas dans le classement."
]
}
},
"med-methode": {
"def": [
[
"Récupération active",
"Fermer le cours et essayer de retrouver l'information (question, fiche à trous, schéma de mémoire)."
],
[
"Effet d'espacement",
"Réviser plusieurs fois à intervalles croissants plutôt que tout la veille."
]
],
"regles": [
"Courbe de l'oubli (Ebbinghaus, 1885) : sans révision, une grande part disparaît en quelques jours.",
"Roediger et Karpicke (2006) : se tester fait mieux retenir à une semaine que relire.",
"Dunlosky (2013) : se tester et répartir ses révisions sont très utiles ; relire, surligner, peu efficaces seuls.",
"Répétitions : J+1, J+3, J+7, J+15, puis chaque mois.",
"Le sommeil consolide la mémoire."
],
"methode": {
"titre": "Pour répondre à un QCM",
"etapes": [
"Je lis **toutes** les propositions.",
"Je juge chacune comme un vrai-faux indépendant.",
"Je repère les mots absolus (« toujours », « jamais ») et les inversions de sens.",
"Je gère le temps et je calcule d'abord les ordres de grandeur."
]
},
"piege": "La relecture donne une impression de facilité (« je reconnais ») qui n'est pas la capacité de retrouver seule (« je sais »).",
"exemple": {
"enonce": "Vrai ou faux : « La relecture est la méthode la plus efficace pour retenir à long terme. »",
"solution": [
"**Faux** : un seul mot, « la plus », suffit à la rendre fausse.",
"Les études citées placent se tester et espacer devant la relecture."
]
}
},
"med-cellule-biochimie": {
"def": [
[
"Membrane plasmique",
"Bicouche de phospholipides : têtes **hydrophiles** vers l'eau, queues **hydrophobes** au centre, avec des protéines insérées."
],
[
"ATP",
"Adénosine triphosphate, monnaie d'énergie : son hydrolyse en ADP + phosphate libère de l'énergie."
]
],
"regles": [
"Noyau : ADN. Ribosomes : traduction (dans le cytoplasme). Golgi et réticulum : modifient, trient, expédient les protéines. Mitochondries : respiration, essentiel de l'ATP.",
"Protéines = acides aminés (20 sortes) ; acides nucléiques = nucléotides ; glucose C_{6}H_{12}O_{6}.",
"Réserves : glycogène (animal), amidon (plante), triglycérides.",
"L'ATP **transfère** l'énergie, ce n'est pas une réserve : il est recyclé sans cesse.",
"1 µm = 10^{−6} m ; 1 nm = 10^{−9} m ; cellule ≈ 10 µm, mitochondrie ≈ 1 µm."
],
"methode": {
"titre": "Pour un calcul d'échelle",
"etapes": [
"Je convertis tout en mètres.",
"Grossissement = taille mesurée / taille réelle.",
"Taille réelle = taille mesurée / grossissement."
]
},
"piege": "La traduction ne se fait pas dans le noyau mais sur les ribosomes du cytoplasme ; le noyau abrite la transcription.",
"exemple": {
"enonce": "Une mitochondrie mesure 4 mm sur une photo au grossissement 4 000. Taille réelle ?",
"solution": [
"4 mm = 4 × 10^{−3} m.",
"4 × 10^{−3} / 4 000 = 1 × 10^{−6} m = **1 µm**."
]
}
},
"med-physiologie": {
"def": [
[
"Homéostasie",
"Maintien de paramètres autour d'une consigne par rétroaction négative : capteur, centre, effecteur qui corrige dans le sens opposé à l'écart."
],
[
"Débit cardiaque",
"Volume éjecté par un ventricule en une minute : Q = FC × VES."
]
],
"regles": [
"Ventricule droit → poumons → oreillette gauche ; ventricule gauche → aorte → organes → oreillette droite.",
"Artères partent du cœur, veines y reviennent ; l'artère pulmonaire porte du sang **pauvre** en O_{2}.",
"« 12/8 » = 120/80 mmHg (systolique/diastolique), pression relative.",
"1 mmHg ≈ 133 Pa (ρgh = 13 600 × 9,81 × 0,001) ; 120/80 mmHg ≈ 16,0/10,7 kPa.",
"PAM ≈ PAD + (PAS − PAD)/3 : pour 120/80, ≈ 93 mmHg.",
"1 L = 1 000 mL ; 1,0 g/L de glucose ≈ 5,6 mmol/L."
],
"methode": {
"titre": "Pour un QCM de physiologie",
"etapes": [
"J'identifie la formule.",
"Je vérifie et convertis les unités (mL → L).",
"Je calcule, puis je contrôle l'ordre de grandeur."
]
},
"piege": "Une réponse qui amplifie l'écart n'est pas une rétroaction négative : c'est une rétroaction positive, plus rare.",
"exemple": {
"enonce": "Débit cardiaque au repos (70 /min, 70 mL) et à l'effort (150 /min, 100 mL) ?",
"solution": [
"Repos : 70 × 70 = 4 900 mL/min ≈ **4,9 L/min** (environ le volume total du sang).",
"Effort : 150 × 0,100 = **15 L/min**, trois fois le débit de repos."
]
}
},
"med-biostatistiques": {
"def": [
[
"Prévalence",
"P(M), proportion de malades dans la population testée."
],
[
"Sensibilité / spécificité",
"P_{M}(T) et P_{M̄}(T̄) : elles décrivent le test."
],
[
"VPP / VPN",
"P_{T}(M) et P_{T̄}(M̄) : elles répondent au patient et dépendent de la prévalence."
]
],
"regles": [
"Sensibilité = VP/(VP + FN) ; spécificité = VN/(VN + FP).",
"VPP = VP/(VP + FP) ; VPN = VN/(VN + FN).",
"Prévalence en hausse : VPP en hausse, VPN en baisse, à test identique.",
"On confirme un dépistage positif par un second examen."
],
"methode": {
"titre": "Pour un QCM de dépistage",
"etapes": [
"Je choisis un effectif (1 000 ou 10 000) qui donne des entiers.",
"Je remplis le tableau 2 × 2 : malades/sains en colonnes, positifs/négatifs en lignes.",
"Sensibilité, spécificité : colonnes ; VPP, VPN : lignes."
]
},
"piege": "Confondre sensibilité et VPP, c'est confondre P_{M}(T) et P_{T}(M) : 90 % de sensibilité peut donner 15 % de VPP.",
"exemple": {
"enonce": "Prévalence 1 %, sensibilité 90 %, spécificité 95 %, sur 10 000. VPP et VPN ?",
"solution": [
"100 malades : 90 VP, 10 FN ; 9 900 sains : 495 FP, 9 405 VN.",
"VPP = 90/585 ≈ **0,154**, soit environ 15 %.",
"VPN = 9 405/9 415 ≈ **0,999**."
]
}
},
"med-physique-du-corps": {
"def": [
[
"Vergence",
"C = 1/f′, f′ en mètres, en dioptries (δ) ; C > 0 convergente, C < 0 divergente."
],
[
"Échographie",
"Ultrasons (quelques MHz) réfléchis aux interfaces entre tissus ; v ≈ 1 540 m/s dans les tissus mous."
]
],
"regles": [
"Myopie : œil trop convergent → lentille **divergente** ; hypermétropie → lentille **convergente**.",
"Lentilles minces accolées : les vergences s'ajoutent.",
"Dans le sang (ρ ≈ 1 060 kg/m^{3}) : ΔP = ρgΔh ; cœur → pieds (1,2 m) : ≈ 12 500 Pa ≈ 94 mmHg.",
"Profondeur : d = v × Δt / 2 (aller-retour) ; λ = v/f.",
"Atténuation A = 10 log(I_{0}/I) : 10 dB → ÷10, 20 dB → ÷100, 3 dB → ÷2 environ ; plus forte si la fréquence monte.",
"Rayons X ionisants ; ultrasons et IRM non ; dose en sievert."
],
"methode": {
"titre": "Pour un QCM de biophysique",
"etapes": [
"Vergence : je convertis f′ en mètres.",
"Échographie : je n'oublie pas le facteur 2.",
"Décibels : ils s'additionnent quand les intensités se multiplient."
]
},
"piege": "Écho à 130 µs : 20,0 cm est faux, il faut diviser l'aller-retour par 2.",
"exemple": {
"enonce": "Écho reçu 130 µs après l'émission. Profondeur ? Et la correction d'un myope de punctum remotum 50 cm (lentille de contact) ?",
"solution": [
"d = 1 540 × 130 × 10^{−6} / 2 ≈ 0,100 m = **10,0 cm**.",
"f′ = −0,50 m, donc C = 1/(−0,50) = **−2 δ**."
]
}
}
};
FICHES.config={"app": "lettres", "nomApp": "Lettres à une lycéenne", "accent": "#1F3A5F", "accentClair": "#E8EEF6", "police": {"normal": "lib/polices/LibertinusSerif-Regular.otf", "bold": "lib/polices/LibertinusSerif-Bold.otf", "italics": "lib/polices/LibertinusSerif-Italic.otf", "bolditalics": "lib/polices/LibertinusSerif-BoldItalic.otf"}, "policeWord": "Georgia", "pdfmake": "lib/pdfmake.min.js", "secours": "lib/polices/DejaVuSans-secours.ttf", "labels": {"defaut": {"retiens": "L'essentiel", "def": "Définitions", "regles": "Propriétés et formules", "methode": "Méthode", "piege": "Piège classique", "exemple": "Exemple résolu", "medecine": "En médecine"}, "svt": {"regles": "Notions clés"}, "med": {"regles": "À retenir"}}};

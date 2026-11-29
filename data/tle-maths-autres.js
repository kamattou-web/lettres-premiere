/* Lettres à une lycéenne — Mathématiques, Terminale générale (spécialité) : algèbre, géométrie dans l'espace, probabilités.
   Référence en vigueur pour une entrée en Terminale en septembre 2027 : programme de l'enseignement de spécialité de
   mathématiques de la classe terminale de la voie générale, arrêté du 26 février 2026, BO n° 14 du 2 avril 2026
   (applicable à la rentrée 2027-2028 ; il remplace le programme de l'arrêté du 19 juillet 2019, BO spécial n° 8 du 25 juillet 2019).
   Parties traitées : Combinatoire et dénombrement ; Manipulation des vecteurs, droites et plans de l'espace ; Orthogonalité et
   distances dans l'espace ; Représentations paramétriques et équations cartésiennes ; Succession d'épreuves indépendantes,
   schéma de Bernoulli ; Sommes de variables aléatoires ; Concentration, loi des grands nombres.
   Algorithmique : pas de notion nouvelle en Terminale (le programme reprend seconde et première) ; les exemples d'algorithmes
   du programme sont intégrés dans les lettres concernées.
   Non repris ici (autres lettres) : récurrence (option expertes), produit scalaire du plan, probabilités conditionnelles,
   variables aléatoires de première, analyse de Terminale. */
window.CIRE=window.CIRE||{};
window.CIRE.tmb=[
/* ===================== 1. LISTES, ARRANGEMENTS, PERMUTATIONS ===================== */
{id:"tmb-listes",niveau:"Terminale",dom:"Combinatoire et dénombrement",icone:"🔢",titre:"Compter les listes : k-uplets et permutations",
 cles:["dénombrement","dénombrer","combinatoire","principe multiplicatif","principe additif","produit cartésien","couple","triplet","k-uplet","k-liste","n puissance k","factorielle","n!","permutation","permutations","arrangement","éléments distincts","nombre de parties","2 puissance n","mots","arbre","code","avec répétition","sans répétition","ordre compte","au moins un"],
 accroche:"Un cadenas à 4 chiffres, une playlist de 6 titres, un podium de 8 coureurs : combien de possibilités ? On ne les écrit pas toutes, on les compte avec deux principes simples.",
 etages:[
 {t:"L'essentiel",c:"Cours",h:`<p>Chère lectrice, pourquoi un cadenas à 4 chiffres résiste-t-il à un voleur pressé ? Parce qu'il y a 10 choix pour le premier chiffre, 10 pour le deuxième, et ainsi de suite : 10×10×10×10 = 10 000 codes. Compter, c'est d'abord organiser les choix.</p>
<p>Un <b>couple</b> (<i>a</i> ; <i>b</i>) est une liste ordonnée de deux éléments ; un <b>k-uplet</b> (ou k-liste) en a <i>k</i>. L'ensemble des couples (<i>a</i> ; <i>b</i>) avec <i>a</i> ∈ <i>A</i> et <i>b</i> ∈ <i>B</i> est le <b>produit cartésien</b> <i>A</i>×<i>B</i>.</p>
<ul><li><b>Principe additif</b> : si des ensembles sont deux à deux disjoints, le nombre d'éléments de leur réunion est la somme de leurs nombres d'éléments (« ou » exclusif : on additionne).</li>
<li><b>Principe multiplicatif</b> : card(<i>A</i>×<i>B</i>) = card(<i>A</i>)×card(<i>B</i>) (« puis » : on multiplie).</li>
<li>Le nombre de k-uplets d'un ensemble à <i>n</i> éléments (répétitions permises) est <b><i>n</i><sup><i>k</i></sup></b>.</li></ul>
<div class="ex">Un menu avec 3 entrées et 4 plats donne 3×4 = 12 couples (entrée ; plat). Dans une classe de 12 filles et 15 garçons, choisir <i>un</i> délégué : 12 + 15 = 27 possibilités.</div>
<p>Cas célèbre : les mots de longueur <i>n</i> écrits avec 0 et 1. Il y en a 2<sup><i>n</i></sup>. Or chaque mot décrit une <b>partie</b> d'un ensemble à <i>n</i> éléments (1 = « je prends », 0 = « je laisse »). Un ensemble à <i>n</i> éléments a donc <b>2<sup><i>n</i></sup> parties</b>, en comptant l'ensemble vide et l'ensemble entier.</p>`},
 {t:"Approfondir",c:"Cours",h:`<p>Et si l'on interdit les répétitions ? Pour un podium de 8 coureurs : 8 choix pour l'or, puis 7 pour l'argent, puis 6 pour le bronze, soit 8×7×6 = 336.</p>
<p>On note <b><i>n</i>!</b> (« factorielle <i>n</i> ») le produit 1×2×…×<i>n</i>, avec la convention <b>0! = 1</b>.</p>
<ul><li>Nombre de k-uplets d'<b>éléments distincts</b> d'un ensemble à <i>n</i> éléments (0 ≤ <i>k</i> ≤ <i>n</i>) : <i>n</i>(<i>n</i>−1)…(<i>n</i>−<i>k</i>+1) = <i>n</i>!/(<i>n</i>−<i>k</i>)!.</li>
<li>Une <b>permutation</b> est une façon d'ordonner tous les éléments : il y en a <b><i>n</i>!</b>.</li></ul>
<div class="ex">Une playlist de 6 titres peut être jouée dans 6! = 720 ordres différents. Avec 10 titres, 10! = 3 628 800 : la factorielle grandit très vite.</div>
<svg viewBox="0 0 300 170" width="100%" style="max-height:220px" role="img"><title>Arbre de trois choix successifs à deux issues : 2×2×2 = 8 chemins, donc 8 mots de longueur 3 sur l'alphabet 0, 1</title>
<g stroke="currentColor" fill="none" stroke-width="1.2">
<path d="M20 85 L90 45 M20 85 L90 125"/>
<path d="M90 45 L160 25 M90 45 L160 65 M90 125 L160 105 M90 125 L160 145"/>
<path d="M160 25 L230 15 M160 25 L230 35 M160 65 L230 55 M160 65 L230 75 M160 105 L230 95 M160 105 L230 115 M160 145 L230 135 M160 145 L230 155"/></g>
<g font-size="10" fill="currentColor" font-family="sans-serif">
<text x="50" y="58">0</text><text x="50" y="118">1</text>
<text x="235" y="18">000</text><text x="235" y="38">001</text><text x="235" y="58">010</text><text x="235" y="78">011</text>
<text x="235" y="98">100</text><text x="235" y="118">101</text><text x="235" y="138">110</text><text x="235" y="158">111</text></g></svg>
<p>Le même arbre sert trois fois : mots de {0 ; 1}<sup><i>n</i></sup>, parties d'un ensemble, issues de <i>n</i> épreuves de Bernoulli successives (voir la lettre sur la loi binomiale). Une même structure, plusieurs habits.</p>
<p><b>À quoi ça sert ?</b> Mesurer la sécurité d'un mot de passe, compter les génotypes possibles en génétique, estimer le temps qu'un ordinateur mettrait à tout essayer.</p>`},
 {t:"Niveau bac",c:"Méthodes",h:`<p>Devant un dénombrement, pose-toi deux questions, dans cet ordre :</p>
<ol><li><b>L'ordre compte-t-il ?</b> (un code, un podium : oui ; une main de cartes : non, voir la lettre sur les combinaisons).</li>
<li><b>Les répétitions sont-elles permises ?</b> Oui : <i>n</i><sup><i>k</i></sup>. Non : <i>n</i>!/(<i>n</i>−<i>k</i>)!. Tous les éléments rangés : <i>n</i>!.</li></ol>
<p><b>« Au moins un » : passe par le contraire.</b> Codes à 4 chiffres contenant au moins un 0 : tous les codes moins ceux sans 0, soit 10<sup>4</sup> − 9<sup>4</sup> = 10 000 − 6 561 = 3 439. Compter directement « un 0, deux 0… » est long et source de doublons.</p>
<div class="ex"><b>Bloc.</b> 4 amis s'assoient sur 4 chaises alignées ; A et B veulent être côte à côte. On colle A et B en un bloc : 3 « objets » à ranger, 3! = 6 façons, puis 2 ordres dans le bloc (AB ou BA). Total : 6×2 = 12.</div>
<p><b>Rédaction attendue</b> : nomme l'objet compté (« un code est un 4-uplet de l'ensemble des 10 chiffres »), cite le principe utilisé, puis calcule. Les calculs sont souvent faisables sans calculatrice : simplifie 7!/5! = 7×6 = 42 au lieu de calculer 5 040/120.</p>
<p><b>Algorithme</b> : en Python, le module random propose shuffle, qui tire au hasard une permutation d'une liste ; chacune des <i>n</i>! permutations est alors également probable.</p>
<p>À très bientôt pour la lettre suivante, où l'ordre cessera de compter.</p>`}],
 retiens:"« Puis » se multiplie, « ou » (disjoint) s'additionne. k-uplets avec répétition : nᵏ ; sans répétition : n!/(n−k)! ; permutations : n! ; parties d'un ensemble à n éléments : 2ⁿ.",
 ex:[
 [1,"Combien de codes à 3 chiffres (de 0 à 9, répétitions permises) ?","1000",["30","720","999"],"Chaque code est un 3-uplet de 10 chiffres : 10<sup>3</sup> = 1 000.",{pieges:{"30":"Tu as multiplié 10 par 3 : il faut multiplier 10 par lui-même 3 fois.","720":"720 = 10×9×8 compte les codes sans répétition ; ici les répétitions sont permises."}}],
 [1,"Un menu propose 3 entrées et 4 plats. Combien de couples (entrée ; plat) ?","12",["7","64","81"],"Principe multiplicatif : 3×4 = 12.",{pieges:{"7":"On choisit une entrée PUIS un plat : on multiplie, on n'additionne pas."}}],
 [1,"Si card(A) = 5 et card(B) = 2, card(A×B) vaut :","10",["7","25","32"],"card(A×B) = card(A)×card(B) = 10.",{}],
 [1,"Combien de parties possède un ensemble à 4 éléments ?","16",["8","24","4"],"Chaque partie correspond à un mot de 4 lettres sur {0 ; 1} : 2<sup>4</sup> = 16.",{pieges:{"8":"Tu as calculé 2×4 au lieu de 2<sup>4</sup>.","24":"24 = 4! compte les façons de ranger les 4 éléments, pas les parties."}}],
 [1,"12 filles et 15 garçons : combien de façons d'élire UN délégué ?","27",["180","12","15"],"Les deux groupes sont disjoints : principe additif, 12 + 15 = 27.",{pieges:{"180":"Tu as multiplié : on choisit une fille OU un garçon, donc on additionne."}}],
 [1,"Combien de mots de longueur 5 sur l'alphabet {0 ; 1} ?","32",["10","25","120"],"2 choix par position : 2<sup>5</sup> = 32.",{}],
 [2,"Combien vaut 5! ?","120",["25","15","60"],"5! = 1×2×3×4×5 = 120.",{pieges:{"15":"Tu as additionné 1+2+3+4+5 : la factorielle est un produit."}}],
 [2,"Podium (or, argent, bronze) parmi 8 coureurs : combien de possibilités ?","336",["512","56","24"],"Sans répétition, ordre important : 8×7×6 = 336.",{pieges:{"512":"8<sup>3</sup> autorise un même coureur sur deux marches.","56":"56 compte les groupes de 3 sans ordre ; sur un podium l'ordre compte."}}],
 [2,"Que vaut 0! ?","1",["0","n'existe pas","−1"],"Par convention 0! = 1, ce qui rend n!/(n−k)! valable pour k = n.",{pieges:{"0":"0! n'est pas un produit contenant 0 : c'est le produit vide, égal à 1 par convention."}}],
 [2,"De combien de façons peut-on ordonner une playlist de 6 titres ?","720",["36","46656","21"],"Une permutation de 6 éléments : 6! = 720.",{pieges:{"46656":"6<sup>6</sup> autorise de répéter un titre ; une permutation utilise chaque titre une fois."}}],
 [2,"Calcule 7!/5! sans calculatrice.","42",["2","7/5","24"],"7!/5! = 7×6 = 42 : les facteurs de 1 à 5 se simplifient.",{pieges:{"2":"On ne simplifie pas 7!/5! en (7/5)! ou 7−5 : écris les produits."}}],
 [2,"Nombre de 3-uplets d'éléments distincts d'un ensemble à 10 éléments :","720",["1000","120","30"],"10×9×8 = 720.",{pieges:{"120":"120 compte les parties à 3 éléments (sans ordre) ; un 3-uplet est ordonné."}}],
 [3,"Codes à 4 chiffres contenant au moins un 0 :","3439",["1000","4000","6561"],"Contraire : 10<sup>4</sup> − 9<sup>4</sup> = 10 000 − 6 561 = 3 439.",{pieges:{"6561":"6 561 = 9<sup>4</sup> compte les codes SANS 0 : il reste à le retrancher de 10 000."}}],
 [3,"Une plaque : 2 lettres (26 possibles) puis 3 chiffres. Combien de plaques ?","676000",["6760","36000","15600"],"26<sup>2</sup>×10<sup>3</sup> = 676×1 000 = 676 000.",{}],
 [3,"4 amis sur 4 chaises alignées, A et B côte à côte : combien de placements ?","12",["24","6","3"],"Bloc AB : 3! = 6 rangements, ×2 ordres dans le bloc = 12.",{pieges:{"6":"Tu as oublié que A et B peuvent s'échanger dans le bloc (×2).","24":"24 = 4! ne tient pas compte de la contrainte."}}],
 [3,"Combien de mots de 3 lettres distinctes avec l'alphabet de 26 lettres ?","15600",["17576","2600","78"],"26×25×24 = 15 600.",{pieges:{"17576":"26<sup>3</sup> autorise les répétitions, interdites ici."}}],
 [3,"Pour compter les k-uplets AVEC répétition d'un ensemble à n éléments, on utilise :","nᵏ",["n!","n!/(n−k)!","kⁿ"],"k positions, n choix à chaque fois : nᵏ.",{pieges:{"kⁿ":"Les rôles sont inversés : n choix (la base) pour chacune des k positions (l'exposant)."}}]
 ],
 idees:[["avec des choix successifs on multiplie, avec des cas disjoints on additionne","multipl+addition|additionne"],["sans repetition on compte n fois n moins 1 et ainsi de suite","repetition+n-1|n moins 1|factorielle"],["une permutation range tous les elements, il y en a factorielle n","permutation+factorielle|n!"],["un ensemble a n elements a 2 puissance n parties","parties+2"]]
},
/* ===================== 2. COMBINAISONS ET TRIANGLE DE PASCAL ===================== */
{id:"tmb-combinaisons",niveau:"Terminale",dom:"Combinatoire et dénombrement",icone:"🔺",titre:"Combinaisons et triangle de Pascal",
 cles:["combinaison","combinaisons","k parmi n","coefficient binomial","coefficients binomiaux","partie à k éléments","triangle de pascal","relation de pascal","symétrie","n!/(k!(n-k)!)","somme des coefficients","2 puissance n","main de cartes","tirage simultané","sans ordre","chemins","mots","comité","délégués","poignées de main","dénombrement"],
 accroche:"Quand tu choisis 2 amis pour un exposé, l'ordre dans lequel tu les appelles ne change rien. Compter des groupes plutôt que des listes : c'est l'idée des combinaisons.",
 etages:[
 {t:"L'essentiel",c:"Cours",h:`<p>Chère lectrice, pourquoi y a-t-il moins de groupes que de listes ? Choisis 2 personnes parmi Ana, Bilal, Chloé : les listes ordonnées sont 3×2 = 6, mais (Ana ; Bilal) et (Bilal ; Ana) forment le même groupe. Chaque groupe a été compté 2 fois : il y a 6/2 = 3 groupes.</p>
<p>Une <b>combinaison</b> de <i>k</i> éléments d'un ensemble <i>E</i> à <i>n</i> éléments est une <b>partie</b> de <i>E</i> à <i>k</i> éléments : pas d'ordre, pas de répétition. Leur nombre se note (<sup><i>n</i></sup><sub><i>k</i></sub>) et se lit « <i>k</i> parmi <i>n</i> ».</p>
<p>Le raisonnement ci-dessus se généralise : chaque partie à <i>k</i> éléments peut être rangée de <i>k</i>! façons. Donc, pour 0 ≤ <i>k</i> ≤ <i>n</i> :</p>
<p style="text-align:center">(<sup><i>n</i></sup><sub><i>k</i></sub>) = <i>n</i>(<i>n</i>−1)…(<i>n</i>−<i>k</i>+1)/<i>k</i>! = <i>n</i>!/(<i>k</i>!(<i>n</i>−<i>k</i>)!)</p>
<div class="ex">Choisir 2 élèves parmi 20 pour un exposé : 20×19/2 = 190 groupes. Choisir 3 garnitures parmi 6 pour une pizza : 6×5×4/(3×2×1) = 20.</div>
<p>Cas à connaître : 0 parmi <i>n</i> = 1 (la partie vide), 1 parmi <i>n</i> = <i>n</i>, 2 parmi <i>n</i> = <i>n</i>(<i>n</i>−1)/2.</p>`},
 {t:"Approfondir",c:"Cours",h:`<p><b>Symétrie</b> : (<sup><i>n</i></sup><sub><i>k</i></sub>) = (<sup><i>n</i></sup><sub><i>n</i>−<i>k</i></sub>). Choisir les <i>k</i> élus revient à choisir les <i>n</i>−<i>k</i> exclus.</p>
<p><b>Relation de Pascal</b> : pour 0 ≤ <i>k</i> ≤ <i>n</i>−1, (<sup><i>n</i></sup><sub><i>k</i></sub>) + (<sup><i>n</i></sup><sub><i>k</i>+1</sub>) = (<sup><i>n</i>+1</sup><sub><i>k</i>+1</sub>). Preuve par dénombrement : dans un ensemble à <i>n</i>+1 éléments, fixe un élément <i>a</i>. Une partie à <i>k</i>+1 éléments contient <i>a</i> (il reste <i>k</i> éléments à prendre parmi <i>n</i>) ou ne le contient pas (<i>k</i>+1 éléments parmi <i>n</i>). Le principe additif conclut. On peut aussi la démontrer par le calcul avec les factorielles.</p>
<svg viewBox="0 0 300 150" width="100%" style="max-height:200px" role="img"><title>Triangle de Pascal, lignes n = 0 à 5 ; chaque nombre est la somme des deux nombres situés au-dessus</title>
<g font-family="sans-serif" font-size="13" fill="currentColor" text-anchor="middle">
<text x="150" y="18">1</text>
<text x="135" y="40">1</text><text x="165" y="40">1</text>
<text x="120" y="62">1</text><text x="150" y="62">2</text><text x="180" y="62">1</text>
<text x="105" y="84">1</text><text x="135" y="84">3</text><text x="165" y="84">3</text><text x="195" y="84">1</text>
<text x="90" y="106">1</text><text x="120" y="106">4</text><text x="150" y="106">6</text><text x="180" y="106">4</text><text x="210" y="106">1</text>
<text x="75" y="128">1</text><text x="105" y="128">5</text><text x="135" y="128">10</text><text x="165" y="128">10</text><text x="195" y="128">5</text><text x="225" y="128">1</text></g>
<g font-family="sans-serif" font-size="10" fill="currentColor"><text x="10" y="128">n = 5</text><text x="10" y="18">n = 0</text></g>
<path d="M139 88 L148 98 M161 88 L152 98" stroke="currentColor" fill="none"/></svg>
<p>Rangés en triangle, ces nombres forment le <b>triangle de Pascal</b> : la ligne <i>n</i> contient les « <i>k</i> parmi <i>n</i> ». Blaise Pascal l'étudie dans son <i>Traité du triangle arithmétique</i> (rédigé en 1654, publié en 1665), mais il était connu bien avant lui des mathématiciens indiens et chinois.</p>
<p><b>Somme d'une ligne</b> : (<sup><i>n</i></sup><sub>0</sub>) + (<sup><i>n</i></sup><sub>1</sub>) + … + (<sup><i>n</i></sup><sub><i>n</i></sub>) = 2<sup><i>n</i></sup>. Preuve : les deux membres comptent toutes les parties d'un ensemble à <i>n</i> éléments, triées ou non selon leur taille.</p>
<p><b>Mots et chemins</b> : le nombre de mots de longueur <i>n</i> sur {0 ; 1} contenant exactement <i>k</i> fois la lettre 1 est « <i>k</i> parmi <i>n</i> » (on choisit les positions des 1).</p>`},
 {t:"Niveau bac",c:"Méthodes",h:`<p><b>Reconnaître une combinaison</b> : tirage <i>simultané</i>, groupe, main de cartes, comité. L'ordre ne compte pas, pas de répétition.</p>
<div class="ex">Jeu de 32 cartes, main de 5 cartes : (<sup>32</sup><sub>5</sub>) = 32×31×30×29×28/120 = 201 376 mains.<br>Exactement 2 as (il y a 4 as) : on choisit 2 as parmi 4 <b>puis</b> 3 autres cartes parmi 28 : 6×3 276 = 19 656.<br>Au moins un as : 201 376 − (<sup>28</sup><sub>5</sub>) = 201 376 − 98 280 = 103 096.</div>
<p><b>Chemins dans une grille</b> : pour aller d'un coin à l'autre en 3 pas vers la droite et 2 vers le haut, un trajet est un mot de 5 lettres avec 2 « H » : (<sup>5</sup><sub>2</sub>) = 10 trajets.</p>
<p><b>Piège</b> : ne mélange pas listes et groupes. « Un président et un trésorier » parmi 10 : 10×9 = 90 (rôles différents, l'ordre compte). « Deux représentants » parmi 10 : 45.</p>
<p><b>Algorithme</b> (programme) : produire la ligne <i>n</i> du triangle avec la relation de Pascal.</p>
<div class="ex">def ligne(n):<br>&nbsp;&nbsp;&nbsp;&nbsp;L = [1]<br>&nbsp;&nbsp;&nbsp;&nbsp;for i in range(n):<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;L = [1] + [L[k] + L[k+1] for k in range(len(L)-1)] + [1]<br>&nbsp;&nbsp;&nbsp;&nbsp;return L<br>ligne(4) renvoie [1, 4, 6, 4, 1].</div>
<p><b>À quoi ça sert ?</b> Probabilités d'un tirage au loto, nombre de combinaisons génétiques, codes correcteurs d'erreurs, et surtout la loi binomiale (voir la lettre suivante sur ce sujet).</p>
<p>À très bientôt pour la lettre suivante.</p>`}],
 retiens:"« k parmi n » compte les parties à k éléments : n!/(k!(n−k)!). Symétrie, relation de Pascal (k parmi n) + (k+1 parmi n) = (k+1 parmi n+1), somme d'une ligne = 2ⁿ.",
 ex:[
 [1,"Combien vaut « 2 parmi 5 » ?","10",["20","25","7"],"5×4/2 = 10.",{pieges:{"20":"20 = 5×4 compte les couples ordonnés ; chaque groupe y est compté 2 fois."}}],
 [1,"Combien vaut « 3 parmi 6 » ?","20",["120","18","216"],"6×5×4/(3×2×1) = 20.",{pieges:{"120":"120 = 6×5×4 compte les 3-uplets ordonnés : divise par 3! = 6."}}],
 [1,"Combien vaut « 1 parmi 10 » ?","10",["1","0","9"],"Choisir 1 élément parmi 10 : 10 façons.",{}],
 [1,"Combien vaut « 0 parmi 10 » ?","1",["0","10","n'existe pas"],"Une seule partie à 0 élément : l'ensemble vide.",{pieges:{"0":"La partie vide existe et compte pour 1."}}],
 [1,"Groupes de 2 élèves parmi 20 pour un exposé :","190",["380","400","40"],"20×19/2 = 190.",{pieges:{"380":"Pour un groupe, (A ; B) et (B ; A) sont identiques : divise par 2."}}],
 [1,"Une combinaison de k éléments d'un ensemble E est :","une partie de E à k éléments",["un k-uplet d'éléments de E","une permutation de E","un k-uplet d'éléments distincts"],"Une combinaison n'a ni ordre ni répétition : c'est une partie.",{pieges:{"un k-uplet d'éléments distincts":"Un k-uplet est ordonné ; une combinaison ne l'est pas."}}],
 [2,"Combien vaut « 5 parmi 7 » ?","21",["2520","35","42"],"Par symétrie, = « 2 parmi 7 » = 7×6/2 = 21.",{pieges:{"35":"35 = « 3 parmi 7 » : la symétrie associe 5 à 7−5 = 2, pas à 3."}}],
 [2,"Somme des nombres de la ligne n = 6 du triangle de Pascal :","64",["36","21","12"],"La somme vaut 2<sup>6</sup> = 64.",{pieges:{"36":"36 = 6² : la somme d'une ligne est 2<sup>n</sup>, pas n²."}}],
 [2,"« 2 parmi n » est égal à :","n(n−1)/2",["n²/2","n(n−1)","2n"],"n(n−1)/2! = n(n−1)/2.",{pieges:{"n(n−1)":"Il manque la division par 2! qui supprime l'ordre."}}],
 [2,"« 1 parmi 4 » + « 2 parmi 4 » est égal à :","« 2 parmi 5 »",["« 3 parmi 8 »","« 1 parmi 5 »","« 3 parmi 4 »"],"Relation de Pascal : 4 + 6 = 10 = « 2 parmi 5 ».",{pieges:{"« 3 parmi 8 »":"On n'additionne pas les n et les k : la relation de Pascal donne la ligne n+1."}}],
 [2,"Ligne n = 5 du triangle de Pascal :","1 5 10 10 5 1",["1 4 6 4 1","1 5 10 5 1","1 5 5 5 5 1"],"Chaque terme est la somme des deux au-dessus dans la ligne 1 4 6 4 1.",{}],
 [2,"Mots de 6 lettres sur {a ; b} contenant exactement 2 lettres a :","15",["30","12","64"],"On choisit les 2 positions des a parmi 6 : 6×5/2 = 15.",{}],
 [3,"Nombre de mains de 5 cartes dans un jeu de 32 :","201376",["24165120","160","33554432"],"32×31×30×29×28/5! = 201 376.",{pieges:{"24165120":"C'est le nombre de 5-uplets ordonnés : divise par 5! = 120."}}],
 [3,"Mains de 5 cartes (jeu de 32, 4 as) contenant exactement 2 as :","19656",["3282","6","22932"],"« 2 parmi 4 » × « 3 parmi 28 » = 6×3 276 = 19 656.",{pieges:{"3282":"Tu as additionné 6 + 3 276 : on choisit les as PUIS les autres cartes, on multiplie."}}],
 [3,"Trajets de 3 pas à droite et 2 pas en haut dans une grille :","10",["6","32","120"],"Un trajet = un mot de 5 lettres avec 2 « H » : « 2 parmi 5 » = 10.",{pieges:{"32":"2<sup>5</sup> compte tous les mots de 5 lettres, sans imposer exactement 2 pas en haut."}}],
 [3,"Comité de 3 parmi 8 garçons et 6 filles, avec exactement 1 fille :","168",["34","364","48"],"6 × « 2 parmi 8 » = 6×28 = 168.",{pieges:{"34":"6 + 28 : il faut multiplier (une fille PUIS deux garçons)."}}],
 [3,"10 personnes se serrent toutes la main deux à deux. Nombre de poignées de main :","45",["90","100","20"],"Une poignée = une paire : « 2 parmi 10 » = 45.",{pieges:{"90":"90 compte chaque poignée deux fois (A→B et B→A)."}}]
 ],
 idees:[["une combinaison est une partie, sans ordre ni repetition","partie|groupe+ordre"],["on divise le nombre de listes par factorielle k","divise+factorielle|k!"],["relation de pascal chaque nombre est la somme des deux au dessus","pascal+somme"],["la somme d'une ligne du triangle vaut 2 puissance n","somme+2"]]
},
/* ===================== 3. VECTEURS, DROITES ET PLANS DE L'ESPACE ===================== */
{id:"tmb-espace-vecteurs",niveau:"Terminale",dom:"Géométrie dans l'espace",icone:"🧊",titre:"Vecteurs, droites et plans de l'espace",
 cles:["espace","vecteur de l'espace","combinaison linéaire","colinéaires","coplanaires","vecteur directeur","droite de l'espace","plan de l'espace","direction d'un plan","base de l'espace","repère de l'espace","coordonnées","décomposition","cube","pavé","tétraèdre","position relative","sécantes","parallèles","non coplanaires","alignés","milieu","translation","x y z"],
 accroche:"Un drone ne se repère pas avec deux nombres comme un point sur une carte : il lui en faut trois. Bienvenue dans l'espace, où les vecteurs gardent leurs règles mais gagnent une dimension.",
 etages:[
 {t:"L'essentiel",c:"Cours",h:`<p>Chère lectrice, pourquoi un livreur par drone a-t-il besoin d'une altitude en plus d'une adresse ? Parce que l'espace a trois directions indépendantes. Les vecteurs, eux, ne changent pas de nature : un vecteur AB⃗ reste un déplacement (une translation), avec une direction, un sens et une longueur.</p>
<p>Les règles du plan restent vraies : relation de Chasles AB⃗ + BC⃗ = AC⃗, multiplication par un réel. Une <b>combinaison linéaire</b> de u⃗ et v⃗ est un vecteur <i>a</i>u⃗ + <i>b</i>v⃗.</p>
<ul><li>Deux vecteurs sont <b>colinéaires</b> si l'un est un multiple de l'autre.</li>
<li>Une <b>droite</b> est déterminée par un point A et un <b>vecteur directeur</b> u⃗ non nul : M ∈ <i>d</i> ⇔ AM⃗ = <i>t</i>u⃗ pour un réel <i>t</i>.</li>
<li>Un <b>plan</b> est déterminé par un point A et deux vecteurs <b>non colinéaires</b> u⃗, v⃗ (sa direction) : M appartient au plan ⇔ AM⃗ = <i>a</i>u⃗ + <i>b</i>v⃗.</li>
<li>Trois vecteurs sont <b>coplanaires</b> si l'un est combinaison linéaire des deux autres.</li></ul>
<div class="ex">Dans le cube ABCDEFGH (ABCD en bas, E au-dessus de A, F de B, G de C, H de D) : AG⃗ = AB⃗ + BC⃗ + CG⃗ = AB⃗ + AD⃗ + AE⃗.</div>`},
 {t:"Approfondir",c:"Cours",h:`<p>Trois vecteurs <b>non coplanaires</b> forment une <b>base</b> de l'espace : tout vecteur w⃗ s'écrit de façon <b>unique</b> w⃗ = <i>x</i>i⃗ + <i>y</i>j⃗ + <i>z</i>k⃗. Avec une origine O, on obtient un <b>repère</b> (O ; i⃗, j⃗, k⃗) ; (<i>x</i> ; <i>y</i> ; <i>z</i>) sont les coordonnées.</p>
<svg viewBox="0 0 260 170" width="100%" style="max-height:220px" role="img"><title>Cube ABCDEFGH en perspective ; les vecteurs AB, AD, AE forment une base ; AG est leur somme</title>
<g stroke="currentColor" fill="none" stroke-width="1.2">
<path d="M40 150 L160 150 L220 110 M160 150 L160 50 M220 110 L220 10 M40 50 L160 50 L220 10 L100 10 L40 50 M40 150 L40 50"/>
<path d="M40 150 L100 110 L220 110 M100 110 L100 10" stroke-dasharray="4 3"/>
<path d="M40 150 L220 10" stroke-dasharray="2 2"/>
<path d="M40 150 L150 150 M40 150 L92 115 M40 150 L40 60" stroke-width="2.6"/></g>
<g font-family="sans-serif" font-size="12" fill="currentColor">
<text x="28" y="164">A</text><text x="160" y="164">B</text><text x="226" y="114">C</text><text x="104" y="106">D</text>
<text x="26" y="50">E</text><text x="150" y="44">F</text><text x="226" y="14">G</text><text x="92" y="8">H</text></g></svg>
<p><b>Colinéarité en coordonnées</b> : u⃗(2 ; −1 ; 4) et v⃗(−4 ; 2 ; −8) sont colinéaires car v⃗ = −2u⃗. Il faut le <b>même</b> coefficient pour les trois coordonnées.</p>
<p><b>Positions relatives</b> :</p>
<ul><li>Deux droites sont soit <b>coplanaires</b> (sécantes ou parallèles), soit <b>non coplanaires</b> : ni parallèles ni sécantes, chose impossible dans le plan.</li>
<li>Une droite et un plan : droite incluse, strictement parallèle, ou sécante en un point.</li>
<li>Deux plans : parallèles (éventuellement confondus) ou sécants selon une <b>droite</b>.</li></ul>
<p><b>À quoi ça sert ?</b> La 3D des jeux vidéo, le GPS, la robotique : tout point y est repéré par trois coordonnées dans une base.</p>`},
 {t:"Niveau bac",c:"Méthodes",h:`<p><b>Trois points alignés</b> : montre que AB⃗ et AC⃗ sont colinéaires.</p>
<div class="ex">A(1 ; 0 ; 2), B(3 ; 1 ; 0), C(5 ; 2 ; −2). AB⃗(2 ; 1 ; −2), AC⃗(4 ; 2 ; −4) = 2AB⃗ : A, B, C sont alignés.</div>
<p><b>Quatre points coplanaires</b> : cherche <i>a</i>, <i>b</i> tels que AD⃗ = <i>a</i>AB⃗ + <i>b</i>AC⃗ (avec AB⃗, AC⃗ non colinéaires). On obtient un système de trois équations à deux inconnues : on résout avec deux équations, puis on <b>vérifie</b> la troisième. Si elle est fausse, les points ne sont pas coplanaires.</p>
<div class="ex">AB⃗(1 ; 0 ; 0), AC⃗(0 ; 1 ; 0), AD⃗(2 ; 3 ; 1). Les deux premières lignes donnent <i>a</i> = 2, <i>b</i> = 3, mais la troisième donne 1 = 0 : A, B, C, D ne sont pas coplanaires.</div>
<p><b>Parallélogramme ABCD</b> : AB⃗ = DC⃗, donc D = A + C − B coordonnée par coordonnée. <b>Milieu</b> de [AB] : moyenne des coordonnées.</p>
<p><b>Lecture de figure</b> : dans un cube, exprime un vecteur en suivant les arêtes (Chasles), puis remplace chaque arête par AB⃗, AD⃗ ou AE⃗. Ces trois vecteurs ne sont pas dans un même plan : ils forment une base.</p>
<p><b>Piège</b> : deux droites qui ne se coupent pas ne sont pas forcément parallèles dans l'espace. Justifie toujours la coplanarité.</p>
<p>À très bientôt pour la lettre suivante.</p>`}],
 retiens:"Droite : un point et un vecteur directeur non nul ; plan : un point et deux vecteurs non colinéaires. Trois vecteurs non coplanaires forment une base. Dans l'espace, deux droites peuvent être non coplanaires.",
 ex:[
 [1,"Dans le cube ABCDEFGH, AB⃗ + AD⃗ + AE⃗ est égal à :","AG⃗",["AC⃗","AH⃗","AF⃗"],"AB⃗ + BC⃗ + CG⃗ = AG⃗, avec BC⃗ = AD⃗ et CG⃗ = AE⃗.",{pieges:{"AC⃗":"AB⃗ + AD⃗ = AC⃗ ; il reste à monter de AE⃗."}}],
 [1,"Dans le cube ABCDEFGH, AB⃗ + AD⃗ est égal à :","AC⃗",["AG⃗","BD⃗","AE⃗"],"Règle du parallélogramme dans la face ABCD.",{}],
 [1,"Un vecteur directeur d'une droite doit être :","non nul",["unitaire","à coordonnées entières","horizontal"],"Le vecteur nul ne donne aucune direction.",{}],
 [1,"u⃗(2 ; −1 ; 4) et v⃗(−4 ; 2 ; −8) sont :","colinéaires",["orthogonaux","non colinéaires","égaux"],"v⃗ = −2u⃗.",{pieges:{"non colinéaires":"Un coefficient négatif est permis : v⃗ = −2u⃗."}}],
 [1,"u⃗(1 ; 2 ; 3) et v⃗(2 ; 4 ; 5) sont-ils colinéaires ?","non",["oui, v⃗ = 2u⃗","oui, v⃗ = u⃗ + 1","on ne peut pas savoir"],"2×1 = 2, 2×2 = 4 mais 2×3 = 6 ≠ 5.",{pieges:{"oui, v⃗ = 2u⃗":"Le même coefficient doit marcher pour les trois coordonnées ; la troisième échoue."}}],
 [1,"Un plan est déterminé par un point et :","deux vecteurs non colinéaires",["un vecteur non nul","deux vecteurs colinéaires","trois vecteurs coplanaires"],"Deux vecteurs non colinéaires donnent la direction du plan.",{pieges:{"un vecteur non nul":"Un point et un vecteur déterminent une droite, pas un plan."}}],
 [2,"Deux droites de l'espace ni parallèles ni sécantes sont :","non coplanaires",["perpendiculaires","confondues","impossibles"],"Dans l'espace, deux droites peuvent ne pas être dans un même plan.",{pieges:{"impossibles":"C'est impossible dans le plan, pas dans l'espace."}}],
 [2,"Deux plans sécants (non parallèles) se coupent selon :","une droite",["un point","deux droites","un plan"],"L'intersection de deux plans sécants est une droite.",{pieges:{"un point":"Un point est l'intersection possible d'une droite et d'un plan."}}],
 [2,"Trois vecteurs forment une base de l'espace s'ils sont :","non coplanaires",["deux à deux non colinéaires","de même norme","coplanaires"],"Il faut qu'aucun ne soit combinaison linéaire des deux autres.",{pieges:{"deux à deux non colinéaires":"Trois vecteurs d'un même plan peuvent être deux à deux non colinéaires sans former une base."}}],
 [2,"u⃗(1 ; 0 ; 1), v⃗(0 ; 1 ; 1). Coordonnées de 2u⃗ − v⃗ :","(2 ; −1 ; 1)",["(2 ; 1 ; 3)","(2 ; −1 ; 2)","(1 ; −1 ; 0)"],"(2 − 0 ; 0 − 1 ; 2 − 1) = (2 ; −1 ; 1).",{}],
 [2,"Une droite et un plan peuvent être :","sécants en un point",["sécants selon deux points","non coplanaires","sécants selon un segment"],"Incluse, strictement parallèle ou sécante en un seul point.",{}],
 [3,"A(1 ; 0 ; 2), B(3 ; 1 ; 0), C(5 ; 2 ; −2). Les points A, B, C sont :","alignés",["non alignés","non coplanaires","confondus"],"AC⃗(4 ; 2 ; −4) = 2AB⃗.",{}],
 [3,"A(1 ; 2 ; 0), B(3 ; 1 ; 4), C(2 ; 5 ; 1). D tel que ABCD soit un parallélogramme :","D(0 ; 6 ; −3)",["D(4 ; 4 ; 5)","D(2 ; −2 ; 6)","D(6 ; 8 ; 5)"],"AB⃗ = DC⃗ donne D = A + C − B = (0 ; 6 ; −3).",{pieges:{"D(4 ; 4 ; 5)":"C'est B + C − A : ce point fait de ABDC, pas ABCD, un parallélogramme."}}],
 [3,"Milieu de [AB] avec A(2 ; −1 ; 4) et B(0 ; 3 ; −2) :","(1 ; 1 ; 1)",["(2 ; 2 ; 2)","(−1 ; 2 ; −3)","(1 ; 2 ; 1)"],"Moyenne des coordonnées : (1 ; 1 ; 1).",{pieges:{"(2 ; 2 ; 2)":"Tu as additionné les coordonnées sans diviser par 2."}}],
 [3,"u⃗(1 ; k ; 2) et v⃗(3 ; 6 ; 6) sont colinéaires pour k =","2",["6","3","0,5"],"v⃗ = 3u⃗ impose 3k = 6, donc k = 2.",{}],
 [3,"AB⃗(1 ; 0 ; 0), AC⃗(0 ; 1 ; 0), AD⃗(2 ; 3 ; 1). Les points A, B, C, D sont :","non coplanaires",["coplanaires","alignés","on ne peut pas conclure"],"a = 2, b = 3 par les deux premières lignes, mais la troisième donne 1 = 0.",{pieges:{"coplanaires":"Tu n'as pas vérifié la troisième équation : elle est fausse."}}]
 ],
 idees:[["une droite est donnee par un point et un vecteur directeur non nul","droite+vecteur directeur|directeur"],["un plan est donne par un point et deux vecteurs non colineaires","plan+non colineaires|deux vecteurs"],["trois vecteurs non coplanaires forment une base","base+coplanaires"],["dans l'espace deux droites peuvent etre non coplanaires","non coplanaires|ni paralleles"]]
},
/* ===================== 4. PRODUIT SCALAIRE ET ORTHOGONALITÉ DANS L'ESPACE ===================== */
{id:"tmb-espace-orthogonalite",niveau:"Terminale",dom:"Géométrie dans l'espace",icone:"📐",titre:"Orthogonalité et distances dans l'espace",
 cles:["produit scalaire","espace","orthogonal","orthogonaux","orthogonalité","base orthonormée","repère orthonormé","norme","distance entre deux points","xx'+yy'+zz'","racine de x²+y²+z²","vecteur normal","droite orthogonale à un plan","plans perpendiculaires","projeté orthogonal","distance d'un point à un plan","angle","cosinus","polarisation","cube","bilinéarité"],
 accroche:"Pourquoi l'ombre d'une balle à midi tombe-t-elle juste sous elle ? Parce que le soleil la projette orthogonalement sur le sol. Le produit scalaire de l'espace mesure ces angles droits et ces plus courtes distances.",
 etages:[
 {t:"L'essentiel",c:"Cours",h:`<p>Chère lectrice, comment savoir si un mât est bien perpendiculaire au pont d'un bateau, sans rapporteur ? En calculant un nombre : le produit scalaire.</p>
<p>Le produit scalaire de deux vecteurs du plan est connu (voir la lettre sur le produit scalaire). Dans l'espace, deux vecteurs u⃗ = AB⃗ et v⃗ = AC⃗ sont toujours dans un même plan (celui de A, B, C) : on y applique la définition du plan. Les propriétés restent : <b>symétrie</b>, <b>bilinéarité</b>, u⃗·u⃗ = ‖u⃗‖².</p>
<p>Dans une <b>base orthonormée</b> (trois vecteurs unitaires deux à deux orthogonaux), si u⃗(<i>x</i> ; <i>y</i> ; <i>z</i>) et v⃗(<i>x</i>′ ; <i>y</i>′ ; <i>z</i>′) :</p>
<ul><li>u⃗·v⃗ = <i>xx</i>′ + <i>yy</i>′ + <i>zz</i>′ ;</li>
<li>‖u⃗‖ = √(<i>x</i>² + <i>y</i>² + <i>z</i>²) ; AB = √((<i>x</i><sub>B</sub>−<i>x</i><sub>A</sub>)² + (<i>y</i><sub>B</sub>−<i>y</i><sub>A</sub>)² + (<i>z</i><sub>B</sub>−<i>z</i><sub>A</sub>)²) ;</li>
<li>u⃗ et v⃗ sont <b>orthogonaux</b> ⇔ u⃗·v⃗ = 0.</li></ul>
<div class="ex">u⃗(1 ; 2 ; −2), v⃗(2 ; −1 ; 3) : u⃗·v⃗ = 2 − 2 − 6 = −6. ‖u⃗‖ = √(1 + 4 + 4) = 3.<br>A(1 ; 2 ; 3), B(3 ; −1 ; 9) : AB = √(4 + 9 + 36) = √49 = 7.</div>
<p>On garde aussi ‖u⃗ + v⃗‖² = ‖u⃗‖² + 2u⃗·v⃗ + ‖v⃗‖², d'où la <b>formule de polarisation</b> u⃗·v⃗ = ½(‖u⃗ + v⃗‖² − ‖u⃗‖² − ‖v⃗‖²).</p>`},
 {t:"Approfondir",c:"Cours",h:`<p><b>Droites orthogonales</b> : leurs vecteurs directeurs sont orthogonaux. Attention : dans l'espace, deux droites orthogonales ne se coupent pas forcément. Si elles se coupent, on les dit perpendiculaires.</p>
<p><b>Droite orthogonale à un plan</b> : elle est orthogonale à toutes les droites du plan ; il suffit qu'elle soit orthogonale à <b>deux droites sécantes</b> de ce plan.</p>
<p><b>Vecteur normal</b> : un vecteur n⃗ non nul est normal à un plan s'il dirige une droite orthogonale à ce plan. Le plan passant par A et de vecteur normal n⃗ est l'ensemble des points M tels que AM⃗·n⃗ = 0.</p>
<p><b>Projeté orthogonal</b> : le projeté H d'un point M sur un plan P est le point de P tel que MH⃗ soit normal à P. MH est la <b>distance de M au plan</b> : c'est la plus courte, car pour tout N de P, MN² = MH² + HN² (Pythagore). Même idée pour le projeté sur une droite.</p>
<svg viewBox="0 0 280 160" width="100%" style="max-height:210px" role="img"><title>Point M, son projeté orthogonal H sur le plan P, et un autre point N du plan : MN est plus long que MH</title>
<path d="M20 120 L190 120 L260 70 L90 70 Z" fill="currentColor" fill-opacity="0.08" stroke="currentColor"/>
<g stroke="currentColor" fill="none"><path d="M140 20 L140 95" stroke-width="1.8"/><path d="M140 20 L215 100" stroke-dasharray="4 3"/><path d="M140 95 L215 100" stroke-dasharray="2 2"/><path d="M140 85 L148 85 L148 95"/></g>
<g fill="currentColor"><circle cx="140" cy="20" r="2.5"/><circle cx="140" cy="95" r="2.5"/><circle cx="215" cy="100" r="2.5"/></g>
<g font-family="sans-serif" font-size="12" fill="currentColor"><text x="146" y="22">M</text><text x="124" y="108">H</text><text x="220" y="112">N</text><text x="30" y="114">P</text></g></svg>
<p><b>Plans perpendiculaires</b> : deux plans sont perpendiculaires si et seulement si leurs vecteurs normaux sont orthogonaux.</p>
<p><b>Angle</b> : cos(u⃗, v⃗) = u⃗·v⃗/(‖u⃗‖×‖v⃗‖). Pour u⃗(1 ; 1 ; 0) et v⃗(0 ; 1 ; 1) : 1/(√2×√2) = ½, l'angle mesure 60°.</p>`},
 {t:"Niveau bac",c:"Méthodes",h:`<p>Le sujet type part d'un cube d'arête 1 placé dans le repère orthonormé (A ; AB⃗, AD⃗, AE⃗) : A(0 ; 0 ; 0), B(1 ; 0 ; 0), D(0 ; 1 ; 0), E(0 ; 0 ; 1), G(1 ; 1 ; 1).</p>
<div class="ex"><b>Montrer que (AG) est orthogonale au plan (BDE).</b><br>AG⃗(1 ; 1 ; 1), BD⃗(−1 ; 1 ; 0), BE⃗(−1 ; 0 ; 1).<br>AG⃗·BD⃗ = −1 + 1 + 0 = 0 et AG⃗·BE⃗ = −1 + 0 + 1 = 0.<br>AG⃗ est orthogonal à deux vecteurs non colinéaires du plan (BDE) : (AG) est orthogonale à ce plan, et AG⃗ en est un vecteur normal.</div>
<p><b>Méthodes à choisir</b> :</p>
<ul><li>orthogonalité de deux droites : produit scalaire nul des vecteurs directeurs ;</li>
<li>droite ⊥ plan : orthogonale à deux vecteurs <b>non colinéaires</b> du plan (un seul ne suffit pas) ;</li>
<li>longueur : norme d'un vecteur ; angle : cosinus par le produit scalaire ;</li>
<li>distance d'un point à un plan : longueur MH avec H projeté orthogonal (le calcul de H est dans la lettre sur les équations de plans) ;</li>
<li>volume d'un tétraèdre : ⅓ × aire de la base × hauteur, la hauteur étant une distance point-plan.</li></ul>
<p><b>Pièges</b> : u⃗·v⃗ est un <b>nombre</b>, pas un vecteur ; ‖u⃗‖ n'est pas la somme des coordonnées ; et le produit scalaire en coordonnées n'est valable que dans une base <b>orthonormée</b>.</p>
<p><b>À quoi ça sert ?</b> Calcul d'éclairage en 3D (l'intensité dépend de l'angle entre la lumière et la normale à la surface), architecture, navigation.</p>
<p>À très bientôt pour la lettre suivante.</p>`}],
 retiens:"En base orthonormée : u⃗·v⃗ = xx′ + yy′ + zz′, ‖u⃗‖ = √(x²+y²+z²). Orthogonaux ⇔ produit scalaire nul. Une droite est orthogonale à un plan si elle l'est à deux droites sécantes du plan ; le projeté orthogonal donne la plus courte distance.",
 ex:[
 [1,"u⃗(1 ; 2 ; −2)·v⃗(2 ; −1 ; 3) vaut :","−6",["6","−2","(2 ; −2 ; −6)"],"1×2 + 2×(−1) + (−2)×3 = 2 − 2 − 6 = −6.",{pieges:{"(2 ; −2 ; −6)":"Le produit scalaire est un nombre : il faut additionner les trois produits."}}],
 [1,"Norme de u⃗(2 ; −1 ; 2) :","3",["9","5","√3"],"√(4 + 1 + 4) = √9 = 3.",{pieges:{"9":"9 est ‖u⃗‖² : prends la racine carrée.","5":"On n'additionne pas les valeurs absolues des coordonnées : on additionne leurs carrés."}}],
 [1,"A(1 ; 2 ; 3), B(3 ; −1 ; 9). Distance AB :","7",["49","11","√13"],"√(2² + (−3)² + 6²) = √49 = 7.",{pieges:{"49":"49 est AB² ; la distance est sa racine."}}],
 [1,"u⃗(1 ; 1 ; 1) et v⃗(1 ; −2 ; 1) sont :","orthogonaux",["colinéaires","de même norme","ni l'un ni l'autre"],"1 − 2 + 1 = 0.",{}],
 [1,"Pour quel a les vecteurs (a ; 2 ; 1) et (3 ; −1 ; 4) sont-ils orthogonaux ?","−2/3",["2/3","−2","6"],"3a − 2 + 4 = 0, donc a = −2/3.",{pieges:{"2/3":"Erreur de signe : 3a + 2 = 0 donne a = −2/3."}}],
 [1,"La formule u⃗·v⃗ = xx′ + yy′ + zz′ est valable :","dans une base orthonormée",["dans toute base","seulement dans le plan","seulement si u⃗ = v⃗"],"Elle utilise que les vecteurs de base sont unitaires et orthogonaux.",{}],
 [2,"Dans l'espace, deux droites orthogonales :","ne sont pas forcément sécantes",["sont toujours sécantes","sont toujours parallèles","sont dans un même plan"],"Orthogonales = directions orthogonales ; perpendiculaires = orthogonales et sécantes.",{pieges:{"sont toujours sécantes":"Ça, c'est la définition de « perpendiculaires » ; orthogonales n'exige pas de point commun."}}],
 [2,"Une droite est orthogonale à un plan si elle est orthogonale à :","deux droites sécantes du plan",["une droite du plan","deux droites parallèles du plan","un point du plan"],"Deux directions indépendantes du plan suffisent.",{pieges:{"deux droites parallèles du plan":"Deux droites parallèles ont la même direction : cela ne vaut qu'une seule condition."}}],
 [2,"Deux plans sont perpendiculaires si et seulement si :","leurs vecteurs normaux sont orthogonaux",["leurs vecteurs normaux sont colinéaires","ils ont un point commun","ils sont sécants"],"C'est la caractérisation du programme.",{pieges:{"leurs vecteurs normaux sont colinéaires":"Normaux colinéaires caractérise les plans parallèles."}}],
 [2,"‖u⃗‖ = 3, ‖v⃗‖ = 4, u⃗·v⃗ = 2. ‖u⃗ + v⃗‖² vaut :","29",["25","27","49"],"9 + 2×2 + 16 = 29.",{pieges:{"27":"Le terme croisé est 2u⃗·v⃗ = 4, pas u⃗·v⃗.","25":"Tu as oublié le terme 2u⃗·v⃗."}}],
 [2,"‖u⃗ + v⃗‖² = 50, ‖u⃗‖² = 9, ‖v⃗‖² = 16. u⃗·v⃗ vaut :","12,5",["25","41","12"],"Polarisation : ½(50 − 9 − 16) = 12,5.",{pieges:{"25":"N'oublie pas le facteur ½."}}],
 [2,"Angle entre u⃗(1 ; 1 ; 0) et v⃗(0 ; 1 ; 1) :","60°",["30°","45°","90°"],"cos = 1/(√2×√2) = ½, donc 60°.",{pieges:{"30°":"cos 30° = √3/2 ; ici le cosinus vaut ½."}}],
 [3,"Cube d'arête 1, A(0 ; 0 ; 0), B(1 ; 0 ; 0), G(1 ; 1 ; 1). AB⃗·AG⃗ vaut :","1",["0","3","√3"],"(1 ; 0 ; 0)·(1 ; 1 ; 1) = 1.",{}],
 [3,"Pour montrer que (AG) est orthogonale au plan (BDE), il suffit de vérifier :","AG⃗·BD⃗ = 0 et AG⃗·BE⃗ = 0",["AG⃗·BD⃗ = 0","AG⃗ = BD⃗ + BE⃗","AG = BD"],"Orthogonale à deux vecteurs non colinéaires du plan.",{pieges:{"AG⃗·BD⃗ = 0":"Un seul vecteur du plan ne suffit pas : il en faut deux non colinéaires."}}],
 [3,"La distance d'un point M à un plan P est :","la longueur MH, H projeté orthogonal de M sur P",["la plus grande distance de M à un point de P","la distance de M à l'origine","toujours égale à 1"],"C'est la plus courte distance, par Pythagore.",{}],
 [3,"Cube d'arête 1, A(0 ; 0 ; 0), G(1 ; 1 ; 1). Longueur de la grande diagonale AG :","√3",["3","1","2"],"√(1 + 1 + 1) = √3 ≈ 1,73.",{pieges:{"3":"3 est AG² : prends la racine carrée."}}],
 [3,"Dans un repère orthonormé, AB⃗(3 ; 0 ; 4). Longueur AB :","5",["7","25","√7"],"√(9 + 0 + 16) = 5.",{pieges:{"7":"On additionne les carrés, pas les coordonnées."}}]
 ],
 idees:[["en base orthonormee le produit scalaire vaut xx' plus yy' plus zz'","produit scalaire+orthonorm"],["deux vecteurs sont orthogonaux si leur produit scalaire est nul","orthogonaux+nul|zero"],["une droite est orthogonale a un plan si elle est orthogonale a deux droites secantes du plan","deux+secantes|non colineaires"],["le projete orthogonal donne la plus courte distance","projete+distance|court"]]
},
/* ===================== 5. REPRÉSENTATIONS PARAMÉTRIQUES ET ÉQUATIONS CARTÉSIENNES ===================== */
{id:"tmb-espace-equations",niveau:"Terminale",dom:"Géométrie dans l'espace",icone:"🛰️",titre:"Représentations paramétriques et équations de plans",
 cles:["représentation paramétrique","paramètre","t ∈ r","équation cartésienne","équation de plan","ax+by+cz+d=0","vecteur normal","vecteur directeur","point appartient","intersection droite plan","projeté orthogonal","coordonnées du projeté","distance point plan","plans parallèles","plans perpendiculaires","droite parallèle à un plan","système","système d'équations","résoudre","repère orthonormé"],
 accroche:"Un avion qui vole en ligne droite à vitesse constante : à chaque instant t, sa position vaut le point de départ plus t fois sa vitesse. Voilà une représentation paramétrique.",
 etages:[
 {t:"L'essentiel",c:"Cours",h:`<p>Chère lectrice, comment décrire par des nombres toute une droite, qui contient une infinité de points ? Imagine un avion parti de A avec un déplacement u⃗ par minute : au temps <i>t</i>, il est en M tel que AM⃗ = <i>t</i>u⃗. En faisant varier <i>t</i> dans ℝ, on parcourt toute la droite.</p>
<p>Dans un repère orthonormé, la droite passant par A(<i>x</i><sub>A</sub> ; <i>y</i><sub>A</sub> ; <i>z</i><sub>A</sub>) et dirigée par u⃗(<i>a</i> ; <i>b</i> ; <i>c</i>) a pour <b>représentation paramétrique</b> :</p>
<p style="text-align:center"><i>x</i> = <i>x</i><sub>A</sub> + <i>at</i> ; <i>y</i> = <i>y</i><sub>A</sub> + <i>bt</i> ; <i>z</i> = <i>z</i><sub>A</sub> + <i>ct</i>, avec <i>t</i> ∈ ℝ.</p>
<svg viewBox="0 0 300 70" width="100%" style="max-height:110px" role="img"><title>Droite paramétrée : le point de paramètre t = 0 est A, t = 1 donne A + u, t = 2 donne A + 2u, t = −1 donne A − u</title>
<path d="M10 40 L290 40" stroke="currentColor"/><path d="M90 40 L150 40" stroke="currentColor" stroke-width="2.6"/><path d="M150 40 L142 35 M150 40 L142 45" stroke="currentColor"/>
<g fill="currentColor"><circle cx="30" cy="40" r="2.5"/><circle cx="90" cy="40" r="3"/><circle cx="150" cy="40" r="2.5"/><circle cx="210" cy="40" r="2.5"/></g>
<g font-family="sans-serif" font-size="11" fill="currentColor"><text x="18" y="60">t = −1</text><text x="80" y="60">t = 0 (A)</text><text x="142" y="60">t = 1</text><text x="202" y="60">t = 2</text><text x="112" y="30">u⃗</text></g></svg>
<p>Un <b>plan</b> se décrit autrement : par une <b>équation cartésienne</b> <i>ax</i> + <i>by</i> + <i>cz</i> + <i>d</i> = 0, où n⃗(<i>a</i> ; <i>b</i> ; <i>c</i>), non nul, est un <b>vecteur normal</b> au plan.</p>
<div class="ex">Pourquoi ? Le plan passant par A et normal à n⃗ est l'ensemble des M tels que AM⃗·n⃗ = 0, soit <i>a</i>(<i>x</i>−<i>x</i><sub>A</sub>) + <i>b</i>(<i>y</i>−<i>y</i><sub>A</sub>) + <i>c</i>(<i>z</i>−<i>z</i><sub>A</sub>) = 0 : en développant, on obtient bien <i>ax</i> + <i>by</i> + <i>cz</i> + <i>d</i> = 0.</div>
<p>Exemple : plan passant par A(1 ; −2 ; 3), normal à n⃗(2 ; 1 ; −1) : 2(<i>x</i>−1) + (<i>y</i>+2) − (<i>z</i>−3) = 0, soit 2<i>x</i> + <i>y</i> − <i>z</i> + 3 = 0.</p>`},
 {t:"Approfondir",c:"Cours",h:`<p><b>Lire une représentation</b> : dans <i>x</i> = 1 + 2<i>t</i>, <i>y</i> = −1 + <i>t</i>, <i>z</i> = 3 − <i>t</i>, on lit le point (1 ; −1 ; 3) (pour <i>t</i> = 0) et le vecteur directeur (2 ; 1 ; −1) (les coefficients de <i>t</i>).</p>
<p><b>Un point est-il sur la droite ?</b> On cherche un <b>même</b> <i>t</i> pour les trois coordonnées. (5 ; 1 ; 1) : <i>t</i> = 2 marche pour les trois, il est sur la droite. (3 ; 0 ; 1) : <i>x</i> donne <i>t</i> = 1, mais alors <i>z</i> = 2 ≠ 1 : il n'y est pas.</p>
<p><b>Lire un plan</b> : 3<i>x</i> − <i>z</i> + 4 = 0 a pour vecteur normal (3 ; 0 ; −1) ; le coefficient de <i>y</i> est 0.</p>
<p><b>Positions relatives</b> avec u⃗ directeur de <i>d</i> et n⃗, n⃗′ normaux à P, P′ :</p>
<ul><li>u⃗·n⃗ = 0 : <i>d</i> parallèle à P (ou incluse) ; sinon <i>d</i> coupe P en un point ;</li>
<li>n⃗ et n⃗′ colinéaires : P et P′ parallèles ; n⃗·n⃗′ = 0 : plans perpendiculaires.</li></ul>
<p><b>Intersection droite-plan</b> : on remplace <i>x</i>, <i>y</i>, <i>z</i> de la droite dans l'équation du plan, on trouve <i>t</i>, puis le point. Avec la droite ci-dessus et P : <i>x</i> + <i>y</i> + <i>z</i> − 5 = 0 : 3 + 2<i>t</i> − 5 = 0, <i>t</i> = 1, point (3 ; 0 ; 2).</p>
<p><b>Systèmes</b> : décider si trois vecteurs forment une base, trouver des coordonnées dans une base, ou couper deux droites mène à un petit système linéaire : on le résout et on interprète la solution (une solution, aucune, une infinité).</p>
<p><b>À quoi ça sert ?</b> Tracer des rayons lumineux dans une image de synthèse revient exactement à couper des droites paramétrées avec des plans.</p>`},
 {t:"Niveau bac",c:"Méthodes",h:`<p><b>Projeté orthogonal d'un point sur un plan</b> (capacité attendue). P : <i>x</i> + 2<i>y</i> + 2<i>z</i> − 9 = 0, M(2 ; 4 ; 4).</p>
<div class="ex">1. La droite Δ passant par M et dirigée par n⃗(1 ; 2 ; 2) est orthogonale à P : <i>x</i> = 2 + <i>t</i>, <i>y</i> = 4 + 2<i>t</i>, <i>z</i> = 4 + 2<i>t</i>.<br>2. On la coupe avec P : (2 + <i>t</i>) + 2(4 + 2<i>t</i>) + 2(4 + 2<i>t</i>) − 9 = 0, soit 9 + 9<i>t</i> = 0, <i>t</i> = −1.<br>3. H(1 ; 2 ; 2). Vérification : 1 + 4 + 4 − 9 = 0.<br>4. Distance de M à P : MH = ‖n⃗‖ = √(1 + 4 + 4) = 3.</div>
<p><b>Projeté sur une droite</b> donnée par A et u⃗ : H = A + <i>t</i>u⃗ avec MH⃗·u⃗ = 0. Exemple : A(0 ; 0 ; 0), u⃗(1 ; 1 ; 0), M(2 ; 0 ; 5). MH⃗(<i>t</i>−2 ; <i>t</i> ; −5), d'où 2<i>t</i> − 2 = 0, <i>t</i> = 1, H(1 ; 1 ; 0) et MH = √(1 + 1 + 25) = 3√3.</p>
<p><b>Droite par deux points</b> : A(1 ; 0 ; 2), B(3 ; 1 ; −1) donnent AB⃗(2 ; 1 ; −3) et <i>x</i> = 1 + 2<i>t</i>, <i>y</i> = <i>t</i>, <i>z</i> = 2 − 3<i>t</i>.</p>
<p><b>Pièges</b> : une droite a une infinité de représentations paramétriques (autre point, vecteur multiplié) ; une équation de plan aussi (on peut tout multiplier par 2). Et une seule équation cartésienne dans l'espace décrit un plan, pas une droite.</p>
<p>À très bientôt pour la lettre suivante.</p>`}],
 retiens:"Droite : x = x_A + at, y = y_A + bt, z = z_A + ct (t réel), u⃗(a ; b ; c) directeur. Plan : ax + by + cz + d = 0, n⃗(a ; b ; c) normal. Projeté sur un plan : couper la droite (M, n⃗) avec le plan.",
 ex:[
 [1,"Un vecteur normal au plan 3x − z + 4 = 0 est :","(3 ; 0 ; −1)",["(3 ; −1 ; 4)","(3 ; −1 ; 0)","(3 ; 1 ; −1)"],"Coefficients de x, y, z : 3, 0, −1.",{pieges:{"(3 ; −1 ; 0)":"Le coefficient de y est 0 et celui de z est −1 : respecte l'ordre x, y, z.","(3 ; −1 ; 4)":"Le terme constant d ne fait pas partie du vecteur normal."}}],
 [1,"Un vecteur directeur de x = 1 + 2t, y = −1 + t, z = 3 − t est :","(2 ; 1 ; −1)",["(1 ; −1 ; 3)","(2 ; 0 ; −1)","(3 ; 0 ; 2)"],"Ce sont les coefficients de t.",{pieges:{"(1 ; −1 ; 3)":"Ce sont les coordonnées du point de paramètre 0, pas du vecteur directeur."}}],
 [1,"Le point (5 ; 1 ; 1) est-il sur x = 1 + 2t, y = −1 + t, z = 3 − t ?","oui, pour t = 2",["non","oui, pour t = 1","oui, pour t = 4"],"t = 2 donne (5 ; 1 ; 1).",{}],
 [1,"Équation du plan passant par A(1 ; −2 ; 3) de vecteur normal (2 ; 1 ; −1) :","2x + y − z + 3 = 0",["2x + y − z − 3 = 0","x − 2y + 3z = 0","2x + y − z = 0"],"2(x−1) + (y+2) − (z−3) = 0 donne 2x + y − z + 3 = 0.",{pieges:{"2x + y − z − 3 = 0":"Vérifie avec A : 2 − 2 − 3 − 3 ≠ 0. Le d se calcule en remplaçant A."}}],
 [1,"Dans l'espace, une équation ax + by + cz + d = 0 (a, b, c non tous nuls) décrit :","un plan",["une droite","un point","une sphère"],"Une seule équation cartésienne = un plan.",{pieges:{"une droite":"Dans le plan, oui ; dans l'espace, une équation décrit un plan."}}],
 [2,"Le point (3 ; 0 ; 1) est-il sur x = 1 + 2t, y = −1 + t, z = 3 − t ?","non",["oui, pour t = 1","oui, pour t = 2","oui, pour t = 0"],"t = 1 donne (3 ; 0 ; 2), pas (3 ; 0 ; 1).",{pieges:{"oui, pour t = 1":"Il faut un même t pour les TROIS coordonnées ; z donne 2, pas 1."}}],
 [2,"Intersection de x = 1 + 2t, y = −1 + t, z = 3 − t avec x + y + z − 5 = 0 :","(3 ; 0 ; 2)",["(1 ; −1 ; 3)","(5 ; 1 ; 1)","pas d'intersection"],"3 + 2t − 5 = 0, t = 1.",{}],
 [2,"d de vecteur directeur (1 ; 2 ; −1), P de vecteur normal (1 ; 0 ; 1). Alors d est :","parallèle à P ou incluse dans P",["orthogonale à P","sécante à P en un point","perpendiculaire à P"],"u⃗·n⃗ = 1 + 0 − 1 = 0.",{pieges:{"orthogonale à P":"u⃗·n⃗ = 0 signifie u⃗ orthogonal à la normale, donc d parallèle au plan."}}],
 [2,"P : x + 2y + 2z − 9 = 0 et Q : 2x + 4y + 4z + 1 = 0 sont :","parallèles",["perpendiculaires","sécants","confondus"],"(2 ; 4 ; 4) = 2(1 ; 2 ; 2) et 2×(−9) ≠ 1 : parallèles, distincts.",{pieges:{"confondus":"Les normales sont colinéaires mais les équations ne sont pas proportionnelles (−18 ≠ 1)."}}],
 [2,"P : x + 2y + 2z − 9 = 0 et Q : 2x − y + 5 = 0 sont :","perpendiculaires",["parallèles","confondus","non sécants"],"(1 ; 2 ; 2)·(2 ; −1 ; 0) = 0.",{}],
 [3,"Projeté orthogonal de M(2 ; 4 ; 4) sur P : x + 2y + 2z − 9 = 0 :","H(1 ; 2 ; 2)",["H(3 ; 6 ; 6)","H(0 ; 0 ; 4,5)","H(2 ; 4 ; 0)"],"Δ : (2+t ; 4+2t ; 4+2t), 9 + 9t = 0, t = −1.",{pieges:{"H(3 ; 6 ; 6)":"Tu as pris t = 1 : le signe vient de 9 + 9t = 0, donc t = −1."}}],
 [3,"Distance de M(2 ; 4 ; 4) au plan x + 2y + 2z − 9 = 0 :","3",["9","1","√3"],"MH avec H(1 ; 2 ; 2) : √(1 + 4 + 4) = 3.",{pieges:{"9":"9 est MH² : prends la racine."}}],
 [3,"Projeté de M(2 ; 0 ; 5) sur la droite passant par O de vecteur (1 ; 1 ; 0) :","H(1 ; 1 ; 0)",["H(2 ; 0 ; 0)","H(2 ; 2 ; 0)","H(0 ; 0 ; 5)"],"MH⃗·u⃗ = 2t − 2 = 0, t = 1.",{}],
 [3,"Une représentation paramétrique de (AB), A(1 ; 0 ; 2), B(3 ; 1 ; −1) :","x = 1 + 2t, y = t, z = 2 − 3t",["x = 1 + 3t, y = t, z = 2 − t","x = 3 + t, y = 1, z = −1 + 2t","x = 2t, y = 1 + t, z = −3 + 2t"],"Point A, vecteur AB⃗(2 ; 1 ; −3).",{pieges:{"x = 1 + 3t, y = t, z = 2 − t":"Tu as pris les coordonnées de B comme vecteur directeur : il faut AB⃗ = B − A."}}],
 [3,"Pour obtenir le projeté de M sur un plan P, on coupe P avec :","la droite passant par M dirigée par un vecteur normal à P",["la droite (OM)","une droite quelconque de P","la droite passant par M parallèle à P"],"Le segment [MH] doit être orthogonal à P.",{}]
 ],
 idees:[["une droite se decrit avec un parametre t : point plus t fois vecteur directeur","parametr+t|vecteur directeur"],["un plan a une equation ax plus by plus cz plus d egal zero avec un vecteur normal","equation+normal"],["pour couper une droite et un plan on remplace x y z dans l'equation","remplace|substitu+t"],["le projete sur un plan s'obtient avec la droite dirigee par le vecteur normal","projete+normal"]]
},
/* ===================== 6. SCHÉMA DE BERNOULLI ET LOI BINOMIALE ===================== */
{id:"tmb-binomiale",niveau:"Terminale",dom:"Probabilités",icone:"🎯",titre:"Schéma de Bernoulli et loi binomiale",
 cles:["épreuve de bernoulli","loi de bernoulli","schéma de bernoulli","loi binomiale","b(n,p)","b(n;p)","succès","échec","répétitions identiques et indépendantes","nombre de succès","coefficient binomial","p(x=k)","p(x≤k)","au moins un","1-(1-p)^n","espérance np","variance np(1-p)","seuil","surréservation","planche de galton","indépendance","arbre"],
 accroche:"Tu tires 10 lancers francs avec 30 % de réussite. Quelle chance d'en marquer exactement 2 ? Jacques Bernoulli a donné la réponse au début du XVIIIe siècle, et elle tient en une formule.",
 etages:[
 {t:"L'essentiel",c:"Cours",h:`<p>Chère lectrice, pourquoi peut-on prévoir le hasard quand on répète une expérience ? Parce que, si les essais ne s'influencent pas, les probabilités se <b>multiplient</b> le long de chaque chemin de l'arbre (voir la lettre sur les probabilités conditionnelles pour les arbres).</p>
<p><b>Succession d'épreuves indépendantes</b> : la probabilité d'une issue (<i>x</i><sub>1</sub> ; … ; <i>x</i><sub><i>n</i></sub>) est le produit des probabilités de chaque <i>x</i><sub><i>i</i></sub>.</p>
<ul><li>Une <b>épreuve de Bernoulli</b> a deux issues : succès (probabilité <i>p</i>) ou échec (1−<i>p</i>). La variable qui vaut 1 en cas de succès et 0 sinon suit la <b>loi de Bernoulli</b> de paramètre <i>p</i> ; son espérance est <i>p</i>.</li>
<li>Un <b>schéma de Bernoulli</b> est la répétition de <i>n</i> épreuves de Bernoulli <b>identiques et indépendantes</b>.</li>
<li>Le nombre <i>X</i> de succès suit la <b>loi binomiale</b> ℬ(<i>n</i> ; <i>p</i>) : pour 0 ≤ <i>k</i> ≤ <i>n</i>,</li></ul>
<p style="text-align:center"><i>P</i>(<i>X</i> = <i>k</i>) = (<sup><i>n</i></sup><sub><i>k</i></sub>) <i>p</i><sup><i>k</i></sup>(1−<i>p</i>)<sup><i>n</i>−<i>k</i></sup></p>
<div class="ex">Pourquoi ? Un chemin avec <i>k</i> succès et <i>n</i>−<i>k</i> échecs a pour probabilité <i>p</i><sup><i>k</i></sup>(1−<i>p</i>)<sup><i>n</i>−<i>k</i></sup>. Il y a autant de tels chemins que de façons de placer les <i>k</i> succès parmi <i>n</i> positions : « <i>k</i> parmi <i>n</i> » (voir la lettre sur les combinaisons).</div>
<p>Avec <i>n</i> = 3 et <i>p</i> = 0,5 (trois pièces) : <i>P</i>(<i>X</i> = 3) = 0,5<sup>3</sup> = 0,125.</p>`},
 {t:"Approfondir",c:"Cours",h:`<div class="ex">Lancers francs : <i>n</i> = 10, <i>p</i> = 0,3. <i>P</i>(<i>X</i> = 2) = 45 × 0,3<sup>2</sup> × 0,7<sup>8</sup> ≈ 0,233.<br><i>P</i>(<i>X</i> ≥ 1) = 1 − <i>P</i>(<i>X</i> = 0) = 1 − 0,7<sup>10</sup> ≈ 0,972.</div>
<p><b>Espérance et variance</b> : si <i>X</i> suit ℬ(<i>n</i> ; <i>p</i>), <b><i>E</i>(<i>X</i>) = <i>np</i></b> et <b><i>V</i>(<i>X</i>) = <i>np</i>(1−<i>p</i>)</b>, donc σ = √(<i>np</i>(1−<i>p</i>)). La démonstration, qui écrit <i>X</i> comme somme de <i>n</i> variables de Bernoulli, est dans la lettre sur les sommes de variables aléatoires. Pour 10 lancers francs : <i>E</i>(<i>X</i>) = 3, <i>V</i>(<i>X</i>) = 2,1.</p>
<svg viewBox="0 0 260 150" width="100%" style="max-height:200px" role="img"><title>Diagramme en bâtons de la loi binomiale B(4 ; 0,5) : probabilités 1/16, 4/16, 6/16, 4/16, 1/16 pour k = 0 à 4</title>
<path d="M20 120 L240 120" stroke="currentColor"/>
<g fill="currentColor" fill-opacity="0.6"><rect x="35" y="112" width="24" height="8"/><rect x="80" y="88" width="24" height="32"/><rect x="125" y="72" width="24" height="48"/><rect x="170" y="88" width="24" height="32"/><rect x="215" y="112" width="24" height="8"/></g>
<g font-family="sans-serif" font-size="11" fill="currentColor" text-anchor="middle"><text x="47" y="136">0</text><text x="92" y="136">1</text><text x="137" y="136">2</text><text x="182" y="136">3</text><text x="227" y="136">4</text>
<text x="47" y="106">1/16</text><text x="92" y="82">4/16</text><text x="137" y="66">6/16</text><text x="182" y="82">4/16</text><text x="227" y="106">1/16</text></g></svg>
<p>Les numérateurs 1, 4, 6, 4, 1 sont la ligne 4 du triangle de Pascal : c'est le cœur de la formule.</p>
<p><b>Histoire</b> : l'<i>Ars Conjectandi</i> de Jacques Bernoulli, publié en 1713 après sa mort, en donne une étude systématique et démontre la première loi des grands nombres.</p>
<p><b>Piège</b> : un tirage <b>sans remise</b> n'est pas un schéma de Bernoulli, car les épreuves ne sont plus identiques et indépendantes.</p>`},
 {t:"Niveau bac",c:"Méthodes",h:`<p><b>Rédaction type</b> : « On répète <i>n</i> = … fois, de façon identique et indépendante, l'épreuve de Bernoulli dont le succès “…” a pour probabilité <i>p</i> = …. <i>X</i> compte le nombre de succès, donc <i>X</i> suit la loi ℬ(<i>n</i> ; <i>p</i>). » Les trois mots-clés sont : deux issues, identiques, indépendantes.</p>
<p><b>Calculatrice</b> : <i>P</i>(<i>X</i> = <i>k</i>) et <i>P</i>(<i>X</i> ≤ <i>k</i>) s'obtiennent directement. Pour <i>P</i>(<i>k</i> ≤ <i>X</i> ≤ <i>k</i>′), calcule <i>P</i>(<i>X</i> ≤ <i>k</i>′) − <i>P</i>(<i>X</i> ≤ <i>k</i>−1). Pour <i>P</i>(<i>X</i> ≥ <i>k</i>), passe par 1 − <i>P</i>(<i>X</i> ≤ <i>k</i>−1).</p>
<div class="ex"><b>Problème de seuil.</b> Chaque essai réussit avec <i>p</i> = 0,1. Combien d'essais pour avoir au moins un succès avec une probabilité d'au moins 0,99 ?<br>1 − 0,9<sup><i>n</i></sup> ≥ 0,99 ⇔ 0,9<sup><i>n</i></sup> ≤ 0,01. Or 0,9<sup>43</sup> ≈ 0,0108 et 0,9<sup>44</sup> ≈ 0,0097 : il faut <i>n</i> = 44 (on peut aussi conclure avec le logarithme).</div>
<p><b>Surréservation</b> (algorithme du programme) : une compagnie vend des billets ; <i>X</i>, le nombre de passagers qui se présentent, suit ℬ(<i>n</i> ; <i>p</i>). On cherche le plus petit <i>k</i> tel que <i>P</i>(<i>X</i> &gt; <i>k</i>) ≤ α : une boucle augmente <i>k</i> tant que 1 − <i>P</i>(<i>X</i> ≤ <i>k</i>) &gt; α.</p>
<p><b>Interpréter</b> : <i>E</i>(<i>X</i>) = <i>np</i> est le nombre moyen de succès sur un grand nombre de séries, pas une valeur garantie.</p>
<p><b>À quoi ça sert ?</b> Contrôle qualité (pièces défectueuses), dépistage, sondages, génétique (nombre d'enfants porteurs d'un caractère).</p>
<p>À très bientôt pour la lettre suivante.</p>`}],
 retiens:"Schéma de Bernoulli : n épreuves à deux issues, identiques et indépendantes. Nombre de succès X ~ ℬ(n ; p) : P(X = k) = (k parmi n) pᵏ(1−p)ⁿ⁻ᵏ, E(X) = np, V(X) = np(1−p). « Au moins un » : 1 − (1−p)ⁿ.",
 ex:[
 [1,"X ~ ℬ(3 ; 0,5). P(X = 3) vaut :","0,125",["0,5","1,5","0,375"],"0,5<sup>3</sup> = 0,125.",{pieges:{"1,5":"Tu as multiplié 3 par 0,5 : c'est l'espérance, pas une probabilité."}}],
 [1,"X ~ ℬ(5 ; 0,2). P(X = 0), arrondie au millième :","0,328",["0","0,2","0,8"],"0,8<sup>5</sup> = 0,327 68.",{pieges:{"0,8":"0,8 est la probabilité d'UN échec ; il en faut 5 : 0,8<sup>5</sup>."}}],
 [1,"Espérance de X ~ ℬ(20 ; 0,3) :","6",["0,3","4,2","20"],"E(X) = np = 6.",{pieges:{"4,2":"4,2 = np(1−p) est la variance."}}],
 [1,"Une variable de Bernoulli de paramètre p a pour espérance :","p",["1 − p","p(1 − p)","1"],"E = 1×p + 0×(1−p) = p.",{}],
 [1,"Laquelle de ces situations suit une loi binomiale ?","compter les piles en 10 lancers d'une pièce",["compter les as en tirant 3 cartes sans remise","noter la somme de deux dés","compter les lancers jusqu'au premier 6"],"Épreuves identiques, indépendantes, à deux issues, nombre fixé.",{pieges:{"compter les as en tirant 3 cartes sans remise":"Sans remise, les épreuves ne sont ni identiques ni indépendantes."}}],
 [1,"Dans un arbre de 4 épreuves de Bernoulli, combien de chemins ont exactement 2 succès ?","6",["4","8","16"],"« 2 parmi 4 » = 6.",{pieges:{"16":"16 = 2<sup>4</sup> compte TOUS les chemins."}}],
 [2,"X ~ ℬ(10 ; 0,3). P(X = 2), arrondie au millième :","0,233",["0,090","0,058","0,467"],"45×0,3<sup>2</sup>×0,7<sup>8</sup> ≈ 0,233.",{pieges:{"0,090":"0,3<sup>2</sup> seul oublie les échecs et le nombre de chemins."}}],
 [2,"Variance de X ~ ℬ(10 ; 0,3) :","2,1",["3","0,21","7"],"np(1−p) = 10×0,3×0,7 = 2,1.",{pieges:{"3":"3 = np est l'espérance."}}],
 [2,"Écart type de X ~ ℬ(100 ; 0,5) :","5",["25","50","0,25"],"√(100×0,5×0,5) = √25 = 5.",{pieges:{"25":"25 est la variance : l'écart type est sa racine."}}],
 [2,"X ~ ℬ(10 ; 0,3). P(X ≥ 1), arrondie au millième :","0,972",["0,028","0,3","0,121"],"1 − 0,7<sup>10</sup> ≈ 0,972.",{pieges:{"0,028":"C'est P(X = 0) ; « au moins un » est son contraire."}}],
 [2,"Pour X ~ ℬ(n ; p), P(X = k) vaut :","(k parmi n) pᵏ(1−p)ⁿ⁻ᵏ",["pᵏ(1−p)ⁿ⁻ᵏ","(k parmi n) pⁿ⁻ᵏ(1−p)ᵏ","n pᵏ"],"Probabilité d'un chemin × nombre de chemins.",{pieges:{"pᵏ(1−p)ⁿ⁻ᵏ":"C'est la probabilité d'UN chemin ; il y en a « k parmi n »."}}],
 [2,"L'Ars Conjectandi de Jacques Bernoulli a été publié en :","1713",["1654","1867","1768"],"Publié en 1713, après la mort de l'auteur.",{}],
 [3,"p = 0,1 par essai. Plus petit n tel que P(au moins un succès) ≥ 0,99 :","44",["43","10","99"],"0,9<sup>43</sup> ≈ 0,0108 > 0,01 et 0,9<sup>44</sup> ≈ 0,0097 ≤ 0,01.",{pieges:{"43":"0,9<sup>43</sup> ≈ 0,0108 dépasse encore 0,01 : il faut un essai de plus."}}],
 [3,"X ~ ℬ(4 ; 0,5). P(X ≤ 1) :","0,3125",["0,25","0,0625","0,6875"],"(1 + 4)/16 = 5/16 = 0,3125.",{pieges:{"0,25":"P(X = 1) seul ; il faut ajouter P(X = 0) = 1/16."}}],
 [3,"X ~ ℬ(5 ; 0,9). P(X = 5), arrondie au millième :","0,590",["0,9","4,5","0,328"],"0,9<sup>5</sup> = 0,590 49.",{}],
 [3,"Pour P(X ≥ 3) à la calculatrice, on calcule :","1 − P(X ≤ 2)",["1 − P(X ≤ 3)","P(X ≤ 3)","1 − P(X = 3)"],"X ≥ 3 est le contraire de X ≤ 2.",{pieges:{"1 − P(X ≤ 3)":"Ça retire aussi X = 3, qui fait partie de X ≥ 3."}}],
 [3,"50 pièces, chacune défectueuse avec p = 0,04, indépendamment. Nombre moyen de pièces défectueuses :","2",["0,04","1,92","4"],"E = np = 50×0,04 = 2.",{pieges:{"1,92":"1,92 = np(1−p) est la variance."}}]
 ],
 idees:[["un schema de bernoulli repete n epreuves identiques et independantes a deux issues","identiques+independantes"],["la probabilite de k succes est k parmi n fois p puissance k fois 1 moins p puissance n moins k","parmi|coefficient+puissance"],["l'esperance d'une loi binomiale est n fois p","esperance+np|n fois p"],["au moins un succes se calcule par le contraire","contraire|1 moins"]]
},
/* ===================== 7. SOMMES DE VARIABLES ALÉATOIRES ===================== */
{id:"tmb-sommes-va",niveau:"Terminale",dom:"Probabilités",icone:"🎲",titre:"Sommes de variables aléatoires",
 cles:["somme de variables aléatoires","linéarité de l'espérance","e(x+y)","e(ax)","variance","v(x+y)","v(ax)","a²v(x)","indépendantes","variables indépendantes","additivité de la variance","écart type","échantillon","taille n","sn","mn","moyenne d'un échantillon","σ/√n","espérance de la loi binomiale","variance de la loi binomiale","deux dés","variable de bernoulli"],
 accroche:"Lance deux dés : en moyenne, la somme fait 7. Pourquoi si simple ? Parce que les moyennes s'additionnent toujours. Les dispersions, elles, ne s'additionnent qu'à une condition.",
 etages:[
 {t:"L'essentiel",c:"Cours",h:`<p>Chère lectrice, pourquoi n'a-t-on pas besoin de tout le tableau des 36 issues pour connaître la moyenne de la somme de deux dés ? Parce que l'espérance est <b>linéaire</b> : un dé donne en moyenne 3,5, deux dés donnent 3,5 + 3,5 = 7.</p>
<p>Rappel : espérance et variance d'une variable aléatoire sont vues en première (voir la lettre sur les variables aléatoires). Pour deux variables <i>X</i>, <i>Y</i> sur le même univers et un réel <i>a</i> :</p>
<ul><li><b><i>E</i>(<i>X</i> + <i>Y</i>) = <i>E</i>(<i>X</i>) + <i>E</i>(<i>Y</i>)</b> et <b><i>E</i>(<i>aX</i>) = <i>aE</i>(<i>X</i>)</b>, <b>toujours</b>, même si <i>X</i> et <i>Y</i> dépendent l'une de l'autre ;</li>
<li><b><i>V</i>(<i>aX</i>) = <i>a</i>²<i>V</i>(<i>X</i>)</b> : la variance est en « unités au carré » ;</li>
<li>si <i>X</i> et <i>Y</i> sont <b>indépendantes</b> (par exemple liées à deux épreuves indépendantes successives), <b><i>V</i>(<i>X</i> + <i>Y</i>) = <i>V</i>(<i>X</i>) + <i>V</i>(<i>Y</i>)</b> (propriété admise).</li></ul>
<div class="ex">Un dé : <i>E</i> = 3,5 et <i>V</i> = 35/12. Somme de deux dés lancés indépendamment : <i>E</i> = 7, <i>V</i> = 35/12 + 35/12 = 35/6.</div>
<svg viewBox="0 0 280 130" width="100%" style="max-height:180px" role="img"><title>Loi de la somme de deux dés : probabilités 1/36 à 6/36, maximale pour 7, symétrique</title>
<path d="M10 110 L270 110" stroke="currentColor"/>
<g fill="currentColor" fill-opacity="0.6"><rect x="15" y="98" width="16" height="12"/><rect x="38" y="86" width="16" height="24"/><rect x="61" y="74" width="16" height="36"/><rect x="84" y="62" width="16" height="48"/><rect x="107" y="50" width="16" height="60"/><rect x="130" y="38" width="16" height="72"/><rect x="153" y="50" width="16" height="60"/><rect x="176" y="62" width="16" height="48"/><rect x="199" y="74" width="16" height="36"/><rect x="222" y="86" width="16" height="24"/><rect x="245" y="98" width="16" height="12"/></g>
<g font-family="sans-serif" font-size="10" fill="currentColor" text-anchor="middle"><text x="23" y="123">2</text><text x="69" y="123">4</text><text x="115" y="123">6</text><text x="138" y="123">7</text><text x="161" y="123">8</text><text x="207" y="123">10</text><text x="253" y="123">12</text><text x="138" y="32">6/36</text><text x="23" y="92">1/36</text></g></svg>`},
 {t:"Approfondir",c:"Cours",h:`<p><b>Démonstration (loi binomiale)</b>. Dans un schéma de Bernoulli, notons <i>X</i><sub><i>i</i></sub> = 1 si la <i>i</i>-ème épreuve est un succès, 0 sinon. Le nombre de succès est <i>X</i> = <i>X</i><sub>1</sub> + … + <i>X</i><sub><i>n</i></sub>. Chaque <i>X</i><sub><i>i</i></sub> a pour espérance <i>p</i> et pour variance <i>p</i>(1−<i>p</i>) (car <i>E</i>(<i>X</i><sub><i>i</i></sub>²) = <i>p</i> et <i>V</i> = <i>p</i> − <i>p</i>²). Par linéarité, <i>E</i>(<i>X</i>) = <i>np</i> ; par indépendance, <i>V</i>(<i>X</i>) = <i>np</i>(1−<i>p</i>). Pas besoin de la formule de la loi : c'est la force de la décomposition en somme.</p>
<p><b>Échantillon</b> : un échantillon de taille <i>n</i> d'une loi d'espérance μ et de variance <i>V</i> est une liste (<i>X</i><sub>1</sub> ; … ; <i>X</i><sub><i>n</i></sub>) de variables indépendantes suivant toutes cette loi. On pose <i>S</i><sub><i>n</i></sub> = <i>X</i><sub>1</sub> + … + <i>X</i><sub><i>n</i></sub> et <i>M</i><sub><i>n</i></sub> = <i>S</i><sub><i>n</i></sub>/<i>n</i>.</p>
<ul><li><i>E</i>(<i>S</i><sub><i>n</i></sub>) = <i>n</i>μ, <i>V</i>(<i>S</i><sub><i>n</i></sub>) = <i>nV</i>, σ(<i>S</i><sub><i>n</i></sub>) = σ√<i>n</i> ;</li>
<li><i>E</i>(<i>M</i><sub><i>n</i></sub>) = μ, <i>V</i>(<i>M</i><sub><i>n</i></sub>) = <i>V</i>/<i>n</i>, σ(<i>M</i><sub><i>n</i></sub>) = σ/√<i>n</i>.</li></ul>
<p>La moyenne d'un échantillon vise la bonne valeur μ, et sa dispersion fond comme 1/√<i>n</i> : quadrupler la taille de l'échantillon divise l'écart type par 2. C'est le facteur 1/√<i>n</i> aperçu par simulation en seconde.</p>
<p><b>À quoi ça sert ?</b> Assurances (somme des sinistres de milliers de clients), sondages, mesures physiques répétées pour réduire l'incertitude.</p>`},
 {t:"Niveau bac",c:"Méthodes",h:`<p><b>Méthode</b> : quand une variable est compliquée, écris-la comme <b>somme de variables simples</b>, puis applique la linéarité (et l'additivité de la variance si les variables proviennent d'épreuves indépendantes).</p>
<div class="ex"><b>Jeu répété.</b> Une partie rapporte un gain <i>G</i> d'espérance −0,5 € et de variance 4. On joue 40 parties indépendantes. Gain total <i>T</i> : <i>E</i>(<i>T</i>) = 40×(−0,5) = −20 €, <i>V</i>(<i>T</i>) = 40×4 = 160, σ(<i>T</i>) = √160 ≈ 12,6 €.</div>
<div class="ex"><b>Échantillon.</b> μ = 10, <i>V</i> = 4, <i>n</i> = 25 : <i>E</i>(<i>S</i><sub>25</sub>) = 250, <i>V</i>(<i>S</i><sub>25</sub>) = 100, σ(<i>S</i><sub>25</sub>) = 10 ; <i>V</i>(<i>M</i><sub>25</sub>) = 0,16, σ(<i>M</i><sub>25</sub>) = 0,4.</div>
<p><b>Pièges fréquents</b> :</p>
<ul><li><i>V</i>(<i>X</i> − <i>Y</i>) = <i>V</i>(<i>X</i>) + <i>V</i>(<i>Y</i>) pour des variables indépendantes (car <i>V</i>(−<i>Y</i>) = (−1)²<i>V</i>(<i>Y</i>)) : les dispersions ne se compensent pas.</li>
<li><i>V</i>(2<i>X</i>) = 4<i>V</i>(<i>X</i>), mais <i>V</i>(<i>X</i><sub>1</sub> + <i>X</i><sub>2</sub>) = 2<i>V</i>(<i>X</i>) : doubler une même mise n'est pas jouer deux parties indépendantes.</li>
<li>Les écarts types ne s'additionnent pas : ce sont les variances.</li>
<li>L'additivité de la variance exige l'indépendance ; la linéarité de l'espérance, non.</li></ul>
<p>À très bientôt pour la lettre suivante.</p>`}],
 retiens:"E(X+Y) = E(X) + E(Y) toujours ; V(X+Y) = V(X) + V(Y) si indépendantes ; V(aX) = a²V(X). Échantillon de taille n : E(Mₙ) = μ, σ(Mₙ) = σ/√n. Binomiale : somme de n Bernoulli, d'où np et np(1−p).",
 ex:[
 [1,"E(X) = 3 et E(Y) = 5. E(X + Y) vaut :","8",["15","4","on ne peut pas savoir sans indépendance"],"La linéarité de l'espérance est toujours vraie.",{pieges:{"on ne peut pas savoir sans indépendance":"L'indépendance n'est utile que pour la variance, pas pour l'espérance."}}],
 [1,"E(X) = 3. E(2X) vaut :","6",["9","5","12"],"E(aX) = aE(X) = 6.",{}],
 [1,"V(X) = 2. V(3X) vaut :","18",["6","12","9"],"V(aX) = a²V(X) = 9×2 = 18.",{pieges:{"6":"Le facteur sort au carré : 3² = 9, pas 3."}}],
 [1,"X, Y indépendantes, V(X) = 2, V(Y) = 3. V(X + Y) :","5",["6","1","√5"],"Additivité de la variance pour des variables indépendantes.",{}],
 [1,"Espérance de la somme de deux dés équilibrés :","7",["3,5","12","6"],"3,5 + 3,5 = 7.",{pieges:{"3,5":"C'est l'espérance d'UN dé ; avec deux dés on additionne."}}],
 [1,"Pour écrire V(X + Y) = V(X) + V(Y), il faut que X et Y soient :","indépendantes",["de même loi","d'espérance nulle","positives"],"C'est l'hypothèse de l'additivité de la variance.",{}],
 [2,"X, Y indépendantes, V(X) = 2, V(Y) = 3. V(X − Y) vaut :","5",["−1","1","6"],"V(−Y) = (−1)²V(Y) = V(Y), donc V(X − Y) = 5.",{pieges:{"−1":"Une variance n'est jamais négative : V(−Y) = V(Y).","1":"Le signe moins disparaît au carré : on ajoute les variances."}}],
 [2,"Le nombre de succès d'un schéma de Bernoulli s'écrit comme :","une somme de n variables de Bernoulli",["un produit de n variables de Bernoulli","n fois une variable de Bernoulli","la moyenne de n variables de Bernoulli"],"X = X₁ + … + Xₙ, chaque Xᵢ valant 1 en cas de succès.",{pieges:{"n fois une variable de Bernoulli":"nX₁ vaudrait 0 ou n ; il faut n variables différentes, une par épreuve."}}],
 [2,"Variance d'une variable de Bernoulli de paramètre p :","p(1 − p)",["p","p²","1 − p"],"E(X²) − E(X)² = p − p².",{}],
 [2,"Échantillon de taille 25, μ = 10, V = 4. E(S₂₅) :","250",["10","100","40"],"nμ = 25×10 = 250.",{}],
 [2,"Échantillon de taille 25, V = 4. Écart type de M₂₅ :","0,4",["0,16","2","0,08"],"σ/√n = 2/5 = 0,4.",{pieges:{"0,16":"0,16 = V/n est la variance ; l'écart type est sa racine."}}],
 [2,"Variance du résultat d'un dé équilibré :","35/12",["3,5","91/6","35/6"],"E(X²) − E(X)² = 91/6 − 49/4 = 35/12.",{pieges:{"91/6":"C'est E(X²) : il faut retrancher E(X)².","35/6":"35/6 est la variance de la somme de DEUX dés."}}],
 [3,"Gain par partie d'espérance −0,5 €, 40 parties indépendantes. Espérance du gain total :","−20 €",["−0,5 €","20 €","−0,0125 €"],"40×(−0,5) = −20.",{}],
 [3,"Pour diviser par 2 l'écart type de la moyenne Mₙ, il faut multiplier n par :","4",["2","√2","8"],"σ/√n : diviser par 2 demande √n doublé, donc n × 4.",{pieges:{"2":"σ(Mₙ) varie en 1/√n : doubler n ne divise l'écart type que par √2."}}],
 [3,"X₁, X₂ indépendantes de même loi, V(X₁) = 3. Comparer V(2X₁) et V(X₁ + X₂) :","12 et 6",["6 et 6","12 et 12","6 et 12"],"V(2X₁) = 4×3 ; V(X₁ + X₂) = 3 + 3.",{pieges:{"6 et 6":"V(2X₁) = 2²V(X₁) = 12 : une même variable doublée disperse plus que deux variables indépendantes."}}],
 [3,"σ(X) = 3 et σ(Y) = 4, X et Y indépendantes. σ(X + Y) vaut :","5",["7","25","12"],"V = 9 + 16 = 25, σ = 5.",{pieges:{"7":"Les écarts types ne s'additionnent pas : ce sont les variances qui s'additionnent."}}],
 [3,"Gain total T sur 40 parties indépendantes, chaque gain de variance 4. V(T) :","160",["4","10","6400"],"Additivité : 40×4 = 160.",{pieges:{"6400":"40²×4 serait V(40G), une seule partie à mise multipliée par 40, pas 40 parties indépendantes."}}]
 ],
 idees:[["l'esperance d'une somme est la somme des esperances, toujours","esperance+somme"],["la variance d'une somme est la somme des variances si les variables sont independantes","variance+independant"],["v de a x egale a au carre fois v de x","carre"],["l'ecart type de la moyenne d'un echantillon est sigma sur racine de n","racine+n"]]
},
/* ===================== 8. CONCENTRATION ET LOI DES GRANDS NOMBRES ===================== */
{id:"tmb-concentration",niveau:"Terminale",dom:"Probabilités",icone:"📊",titre:"Bienaymé-Tchebychev et loi des grands nombres",
 cles:["inégalité de bienaymé-tchebychev","bienaymé","tchebychev","inégalité de concentration","loi des grands nombres","p(|x-μ|≥δ)","v(x)/δ²","v/(nδ²)","écart à l'espérance","dispersion","écart type","moyenne d'un échantillon","taille d'échantillon","précision","risque","fréquence","probabilité","estimation","sondage","théorème d'or"],
 accroche:"Pourquoi un sondage sur 2 000 personnes renseigne-t-il sur des millions ? Parce que la moyenne d'un grand échantillon s'éloigne rarement de la vraie valeur. Deux mathématiciens du XIXe siècle ont chiffré ce « rarement ».",
 etages:[
 {t:"L'essentiel",c:"Cours",h:`<p>Chère lectrice, pourquoi la fréquence de « pile » finit-elle par se rapprocher de 0,5 quand on lance une pièce des milliers de fois ? On le sent ; il faut le démontrer. L'outil est une inégalité qui borne les grands écarts.</p>
<p><b>Inégalité de Bienaymé-Tchebychev</b> : si <i>X</i> a pour espérance μ et pour variance <i>V</i>, alors pour tout réel δ &gt; 0 :</p>
<p style="text-align:center"><i>P</i>(|<i>X</i> − μ| ≥ δ) ≤ <i>V</i>/δ²</p>
<p>En prenant δ = <i>k</i>σ : <i>P</i>(|<i>X</i> − μ| ≥ <i>k</i>σ) ≤ 1/<i>k</i>². L'écart type σ est l'unité naturelle des écarts : un écart de l'ordre de σ est banal, un écart de plusieurs σ devient improbable. Au moins 75 % des valeurs (en probabilité) sont à moins de 2σ de μ, au moins 8/9 à moins de 3σ.</p>
<svg viewBox="0 0 280 80" width="100%" style="max-height:120px" role="img"><title>Intervalle ouvert de centre mu et de rayon delta ; la probabilité de tomber hors de cet intervalle est au plus V divisé par delta au carré</title>
<path d="M10 40 L270 40" stroke="currentColor"/>
<path d="M80 40 L200 40" stroke="currentColor" stroke-width="4" stroke-opacity="0.35"/>
<g stroke="currentColor"><path d="M80 32 L80 48 M200 32 L200 48 M140 35 L140 45"/><path d="M10 40 L80 40 M200 40 L270 40" stroke-width="3" stroke-dasharray="3 3"/></g>
<g font-family="sans-serif" font-size="11" fill="currentColor" text-anchor="middle"><text x="140" y="62">μ</text><text x="80" y="62">μ − δ</text><text x="200" y="62">μ + δ</text><text x="40" y="24">écart ≥ δ</text><text x="240" y="24">écart ≥ δ</text><text x="140" y="24">probabilité ≥ 1 − V/δ²</text></g></svg>
<div class="ex"><i>X</i> d'espérance 50 et de variance 25, δ = 10 : <i>P</i>(|<i>X</i> − 50| ≥ 10) ≤ 25/100 = 0,25, donc <i>P</i>(40 &lt; <i>X</i> &lt; 60) ≥ 0,75.</div>`},
 {t:"Approfondir",c:"Cours",h:`<p><b>Inégalité de concentration</b>. Soit <i>M</i><sub><i>n</i></sub> la moyenne d'un échantillon de taille <i>n</i> d'une variable d'espérance μ et de variance <i>V</i>. On sait que <i>E</i>(<i>M</i><sub><i>n</i></sub>) = μ et <i>V</i>(<i>M</i><sub><i>n</i></sub>) = <i>V</i>/<i>n</i> (voir la lettre sur les sommes de variables aléatoires). Bienaymé-Tchebychev appliquée à <i>M</i><sub><i>n</i></sub> donne, pour tout δ &gt; 0 :</p>
<p style="text-align:center"><i>P</i>(|<i>M</i><sub><i>n</i></sub> − μ| ≥ δ) ≤ <i>V</i>/(<i>n</i>δ²)</p>
<p><b>Loi des grands nombres</b> : pour tout δ &gt; 0, <i>P</i>(|<i>M</i><sub><i>n</i></sub> − μ| ≥ δ) tend vers 0 quand <i>n</i> tend vers +∞. En effet, ce nombre est compris entre 0 et <i>V</i>/(<i>n</i>δ²), qui tend vers 0. Pour une épreuve de Bernoulli, <i>M</i><sub><i>n</i></sub> est la <b>fréquence</b> des succès et μ = <i>p</i> : la fréquence se concentre autour de la probabilité.</p>
<p><b>Histoire</b> : Jacques Bernoulli établit une première loi des grands nombres, son « théorème d'or », dans l'<i>Ars Conjectandi</i> (1713). Le Français Bienaymé (en 1853) puis le Russe Tchebychev (en 1867) démontrent l'inégalité qui porte leurs noms, ouvrant une preuve bien plus simple.</p>
<p><b>Lucidité</b> : l'inégalité vaut pour <b>toutes</b> les lois, et c'est pourquoi elle est souvent loin d'être optimale. Elle borne un écart d'au moins 2σ par 1/4, alors que les simulations donnent souvent moins de 0,05. Et si <i>V</i>/δ² ≥ 1, elle n'apprend rien.</p>
<p><b>À quoi ça sert ?</b> Elle justifie les sondages, les assurances, les simulations : la moyenne observée sur beaucoup de cas fiables approche la vraie moyenne.</p>`},
 {t:"Niveau bac",c:"Méthodes",h:`<p><b>Capacité attendue : choisir une taille d'échantillon</b> pour une précision δ et un risque α.</p>
<div class="ex">On lance une pièce équilibrée <i>n</i> fois ; <i>M</i><sub><i>n</i></sub> est la fréquence de pile, μ = 0,5, <i>V</i> = 0,5×0,5 = 0,25. On veut <i>P</i>(|<i>M</i><sub><i>n</i></sub> − 0,5| ≥ 0,05) ≤ 0,05.<br>Il <b>suffit</b> que 0,25/(<i>n</i>×0,05²) ≤ 0,05, soit 100/<i>n</i> ≤ 0,05, donc <i>n</i> ≥ 2 000.</div>
<p>Rédige « il suffit que » : c'est une <b>condition suffisante</b>. Un <i>n</i> plus petit peut convenir en réalité, l'inégalité ne permet simplement pas de le garantir.</p>
<p><b>Forme complémentaire</b> : <i>P</i>(|<i>X</i> − μ| &lt; δ) ≥ 1 − <i>V</i>/δ². Attention aux inégalités strictes : le contraire de |<i>X</i> − μ| ≥ δ est |<i>X</i> − μ| &lt; δ, soit μ − δ &lt; <i>X</i> &lt; μ + δ.</p>
<div class="ex"><i>X</i> ~ ℬ(100 ; 0,5) : μ = 50, <i>V</i> = 25. <i>P</i>(40 &lt; <i>X</i> &lt; 60) ≥ 1 − 25/100 = 0,75.</div>
<p><b>Étapes</b> : 1. identifier μ et <i>V</i> (de <i>X</i> ou de la loi de l'échantillon) ; 2. écrire l'événement sous la forme |… − μ| ≥ δ ; 3. appliquer l'inégalité ; 4. conclure dans le contexte.</p>
<p><b>Algorithme</b> (programme) : simuler <i>N</i> échantillons de taille <i>n</i>, calculer l'écart type des moyennes obtenues et le comparer à σ/√<i>n</i>.</p>
<p>À très bientôt pour la lettre suivante.</p>`}],
 retiens:"Bienaymé-Tchebychev : P(|X − μ| ≥ δ) ≤ V/δ². Pour la moyenne d'un échantillon : P(|Mₙ − μ| ≥ δ) ≤ V/(nδ²), qui tend vers 0 : c'est la loi des grands nombres. Utile pour trouver une taille n suffisante.",
 ex:[
 [1,"μ = 50, V = 25, δ = 10. Majorant de P(|X − 50| ≥ 10) donné par Bienaymé-Tchebychev :","0,25",["2,5","0,5","0,75"],"V/δ² = 25/100 = 0,25.",{pieges:{"2,5":"Tu as divisé par δ au lieu de δ² : 25/10."}}],
 [1,"Bienaymé-Tchebychev avec δ = 2σ donne P(|X − μ| ≥ 2σ) ≤","1/4",["1/2","0,05","1/16"],"1/k² avec k = 2.",{pieges:{"0,05":"0,05 est une valeur souvent observée par simulation, pas ce que garantit l'inégalité.","1/2":"Le majorant est 1/k², pas 1/k."}}],
 [1,"Avec δ = 3σ, le majorant vaut :","1/9",["1/3","1/6","0,003"],"1/3² = 1/9.",{}],
 [1,"μ = 50, V = 25. Minorant de P(40 < X < 60) :","0,75",["0,25","1","0,5"],"1 − 25/100 = 0,75.",{pieges:{"0,25":"0,25 majore la probabilité de l'écart ; l'événement contraire a une probabilité d'au moins 0,75."}}],
 [1,"L'inégalité de Bienaymé-Tchebychev majore :","la probabilité d'un écart à l'espérance d'au moins δ",["l'espérance de X","la variance de X","la probabilité que X soit égal à μ"],"P(|X − μ| ≥ δ) ≤ V/δ².",{}],
 [2,"V = 4, n = 100, δ = 0,5. Majorant de P(|Mₙ − μ| ≥ 0,5) :","0,16",["16","0,04","0,08"],"4/(100×0,25) = 0,16.",{pieges:{"0,08":"δ = 0,5 doit être élevé au carré : 0,25, pas 0,5."}}],
 [2,"La loi des grands nombres dit que, pour tout δ > 0, P(|Mₙ − μ| ≥ δ) :","tend vers 0 quand n tend vers +∞",["vaut 0 dès que n ≥ 100","tend vers 1","est égale à V/(nδ²)"],"Car elle est comprise entre 0 et V/(nδ²) → 0.",{pieges:{"est égale à V/(nδ²)":"V/(nδ²) est seulement un majorant."}}],
 [2,"V = 9, δ = 2. Que donne Bienaymé-Tchebychev pour P(|X − μ| ≥ 2) ?","aucune information utile",["une probabilité d'au plus 2,25","une probabilité d'au plus 0,44","une probabilité nulle"],"9/4 = 2,25 ≥ 1 : majorer une probabilité par plus de 1 n'apprend rien.",{pieges:{"une probabilité d'au plus 2,25":"Une probabilité vaut toujours au plus 1 ; ce majorant est inutile."}}],
 [2,"L'inégalité de Tchebychev a été démontrée par Tchebychev en :","1867",["1713","1654","1953"],"Bienaymé en 1853, Tchebychev en 1867.",{}],
 [2,"Pour une suite d'épreuves de Bernoulli, la moyenne Mₙ est :","la fréquence des succès",["le nombre de succès","la probabilité p","l'écart type"],"Mₙ = (nombre de succès)/n.",{}],
 [2,"Pourquoi Bienaymé-Tchebychev est-elle souvent peu précise ?","elle est valable pour toutes les lois",["elle est fausse pour les grandes valeurs","elle n'utilise pas la variance","elle ne vaut que pour la loi binomiale"],"Son universalité a pour prix des majorants larges.",{}],
 [3,"Pièce équilibrée (V = 0,25). Taille n suffisante pour P(|Mₙ − 0,5| ≥ 0,05) ≤ 0,05 :","n ≥ 2000",["n ≥ 100","n ≥ 200","n ≥ 20000"],"0,25/(0,0025n) = 100/n ≤ 0,05 ⇔ n ≥ 2 000.",{pieges:{"n ≥ 100":"Tu as trouvé 100/n sans imposer 100/n ≤ 0,05."}}],
 [3,"p = 0,2 (V = 0,16), précision 0,01, risque 0,1. Taille suffisante :","n ≥ 16000",["n ≥ 1600","n ≥ 160","n ≥ 160000"],"0,16/(n×0,0001) = 1 600/n ≤ 0,1 ⇔ n ≥ 16 000.",{}],
 [3,"X ~ ℬ(100 ; 0,5). Minorant de P(40 < X < 60) :","0,75",["0,25","0,95","0,5"],"μ = 50, V = 25, 1 − 25/10² = 0,75.",{}],
 [3,"Le contraire de |X − μ| ≥ δ est :","μ − δ < X < μ + δ",["μ − δ ≤ X ≤ μ + δ","X ≥ μ + δ","X < μ − δ"],"|X − μ| < δ, avec inégalités strictes.",{pieges:{"μ − δ ≤ X ≤ μ + δ":"Les bornes μ ± δ font partie de l'événement |X − μ| ≥ δ : elles sont exclues de son contraire."}}],
 [3,"Trouvé n ≥ 2000 par Bienaymé-Tchebychev. On peut dire que :","n = 2000 suffit, un n plus petit convient peut-être",["n doit valoir exactement 2000","tout n < 2000 ne convient pas","la précision est atteinte à coup sûr"],"L'inégalité donne une condition suffisante, pas nécessaire.",{pieges:{"tout n < 2000 ne convient pas":"L'inégalité est un majorant : elle ne prouve pas qu'un n plus petit échoue."}}]
 ],
 idees:[["l'inegalite de bienayme tchebychev majore la probabilite d'un ecart par la variance sur delta au carre","variance+delta|carre"],["un ecart de plusieurs ecarts types devient improbable","ecart type|sigma+improbable|rare"],["la moyenne d'un echantillon se concentre autour de l'esperance, c'est la loi des grands nombres","grands nombres|moyenne+esperance"],["on s'en sert pour trouver une taille d'echantillon suffisante","taille+echantillon"]]
}
];

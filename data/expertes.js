/* Parcours optionnel « Vers Maths expertes » — préparation à l'option Mathématiques expertes de Terminale.
   Référence : programme de l'option Mathématiques expertes, BO spécial n° 8 du 25 juillet 2019
   (programmes de Terminale appelés à être renouvelés à la rentrée 2027 : seules les notions centrales et stables sont traitées).
   Prérequis : Première spécialité mathématiques. Les notions de Terminale utilisées sont rappelées. */
window.CIRE=window.CIRE||{};
window.CIRE.mx=[
{id:"mx-recurrence", dom:"Raisonner", icone:"🁢", titre:"Le raisonnement par récurrence",
 cles:["récurrence","raisonnement par récurrence","initialisation","hérédité","conclusion","pour tout entier naturel","p(n)","p(n+1)","hypothèse de récurrence","dominos","somme des entiers","n(n+1)/2","inégalité de bernoulli","divisible","suite définie par récurrence","démontrer que pour tout n","conjecture","rang n0"],
 accroche:"Une file de dominos : si le premier tombe et si chacun fait tomber le suivant, tous tombent. Voilà, en une image, une méthode qui démontre une infinité de choses en deux étapes.",
 etages:[
  {t:"Premiers pas",c:"Option",h:`<p>Chère lectrice, pourquoi peut-on être sûr qu'une formule est vraie pour <i>tous</i> les entiers, alors qu'on ne pourra jamais tous les essayer ? Vérifier 1, 2, 3… jusqu'à un million ne prouve rien pour le million-et-un.</p>
<p>Le raisonnement par récurrence répond à cette question. Il est au programme de la spécialité de Terminale, et l'option Maths expertes l'utilise sans cesse : autant le maîtriser dès maintenant.</p>
<p>On note P(<i>n</i>) une propriété qui dépend d'un entier <i>n</i>. On montre deux choses :</p>
<ol><li><b>Initialisation</b> : P(<i>n</i><sub>0</sub>) est vraie (le premier domino tombe).</li>
<li><b>Hérédité</b> : pour un entier <i>n</i> ≥ <i>n</i><sub>0</sub> quelconque, <i>si</i> P(<i>n</i>) est vraie, <i>alors</i> P(<i>n</i>+1) est vraie (chaque domino fait tomber le suivant).</li></ol>
<p><b>Conclusion</b> : P(<i>n</i>) est vraie pour tout entier <i>n</i> ≥ <i>n</i><sub>0</sub>.</p>
<svg viewBox="0 0 300 110" width="100%" style="max-height:200px" role="img"><title>Dominos : le premier est poussé, chacun fait tomber le suivant</title>
<line x1="5" y1="95" x2="295" y2="95" stroke="currentColor"/>
<g fill="none" stroke="currentColor" stroke-width="2">
<rect x="20" y="45" width="12" height="50" transform="rotate(40 32 95)"/>
<rect x="60" y="45" width="12" height="50" transform="rotate(25 72 95)"/>
<rect x="100" y="45" width="12" height="50"/><rect x="140" y="45" width="12" height="50"/>
<rect x="180" y="45" width="12" height="50"/><rect x="220" y="45" width="12" height="50"/></g>
<text x="250" y="75" font-size="16" fill="currentColor">…</text>
<text x="8" y="20" font-size="11" fill="currentColor">P(n₀) : le 1er tombe</text>
<text x="140" y="20" font-size="11" fill="currentColor">P(n) ⇒ P(n+1)</text></svg>
<div class="ex">Montrons 1 + 2 + … + <i>n</i> = <i>n</i>(<i>n</i>+1)/2 pour <i>n</i> ≥ 1. Initialisation : 1 = 1×2/2. Hérédité : si la formule vaut au rang <i>n</i>, alors 1 + … + <i>n</i> + (<i>n</i>+1) = <i>n</i>(<i>n</i>+1)/2 + (<i>n</i>+1) = (<i>n</i>+1)(<i>n</i>+2)/2, la formule au rang <i>n</i>+1.</div>`},
  {t:"Approfondir",c:"Option",h:`<p>L'hérédité est une <b>implication</b> : on ne sait pas que P(<i>n</i>) est vraie, on le <i>suppose</i> (c'est l'hypothèse de récurrence) et on en déduit P(<i>n</i>+1). L'erreur classique est d'écrire « P(<i>n</i>+1) est vraie » sans s'être appuyé sur P(<i>n</i>).</p>
<p>Les deux étapes sont indispensables. La propriété « 10<sup><i>n</i></sup> + 1 est divisible par 9 » est héréditaire, car 10<sup><i>n</i>+1</sup> + 1 = 10(10<sup><i>n</i></sup> + 1) − 9. Pourtant elle est fausse pour tout <i>n</i> : 10<sup>0</sup> + 1 = 2. Sans premier domino, rien ne tombe.</p>
<div class="ex"><b>Une inégalité (Bernoulli).</b> Pour <i>x</i> ≥ 0 et tout <i>n</i> ∈ ℕ : (1 + <i>x</i>)<sup><i>n</i></sup> ≥ 1 + <i>nx</i>.<br>Initialisation : (1 + <i>x</i>)<sup>0</sup> = 1 ≥ 1.<br>Hérédité : si (1 + <i>x</i>)<sup><i>n</i></sup> ≥ 1 + <i>nx</i>, on multiplie par 1 + <i>x</i> > 0 : (1 + <i>x</i>)<sup><i>n</i>+1</sup> ≥ (1 + <i>nx</i>)(1 + <i>x</i>) = 1 + (<i>n</i>+1)<i>x</i> + <i>nx</i><sup>2</sup> ≥ 1 + (<i>n</i>+1)<i>x</i>.</div>
<div class="ex"><b>Une suite.</b> <i>u</i><sub>0</sub> = 1 et <i>u</i><sub><i>n</i>+1</sub> = 2<i>u</i><sub><i>n</i></sub> + 1. On calcule 1, 3, 7, 15 : on conjecture <i>u</i><sub><i>n</i></sub> = 2<sup><i>n</i>+1</sup> − 1. Hérédité : 2(2<sup><i>n</i>+1</sup> − 1) + 1 = 2<sup><i>n</i>+2</sup> − 1.</div>
<p>On choisit le rang de départ <i>n</i><sub>0</sub> selon la propriété : 2<sup><i>n</i></sup> > <i>n</i><sup>2</sup> est fausse pour <i>n</i> = 2, 3, 4, mais vraie à partir de 5.</p>`},
  {t:"Défi expert",c:"Option",h:`<p>Une rédaction attendue tient en quatre blocs : énoncé de P(<i>n</i>), initialisation, hérédité (« Supposons P(<i>n</i>) vraie pour un entier <i>n</i> ≥ <i>n</i><sub>0</sub> fixé… »), conclusion citant les deux étapes.</p>
<div class="ex"><b>Divisibilité.</b> Montrer que 3 divise 4<sup><i>n</i></sup> − 1. Initialisation : 4<sup>0</sup> − 1 = 0, divisible par 3. Hérédité : 4<sup><i>n</i>+1</sup> − 1 = 4(4<sup><i>n</i></sup> − 1) + 3. Si 3 divise 4<sup><i>n</i></sup> − 1, il divise la somme.</div>
<div class="ex"><b>Majorer une suite.</b> <i>u</i><sub>0</sub> = 0, <i>u</i><sub><i>n</i>+1</sub> = 0,5<i>u</i><sub><i>n</i></sub> + 1. Si <i>u</i><sub><i>n</i></sub> ≤ 2, alors 0,5<i>u</i><sub><i>n</i></sub> + 1 ≤ 0,5×2 + 1 = 2. Donc <i>u</i><sub><i>n</i></sub> ≤ 2 pour tout <i>n</i>.</div>
<p>Astuce : dans l'hérédité, écris d'abord ce que tu veux obtenir au rang <i>n</i>+1, puis cherche à faire apparaître l'expression du rang <i>n</i> (factoriser, ajouter et retrancher le même terme).</p>
<p><b>À quoi ça sert ?</b> Prouver qu'un algorithme se termine et donne le bon résultat, établir des formules de sommes, et presque toute l'arithmétique de l'option. À très bientôt pour la lettre suivante.</p>`}],
 retiens:"Une récurrence = initialisation (P(n₀) vraie) + hérédité (P(n) ⇒ P(n+1) pour tout n ≥ n₀). Les deux sont indispensables ; quelques cas vérifiés ne prouvent rien.",
 ex:[
  [1,"Dans une récurrence, l'étape où l'on vérifie P(n<sub>0</sub>) s'appelle :","l'initialisation",["l'hérédité","la conclusion","la contraposée"],"On vérifie d'abord le premier rang : c'est l'initialisation.",{pieges:{"l'hérédité":"L'hérédité est le passage de n à n+1, pas la vérification du premier rang."}}],
  [1,"L'hérédité consiste à montrer :","si P(n) est vraie, alors P(n+1) l'est",["P(n+1) est vraie pour tout n","P(n) est vraie pour n = 0","si P(n+1) est vraie, alors P(n) l'est"],"C'est une implication du rang n vers le rang n+1.",{pieges:{"si P(n+1) est vraie, alors P(n) l'est":"Sens inversé : il faut aller de n vers n+1, comme le domino qui fait tomber le suivant."}}],
  [1,"Combien vaut 1 + 2 + … + 10 ?","55",["100","45","110"],"10 × 11 / 2 = 55.",{pieges:{"110":"Tu as oublié de diviser n(n+1) par 2."}}],
  [1,"On admet 1 + 3 + 5 + … + (2n − 1) = n². Combien vaut 1 + 3 + 5 + 7 + 9 ?","25",["24","30","36"],"Il y a 5 termes, donc 5² = 25."],
  [1,"Dans l'image des dominos, l'hérédité correspond à :","chaque domino qui tombe fait tomber le suivant",["le premier domino tombe","tous tombent en même temps","le dernier domino tombe"],"L'initialisation pousse le premier, l'hérédité assure la transmission.",{pieges:{"le premier domino tombe":"Ça, c'est l'initialisation."}}],
  [2,"Avec S(n) = 1 + 2 + … + n, on a S(n+1) = S(n) + …","n + 1",["n","n + 2","2n + 1"],"On ajoute le terme suivant, n + 1."],
  [2,"u<sub>0</sub> = 1 et u<sub>n+1</sub> = 2u<sub>n</sub> + 1. Que vaut u<sub>3</sub> ?","15",["7","16","31"],"u₁ = 3, u₂ = 7, u₃ = 15 = 2⁴ − 1.",{pieges:{"7":"7 est u₂ : compte bien les rangs à partir de u₀."}}],
  [2,"Pour x ≥ 0 et n ∈ ℕ, l'inégalité de Bernoulli s'écrit :","(1 + x)ⁿ ≥ 1 + nx",["(1 + x)ⁿ ≤ 1 + nx","(1 + x)ⁿ ≥ n + x","(1 + x)ⁿ = 1 + nx"],"Elle se démontre par récurrence en multipliant par 1 + x > 0."],
  [2,"Pour prouver 2ⁿ > n² pour tout n ≥ 5, on initialise à :","n = 5",["n = 0","n = 1","n = 4"],"2⁵ = 32 > 25 = 5².",{pieges:{"n = 4":"2⁴ = 16 n'est pas strictement supérieur à 4² = 16.","n = 0":"L'énoncé porte sur n ≥ 5 : on initialise au rang de départ annoncé."}}],
  [2,"Dans l'hérédité, P(n) est :","une hypothèse que l'on suppose vraie",["un résultat déjà démontré pour tout n","ce qu'on veut démontrer","toujours fausse"],"On suppose P(n) pour un n fixé et on en déduit P(n+1)."],
  [3,"« 10ⁿ + 1 est divisible par 9 » est héréditaire. Que conclure ?","elle est fausse pour tout n",["elle est vraie pour tout n","elle est vraie à partir de n = 1","elle est vraie pour n pair"],"10ⁿ + 1 a toujours pour reste 2 modulo 9 : l'initialisation échoue toujours.",{pieges:{"elle est vraie pour tout n":"L'hérédité seule ne suffit pas : il faut un premier rang vrai."}}],
  [3,"Pour montrer que 3 divise 4ⁿ − 1 : 4ⁿ⁺¹ − 1 = 4(4ⁿ − 1) + …","3",["1","4","−3"],"4 × 4ⁿ − 4 + 3 = 4ⁿ⁺¹ − 1."],
  [3,"Sachant 1² + … + n² = n(n+1)(2n+1)/6, calcule 1² + 2² + 3² + 4².","30",["20","36","100"],"4 × 5 × 9 / 6 = 30 ; et 1 + 4 + 9 + 16 = 30.",{pieges:{"100":"100 = (1+2+3+4)² : la somme des carrés n'est pas le carré de la somme."}}],
  [3,"u<sub>n+1</sub> = 0,5u<sub>n</sub> + 1. Si u<sub>n</sub> ≤ 2, alors u<sub>n+1</sub> ≤ …","2",["1","3","2,5"],"0,5 × 2 + 1 = 2 : la majoration se transmet."],
  [3,"Quelle conclusion est correctement rédigée ?","P(0) vraie et P héréditaire, donc vraie pour tout n",["P(n) vraie, donc P(n+1) vraie","P(0), P(1), P(2) vraies, donc vraie pour tout n","P(n+1) vraie, donc vraie pour tout n"],"La conclusion cite les deux étapes.",{pieges:{"P(0), P(1), P(2) vraies, donc vraie pour tout n":"Vérifier quelques cas n'est jamais une preuve."}}],
  [3,"Combien vaut 1 + 2 + 4 + … + 2ⁿ ?","2ⁿ⁺¹ − 1",["2ⁿ − 1","2ⁿ⁺¹","n × 2ⁿ"],"Pour n = 1 : 1 + 2 = 3 = 2² − 1 ; l'hérédité ajoute 2ⁿ⁺¹."]
 ],
 idees:[["une recurrence demande une initialisation et une heredite","initialisation+heredite"],["l'heredite montre que si p(n) est vraie alors p(n+1) est vraie","heredite|suivant+n+1"],["verifier quelques cas ne prouve rien","cas|exemples+preuve|prouve|suffit"],["c'est comme une file de dominos","domino"]]
},

{id:"mx-divisibilite", dom:"Arithmétique", icone:"🕐", titre:"Divisibilité et congruences",
 cles:["divisibilité","divise","multiple","diviseur","division euclidienne","quotient","reste","congruence","congru","modulo","mod","a ≡ b","compatibilité","addition","multiplication","puissance","dernier chiffre","jour de la semaine","clé de contrôle","isbn","code-barres","entiers relatifs","z"],
 accroche:"Si on est lundi, quel jour serons-nous dans 100 jours ? Tu ne comptes pas cent jours : tu comptes par paquets de 7. Tu fais déjà des congruences.",
 etages:[
  {t:"Premiers pas",c:"Option",h:`<p>Chère lectrice, pourquoi une horloge revient-elle à 12 ? Parce qu'elle « oublie » les tours complets. L'arithmétique de l'option Maths expertes part de cette idée : ne garder que le reste.</p>
<p><b>Divisibilité.</b> Dans ℤ (entiers relatifs), on dit que <i>a</i> divise <i>b</i> s'il existe un entier <i>k</i> tel que <i>b</i> = <i>ka</i>. Par exemple 7 divise 91, car 91 = 7 × 13.</p>
<p><b>Division euclidienne.</b> Pour <i>a</i> ∈ ℤ et <i>b</i> entier ≥ 1, il existe un unique couple (<i>q</i> ; <i>r</i>) tel que <i>a</i> = <i>bq</i> + <i>r</i> avec 0 ≤ <i>r</i> < <i>b</i>. Le reste est toujours positif ou nul : −17 = 5 × (−4) + 3, le reste vaut 3.</p>
<p><b>Congruence.</b> <i>a</i> ≡ <i>b</i> (mod <i>n</i>) signifie que <i>n</i> divise <i>a</i> − <i>b</i> ; autrement dit, <i>a</i> et <i>b</i> ont le même reste dans la division par <i>n</i>. Sur l'horloge, 15 ≡ 3 (mod 12).</p>
<svg viewBox="0 0 200 200" width="100%" style="max-height:220px" role="img"><title>Horloge modulo 12 : 15 heures et 3 heures tombent au même endroit</title>
<circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" stroke-width="2"/>
<g font-size="13" fill="currentColor" text-anchor="middle"><text x="100" y="35">0 (12)</text><text x="168" y="105">3 ≡ 15</text><text x="100" y="178">6</text><text x="35" y="105">9</text></g>
<line x1="100" y1="100" x2="150" y2="100" stroke="currentColor" stroke-width="3"/>
<circle cx="100" cy="100" r="3" fill="currentColor"/></svg>
<div class="ex">38 = 7 × 5 + 3, donc 38 ≡ 3 (mod 7).</div>`},
  {t:"Approfondir",c:"Option",h:`<p>La force des congruences, c'est leur <b>compatibilité</b> avec les opérations. Si <i>a</i> ≡ <i>b</i> et <i>c</i> ≡ <i>d</i> (mod <i>n</i>), alors :</p>
<ul><li><i>a</i> + <i>c</i> ≡ <i>b</i> + <i>d</i> et <i>ac</i> ≡ <i>bd</i> (mod <i>n</i>) ;</li><li><i>a</i><sup><i>k</i></sup> ≡ <i>b</i><sup><i>k</i></sup> (mod <i>n</i>) pour tout entier naturel <i>k</i> (par récurrence).</li></ul>
<p>On peut donc remplacer un grand nombre par un petit représentant avant de calculer.</p>
<div class="ex">Reste de 2<sup>100</sup> par 3 : 2 ≡ −1 (mod 3), donc 2<sup>100</sup> ≡ (−1)<sup>100</sup> = 1. Le reste vaut 1.</div>
<div class="ex">Lundi + 100 jours : 100 = 7 × 14 + 2, donc 100 ≡ 2 (mod 7) : on sera mercredi.</div>
<p>Attention : on ne peut pas « simplifier » librement. 2 × 3 ≡ 2 × 0 (mod 6), mais 3 n'est pas congru à 0 modulo 6.</p>
<p>Propriété utile : si <i>d</i> divise <i>a</i> et <i>b</i>, alors <i>d</i> divise toute combinaison <i>au</i> + <i>bv</i> (<i>u</i>, <i>v</i> entiers), par exemple 3<i>a</i> − 2<i>b</i>.</p>`},
  {t:"Défi expert",c:"Option",h:`<p><b>Méthode du tableau de restes.</b> Pour étudier <i>n</i><sup>2</sup> modulo 4, on teste les 4 restes possibles de <i>n</i> : 0, 1, 2, 3 donnent des carrés 0, 1, 4 ≡ 0, 9 ≡ 1. Un carré vaut donc 0 ou 1 modulo 4 : aucun entier de la forme 4<i>k</i> + 3 n'est un carré.</p>
<div class="ex"><b>Cycle des puissances.</b> Dernier chiffre de 3<sup>2026</sup> : modulo 10, les puissances de 3 valent 3, 9, 7, 1, puis recommencent (cycle de longueur 4). 2026 = 4 × 506 + 2, donc 3<sup>2026</sup> ≡ 3<sup>2</sup> = 9 (mod 10).</div>
<div class="ex"><b>Factoriser.</b> <i>n</i><sup>3</sup> − <i>n</i> = (<i>n</i> − 1)<i>n</i>(<i>n</i> + 1), produit de trois entiers consécutifs : il est divisible par 2 et par 3, donc par 6.</div>
<p><b>À quoi ça sert ?</b> Aux clés de contrôle. Sur un code-barres EAN-13 (celui des produits du commerce, et des livres avec l'ISBN-13), on multiplie les chiffres alternativement par 1 et par 3 : la somme totale, clé comprise, doit être divisible par 10. Une faute de frappe sur un chiffre est ainsi détectée. Les congruences servent aussi au calendrier et à la cryptographie. À très bientôt pour la lettre suivante.</p>`}],
 retiens:"a = bq + r avec 0 ≤ r < b. a ≡ b (mod n) ⇔ n divise a − b. Les congruences se conservent par somme, produit et puissance : on remplace un nombre par un petit représentant.",
 ex:[
  [1,"Division euclidienne de 47 par 5 :","47 = 5 × 9 + 2",["47 = 5 × 8 + 7","47 = 5 × 10 − 3","47 = 4 × 10 + 7"],"Le reste doit vérifier 0 ≤ r < 5.",{pieges:{"47 = 5 × 8 + 7":"L'égalité est juste, mais un reste doit être strictement inférieur au diviseur."}}],
  [1,"Reste de la division euclidienne de −17 par 5 :","3",["−2","2","−3"],"−17 = 5 × (−4) + 3.",{pieges:{"−2":"Un reste est toujours positif ou nul : −17 = 5 × (−4) + 3."}}],
  [1,"Lequel de ces nombres divise 91 ?","7",["3","9","11"],"91 = 7 × 13."],
  [1,"38 est congru à quel nombre modulo 7 ?","3",["5","6","1"],"38 = 7 × 5 + 3."],
  [1,"a ≡ b (mod n) signifie :","n divise a − b",["a divise b","a − b divise n","a et b sont divisibles par n"],"C'est la définition : même reste dans la division par n.",{pieges:{"a et b sont divisibles par n":"Il suffit qu'ils aient le même reste, pas qu'il soit nul."}}],
  [1,"10 est congru à quel nombre modulo 9 ?","1",["0","9","2"],"10 = 9 + 1 ; c'est la base de la preuve par 9."],
  [2,"Reste de 2¹⁰⁰ dans la division par 3 :","1",["2","0","100"],"2 ≡ −1 (mod 3), et (−1)¹⁰⁰ = 1.",{pieges:{"2":"Les puissances de 2 alternent 2, 1, 2, 1 modulo 3 : exposant pair, reste 1."}}],
  [2,"Reste de 7¹⁰ dans la division par 6 :","1",["7","0","5"],"7 ≡ 1 (mod 6), donc 7¹⁰ ≡ 1.",{pieges:{"7":"Un reste modulo 6 est entre 0 et 5."}}],
  [2,"Si a ≡ 2 et b ≡ 4 (mod 5), alors ab est congru modulo 5 à :","3",["1","2","4"],"ab ≡ 8 ≡ 3 (mod 5)."],
  [2,"On est lundi. Quel jour sera-t-on dans 100 jours ?","mercredi",["mardi","jeudi","lundi"],"100 ≡ 2 (mod 7) : lundi + 2 jours."],
  [2,"Si d divise a et b, alors d divise :","3a − 2b",["a + 1","ab + 1","a + b + 1"],"d divise toute combinaison au + bv à coefficients entiers."],
  [3,"Dernier chiffre de 3²⁰²⁶ :","9",["3","7","1"],"Cycle 3, 9, 7, 1 de longueur 4 ; 2026 ≡ 2 (mod 4).",{pieges:{"7":"Repère bien la position : reste 2 correspond à 3² = 9."}}],
  [3,"Modulo 4, un carré n² peut valoir :","0 ou 1 seulement",["0, 1, 2 ou 3","1 seulement","0 ou 2"],"Restes de n : 0, 1, 2, 3 → carrés 0, 1, 0, 1."],
  [3,"EAN-13 : poids 1, 3, 1, 3… Les 12 premiers chiffres 978020137962 donnent une somme pondérée 96. La clé vaut :","4",["6","0","96"],"96 + 4 = 100, divisible par 10.",{pieges:{"6":"6 est le reste de 96 ; la clé est ce qu'il faut ajouter pour atteindre un multiple de 10."}}],
  [3,"Pour tout entier n, n³ − n est divisible par :","6",["4","5","9"],"n³ − n = (n−1)n(n+1) : trois consécutifs, donc multiple de 2 et de 3.",{pieges:{"4":"Pour n = 2, n³ − n = 6, non divisible par 4."}}],
  [3,"Combien d'entiers x entre 0 et 20 vérifient x ≡ 3 (mod 4) ?","5",["4","6","3"],"3, 7, 11, 15, 19."]
 ],
 idees:[["dans la division euclidienne le reste est positif et plus petit que le diviseur","reste+positif|inferieur|plus petit"],["a congru a b modulo n veut dire que n divise a moins b","congru|modulo+divise|meme reste"],["on peut remplacer un nombre par son reste dans les sommes produits et puissances","remplacer|reste|representant+puissance|produit"],["les congruences servent aux cles de controle et au calendrier","cle|controle|calendrier|code"]]
},

{id:"mx-pgcd", dom:"Arithmétique", icone:"🧱", titre:"PGCD, Bézout, Gauss et nombres premiers",
 cles:["pgcd","plus grand commun diviseur","ppcm","algorithme d'euclide","euclide","bézout","théorème de bézout","identité de bézout","théorème de gauss","premiers entre eux","nombre premier","décomposition en facteurs premiers","facteurs premiers","petit théorème de fermat","fermat","équation diophantienne","ax + by = c","nombre de diviseurs","crible","infinité de nombres premiers"],
 accroche:"Tu veux carreler un sol de 15 dm sur 6 dm avec les plus grands carreaux carrés possibles, sans découpe. La réponse, 3 dm, est un PGCD, et Euclide savait la trouver il y a plus de deux mille ans.",
 etages:[
  {t:"Premiers pas",c:"Option",h:`<p>Chère lectrice, comment trouver le plus grand diviseur commun de deux nombres sans dresser la liste de tous leurs diviseurs ? Euclide, dans ses <i>Éléments</i> (vers 300 av. J.-C.), a donné une méthode d'une simplicité géniale.</p>
<p>Idée : si <i>a</i> = <i>bq</i> + <i>r</i>, alors un diviseur commun de <i>a</i> et <i>b</i> divise aussi <i>r</i> = <i>a</i> − <i>bq</i>, et réciproquement. Donc <b>PGCD(<i>a</i>, <i>b</i>) = PGCD(<i>b</i>, <i>r</i>)</b>. On recommence avec des nombres plus petits ; le dernier reste non nul est le PGCD.</p>
<div class="ex">PGCD(84, 36) : 84 = 2 × 36 + 12 ; 36 = 3 × 12 + 0. Le PGCD vaut 12.</div>
<p>En image : dans un rectangle 15 × 6, on enlève deux carrés 6 × 6, il reste 3 × 6, qu'on remplit de deux carrés 3 × 3. Le plus petit carré, 3, est le PGCD.</p>
<svg viewBox="0 0 320 140" width="100%" style="max-height:180px" role="img"><title>Rectangle 15 sur 6 découpé en deux carrés de 6 puis deux carrés de 3</title>
<g fill="none" stroke="currentColor" stroke-width="2"><rect x="10" y="10" width="300" height="120"/><line x1="130" y1="10" x2="130" y2="130"/><line x1="250" y1="10" x2="250" y2="130"/><line x1="250" y1="70" x2="310" y2="70"/></g>
<g font-size="14" fill="currentColor" text-anchor="middle"><text x="70" y="75">6</text><text x="190" y="75">6</text><text x="280" y="45">3</text><text x="280" y="105">3</text></g></svg>
<p>Deux entiers sont <b>premiers entre eux</b> si leur PGCD vaut 1 (4 et 9, par exemple, sans être premiers). Un <b>nombre premier</b> a exactement deux diviseurs positifs : 1 et lui-même.</p>`},
  {t:"Approfondir",c:"Option",h:`<p><b>Théorème de Bézout.</b> <i>a</i> et <i>b</i> sont premiers entre eux si et seulement s'il existe des entiers <i>u</i> et <i>v</i> tels que <i>au</i> + <i>bv</i> = 1. On trouve un tel couple en « remontant » l'algorithme d'Euclide. Exemple : 5 × 2 + 3 × (−3) = 1.</p>
<p><b>Théorème de Gauss.</b> Si <i>a</i> divise <i>bc</i> et si <i>a</i> est premier avec <i>b</i>, alors <i>a</i> divise <i>c</i>. Exemple : 7 divise 4<i>n</i> et PGCD(7, 4) = 1, donc 7 divise <i>n</i>. Gauss a fondé l'arithmétique moderne dans ses <i>Disquisitiones arithmeticae</i> (1801), où il introduit la notation des congruences.</p>
<p><b>Nombres premiers.</b> Tout entier ≥ 2 se décompose en produit de nombres premiers, de façon unique à l'ordre près : 360 = 2<sup>3</sup> × 3<sup>2</sup> × 5. Euclide a démontré qu'il y en a une infinité. Pour tester si <i>n</i> est premier, il suffit d'essayer les diviseurs premiers jusqu'à √<i>n</i> : 221 = 13 × 17.</p>
<p>Nombre de diviseurs : 72 = 2<sup>3</sup> × 3<sup>2</sup> a (3 + 1)(2 + 1) = 12 diviseurs positifs.</p>`},
  {t:"Défi expert",c:"Option",h:`<p><b>Petit théorème de Fermat.</b> Si <i>p</i> est premier et <i>a</i> n'est pas divisible par <i>p</i>, alors <i>a</i><sup><i>p</i>−1</sup> ≡ 1 (mod <i>p</i>).</p>
<div class="ex">Reste de 3<sup>100</sup> par 7 : 3<sup>6</sup> ≡ 1 (mod 7) ; 100 = 6 × 16 + 4, donc 3<sup>100</sup> ≡ 3<sup>4</sup> = 81 ≡ 4 (mod 7).</div>
<p><b>Équation <i>ax</i> + <i>by</i> = <i>c</i>.</b> Elle a des solutions entières si et seulement si PGCD(<i>a</i>, <i>b</i>) divise <i>c</i>. Ainsi 6<i>x</i> + 9<i>y</i> = 4 n'en a pas (3 ne divise pas 4).</p>
<div class="ex">5<i>x</i> + 3<i>y</i> = 1. Solution particulière (2 ; −3). Si (<i>x</i> ; <i>y</i>) est solution, 5(<i>x</i> − 2) = 3(−3 − <i>y</i>) ; par Gauss, 3 divise <i>x</i> − 2. On obtient (2 + 3<i>k</i> ; −3 − 5<i>k</i>), <i>k</i> ∈ ℤ, et on vérifie que ces couples conviennent.</div>
<p><b>À quoi ça sert ?</b> Le chiffrement RSA, qui protège les paiements en ligne, repose sur les nombres premiers, Bézout et une généralisation du théorème de Fermat. À très bientôt pour la lettre suivante.</p>`}],
 retiens:"PGCD(a, b) = PGCD(b, r) : c'est l'algorithme d'Euclide. Bézout : a, b premiers entre eux ⇔ au + bv = 1 possible. Gauss : a | bc et PGCD(a, b) = 1 ⇒ a | c. Fermat : aᵖ⁻¹ ≡ 1 (mod p).",
 ex:[
  [1,"PGCD(84, 36) =","12",["6","4","252"],"84 = 2 × 36 + 12, puis 36 = 3 × 12.",{pieges:{"252":"252 est le PPCM, le plus petit multiple commun."}}],
  [1,"L'algorithme d'Euclide repose sur : PGCD(a, b) = …","PGCD(b, r), r reste de a par b",["PGCD(a, q)","PGCD(q, r)","PGCD(a + b, r)"],"Un diviseur commun de a et b divise r = a − bq, et réciproquement."],
  [1,"a et b sont premiers entre eux signifie :","PGCD(a, b) = 1",["a et b sont premiers","a et b n'ont aucun diviseur","PGCD(a, b) = 0"],"Leur seul diviseur commun positif est 1.",{pieges:{"a et b sont premiers":"4 et 9 ne sont pas premiers, mais sont premiers entre eux."}}],
  [1,"Décomposition de 360 en facteurs premiers :","2³ × 3² × 5",["2² × 3² × 10","2³ × 45","2³ × 3 × 15"],"8 × 9 × 5 = 360, et 2, 3, 5 sont premiers.",{pieges:{"2² × 3² × 10":"10 n'est pas premier : 10 = 2 × 5."}}],
  [1,"Lequel est premier ?","97",["91","87","51"],"91 = 7 × 13, 87 = 3 × 29, 51 = 3 × 17 ; 97 n'a aucun diviseur premier ≤ 9.",{pieges:{"91":"91 = 7 × 13."}}],
  [2,"Un couple (u ; v) tel que 5u + 3v = 1 :","(2 ; −3)",["(1 ; −1)","(2 ; −2)","(3 ; −4)"],"10 − 9 = 1."],
  [2,"Si 7 divise 4n, alors :","7 divise n",["4 divise n","7 divise 4","28 divise n"],"Gauss : 7 est premier avec 4."],
  [2,"Le théorème de Bézout dit que a et b sont premiers entre eux si et seulement si :","il existe u, v entiers avec au + bv = 1",["au + bv = 1 pour tous u, v","a + b = 1","il existe u, v avec au + bv = 0"],"C'est l'existence d'un couple qui compte.",{pieges:{"il existe u, v avec au + bv = 0":"u = b, v = −a convient toujours : cela ne caractérise rien."}}],
  [2,"PGCD(1071, 462) =","21",["7","3","147"],"1071 = 2 × 462 + 147 ; 462 = 3 × 147 + 21 ; 147 = 7 × 21.",{pieges:{"7":"7 est un quotient ; le PGCD est le dernier reste non nul."}}],
  [2,"Pour savoir si 221 est premier, on teste les diviseurs premiers jusqu'à :","13",["110","221","17"],"√221 ≈ 14,9 : on teste 2, 3, 5, 7, 11, 13 ; 13 divise 221."],
  [3,"Reste de 2¹⁰ dans la division par 11 :","1",["2","10","0"],"Fermat : 11 premier ne divise pas 2. Et 1024 = 11 × 93 + 1."],
  [3,"Reste de 3¹⁰⁰ dans la division par 7 :","4",["3","1","2"],"3⁶ ≡ 1 ; 100 = 6 × 16 + 4 ; 3⁴ = 81 ≡ 4.",{pieges:{"1":"100 n'est pas multiple de 6 : il reste 3⁴."}}],
  [3,"Solutions entières de 5x + 3y = 1 :","(2 + 3k ; −3 − 5k), k ∈ ℤ",["(2 + 5k ; −3 − 3k), k ∈ ℤ","(2 + 3k ; −3 + 5k), k ∈ ℤ","(2k ; −3k), k ∈ ℤ"],"5(2 + 3k) + 3(−3 − 5k) = 1 pour tout k.",{pieges:{"(2 + 5k ; −3 − 3k), k ∈ ℤ":"Les coefficients sont croisés : x avance de 3 et y recule de 5."}}],
  [3,"6x + 9y = 4 a-t-elle des solutions entières ?","non, car 3 ne divise pas 4",["oui, d'après Bézout","oui, x = 1 et y = 0","non, car 6 et 9 sont pairs"],"6x + 9y est toujours multiple de 3.",{pieges:{"oui, d'après Bézout":"Bézout ne donne 1 que si le PGCD vaut 1 ; ici il vaut 3."}}],
  [3,"Combien de diviseurs positifs a 72 = 2³ × 3² ?","12",["6","5","9"],"(3 + 1)(2 + 1) = 12.",{pieges:{"6":"Chaque exposant peut aussi valoir 0 : on ajoute 1 à chaque exposant."}}]
 ],
 idees:[["le pgcd de a et b est le pgcd de b et du reste","pgcd+reste|euclide"],["a et b sont premiers entre eux si on peut ecrire au plus bv egal 1","bezout|au+bv|premiers entre eux"],["si a divise bc et est premier avec b alors a divise c","gauss|divise+premier"],["si p est premier a puissance p moins 1 est congru a 1 modulo p","fermat|congru+premier"]]
},

{id:"mx-complexes", dom:"Nombres complexes", icone:"🌀", titre:"Les nombres complexes : une nouvelle dimension",
 cles:["nombre complexe","nombres complexes","i² = −1","i","forme algébrique","partie réelle","partie imaginaire","imaginaire pur","conjugué","plan complexe","affixe","module","argument","z","z barre","équation du second degré","discriminant négatif","delta négatif","racines complexes","cardan","bombelli","quart de tour"],
 accroche:"« Un carré n'est jamais négatif » : tu l'as appris et c'est vrai pour les réels. Il y a cinq siècles, des Italiens ont osé faire comme si √−1 existait, et cela a résolu leurs équations.",
 etages:[
  {t:"Premiers pas",c:"Option",h:`<p>Chère lectrice, pourquoi inventer un nombre dont le carré vaut −1 ? Pas par goût du mystère : par nécessité.</p>
<p>Au XVI<sup>e</sup> siècle, en Italie, on cherche à résoudre les équations du troisième degré. Tartaglia trouve une méthode et la confie à Cardan, qui la publie en 1545 dans son <i>Ars Magna</i>, d'où une célèbre querelle. Mais la formule bute parfois sur des racines carrées de nombres négatifs, même quand la solution est un réel tout simple. En 1572, Bombelli montre, dans son <i>Algebra</i>, qu'en calculant avec ces racines « impossibles » selon des règles cohérentes, on retombe sur la solution 4 de <i>x</i><sup>3</sup> = 15<i>x</i> + 4.</p>
<p>On note aujourd'hui <b><i>i</i></b> un nombre tel que <b><i>i</i><sup>2</sup> = −1</b> (la lettre <i>i</i> a été proposée par Euler). Un nombre complexe s'écrit <i>z</i> = <i>a</i> + <i>ib</i> avec <i>a</i>, <i>b</i> réels : c'est sa <b>forme algébrique</b>. <i>a</i> est la partie réelle, <i>b</i> la partie imaginaire (un réel, sans <i>i</i>).</p>
<p>On calcule comme avec des polynômes, en remplaçant <i>i</i><sup>2</sup> par −1 : (1 + <i>i</i>)<sup>2</sup> = 1 + 2<i>i</i> + <i>i</i><sup>2</sup> = 2<i>i</i>.</p>
<p>Le <b>conjugué</b> de <i>z</i> = <i>a</i> + <i>ib</i> est <i>z̄</i> = <i>a</i> − <i>ib</i>, et <i>z</i><i>z̄</i> = <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup>, un réel positif.</p>`},
  {t:"Approfondir",c:"Option",h:`<p>Que « veut dire » <i>i</i> ? Place <i>z</i> = <i>a</i> + <i>ib</i> au point de coordonnées (<i>a</i> ; <i>b</i>) : c'est le <b>plan complexe</b>. Multiplier par −1 fait un demi-tour autour de O. Multiplier par <i>i</i> fait un <b>quart de tour</b> (+90°) : 1 devient <i>i</i>, puis <i>i</i> devient −1. Deux quarts de tour font un demi-tour : voilà pourquoi <i>i</i><sup>2</sup> = −1.</p>
<svg viewBox="0 0 220 220" width="100%" style="max-height:240px" role="img"><title>Plan complexe : multiplier par i fait tourner 1 en i puis en −1</title>
<g stroke="currentColor"><line x1="10" y1="110" x2="210" y2="110"/><line x1="110" y1="10" x2="110" y2="210"/></g>
<circle cx="110" cy="110" r="70" fill="none" stroke="currentColor" stroke-dasharray="4 4"/>
<g fill="currentColor"><circle cx="180" cy="110" r="4"/><circle cx="110" cy="40" r="4"/><circle cx="40" cy="110" r="4"/><circle cx="110" cy="180" r="4"/></g>
<g font-size="14" fill="currentColor"><text x="185" y="128">1</text><text x="116" y="36">i</text><text x="22" y="128">−1</text><text x="116" y="198">−i</text><text x="150" y="60">× i</text></g>
<path d="M170 80 A70 70 0 0 0 140 50" fill="none" stroke="currentColor" stroke-width="2"/></svg>
<p>Le <b>module</b> |<i>z</i>| = √(<i>a</i><sup>2</sup> + <i>b</i><sup>2</sup>) est la distance de O au point : |3 + 4<i>i</i>| = 5. Un <b>argument</b> est une mesure de l'angle entre l'axe des réels et le segment [O<i>z</i>], en radians (voir la lettre sur le cercle trigonométrique) : <i>i</i> a pour argument π/2, 1 + <i>i</i> a pour module √2 et argument π/4.</p>
<p>Pour diviser, on multiplie par le conjugué du dénominateur : 1/<i>i</i> = −<i>i</i>.</p>`},
  {t:"Défi expert",c:"Option",h:`<p><b>Second degré à discriminant négatif.</b> Pour <i>az</i><sup>2</sup> + <i>bz</i> + <i>c</i> = 0 à coefficients réels avec Δ < 0, on écrit Δ = (<i>i</i>√−Δ)<sup>2</sup>. Les deux solutions complexes conjuguées sont <span class="frac"><i>−b ± i√−Δ</i><i>2a</i></span>.</p>
<div class="ex"><i>z</i><sup>2</sup> − 2<i>z</i> + 5 = 0 : Δ = 4 − 20 = −16 = (4<i>i</i>)<sup>2</sup>. Solutions (2 ± 4<i>i</i>)/2 = 1 ± 2<i>i</i>.<br>Vérification : (1 + 2<i>i</i>)<sup>2</sup> = −3 + 4<i>i</i> ; −3 + 4<i>i</i> − 2 − 4<i>i</i> + 5 = 0.</div>
<div class="ex">Quotient : (1 + <i>i</i>)/(1 − <i>i</i>) = (1 + <i>i</i>)<sup>2</sup>/((1 − <i>i</i>)(1 + <i>i</i>)) = 2<i>i</i>/2 = <i>i</i>.</div>
<p>Le calcul de Bombelli se vérifie : (2 + <i>i</i>)<sup>3</sup> = 2 + 11<i>i</i> et (2 − <i>i</i>)<sup>3</sup> = 2 − 11<i>i</i> ; la somme des deux nombres 2 + <i>i</i> et 2 − <i>i</i> donne bien la solution réelle 4.</p>
<p>Pièges : la partie imaginaire de 3 − 7<i>i</i> est −7, pas −7<i>i</i> ; dans ℂ, il n'y a pas d'ordre : on n'écrit jamais <i>z</i> > 0 pour un complexe non réel.</p>
<p><b>À quoi ça sert ?</b> L'électricité en courant alternatif, le traitement du son et des images, la mécanique quantique utilisent les complexes au quotidien. À très bientôt pour la lettre suivante.</p>`}],
 retiens:"i² = −1 ; z = a + ib (a, b réels). Multiplier par i = quart de tour. |z| = √(a² + b²), z·z̄ = a² + b². Si Δ < 0 : z = (−b ± i√−Δ)/(2a).",
 ex:[
  [1,"i³ =","−i",["i","1","−1"],"i³ = i² × i = −i.",{pieges:{"−1":"−1 est i² ; il faut encore multiplier par i."}}],
  [1,"(2 + 3i) + (1 − i) =","3 + 2i",["3 + 4i","1 + 4i","3 − 2i"],"On ajoute parties réelles et imaginaires séparément."],
  [1,"(1 + i)² =","2i",["0","2 + 2i","2"],"1 + 2i + i² = 1 + 2i − 1 = 2i.",{pieges:{"0":"Tu as oublié le double produit 2i.","2 + 2i":"Tu as pris i² = +1 au lieu de −1."}}],
  [1,"Conjugué de 4 − 5i :","4 + 5i",["−4 + 5i","−4 − 5i","5 − 4i"],"On change le signe de la partie imaginaire seulement.",{pieges:{"−4 + 5i":"Ça, c'est l'opposé du conjugué : la partie réelle ne change pas."}}],
  [1,"Partie imaginaire de 3 − 7i :","−7",["−7i","7","3"],"La partie imaginaire est un réel.",{pieges:{"−7i":"La partie imaginaire est le réel b, sans le i."}}],
  [1,"Dans le plan complexe, multiplier par i revient à :","tourner d'un quart de tour autour de O",["faire une symétrie d'axe réel","doubler la distance à O","tourner d'un demi-tour"],"1 → i → −1 → −i : rotation de +90°."],
  [2,"Module de 3 + 4i :","5",["7","25","√7"],"√(9 + 16) = 5.",{pieges:{"25":"25 est le carré du module."}}],
  [2,"(2 + i)(3 − i) =","7 + i",["5 + i","6 + i","7 − i"],"6 − 2i + 3i − i² = 6 + i + 1.",{pieges:{"5 + i":"−i² vaut +1, pas −1."}}],
  [2,"1/i =","−i",["i","1","−1"],"i × (−i) = −i² = 1."],
  [2,"Un argument de i (en radians) :","π/2",["0","π","1"],"i est sur l'axe imaginaire, au-dessus de O."],
  [2,"Pour z = a + ib, z × z̄ =","a² + b²",["a² − b²","(a + b)²","2a"],"(a + ib)(a − ib) = a² − i²b² = a² + b².",{pieges:{"a² − b²":"−i²b² = +b²."}}],
  [3,"Solutions dans ℂ de z² + 4 = 0 :","2i et −2i",["2 et −2","4i et −4i","aucune"],"(2i)² = −4.",{pieges:{"aucune":"Aucune solution réelle, mais deux solutions complexes."}}],
  [3,"Solutions de z² − 2z + 5 = 0 :","1 + 2i et 1 − 2i",["−1 + 2i et −1 − 2i","1 + 4i et 1 − 4i","2 + 4i et 2 − 4i"],"Δ = −16 ; z = (2 ± 4i)/2.",{pieges:{"2 + 4i et 2 − 4i":"Tu as oublié de diviser par 2a = 2."}}],
  [3,"Module de 1 + i :","√2",["2","1","0"],"√(1² + 1²) = √2."],
  [3,"Solution réelle évidente de x³ = 15x + 4 (équation de Bombelli) :","4",["1","2","−4"],"64 = 60 + 4."],
  [3,"(1 + i)/(1 − i) =","i",["−i","1","0"],"On multiplie par 1 + i : (1 + i)²/2 = 2i/2."]
 ],
 idees:[["i est un nombre dont le carre vaut moins un","i+carre|moins un|-1"],["un complexe s'ecrit a plus ib avec a et b reels","forme algebrique|a+ib|partie reelle"],["multiplier par i c'est tourner d'un quart de tour","quart|rotation|tourner"],["les complexes sont nes des equations du troisieme degre avec cardan et bombelli","cardan|bombelli|tartaglia|troisieme degre"]]
},

{id:"mx-matrices-graphes", dom:"Graphes et matrices", icone:"🕸️", titre:"Graphes, matrices et chaînes de Markov",
 cles:["graphe","sommet","arête","degré","ordre","chaîne","chemin","cycle","connexe","graphe orienté","matrice","matrice d'adjacence","produit de matrices","matrice carrée","matrice inverse","déterminant","ad − bc","puissance de matrice","graphe probabiliste","chaîne de markov","matrice de transition","état stable","distribution","euler","königsberg"],
 accroche:"Un réseau d'amis, un plan de métro, les liens entre pages web : ce sont des points reliés par des traits. Les ranger dans un tableau de nombres permet de calculer ce que l'œil ne voit plus.",
 etages:[
  {t:"Premiers pas",c:"Option",h:`<p>Chère lectrice, peut-on se promener dans une ville en passant une seule fois sur chaque pont ? En 1736, Euler a montré que c'était impossible à Königsberg, et il a fondé ainsi la théorie des graphes.</p>
<p>Un <b>graphe</b> est fait de <b>sommets</b> reliés par des <b>arêtes</b>. Le <b>degré</b> d'un sommet est le nombre d'arêtes qui en partent. Chaque arête touche deux sommets, donc <b>la somme des degrés vaut le double du nombre d'arêtes</b>. Un graphe est <b>connexe</b> si deux sommets quelconques sont reliés par une chaîne.</p>
<svg viewBox="0 0 300 160" width="100%" style="max-height:200px" role="img"><title>Graphe à quatre sommets A, B, C, D avec arêtes AB, AC, BC, CD</title>
<g stroke="currentColor" stroke-width="2"><line x1="40" y1="40" x2="40" y2="130"/><line x1="40" y1="40" x2="140" y2="85"/><line x1="40" y1="130" x2="140" y2="85"/><line x1="140" y1="85" x2="250" y2="85"/></g>
<g fill="currentColor"><circle cx="40" cy="40" r="6"/><circle cx="40" cy="130" r="6"/><circle cx="140" cy="85" r="6"/><circle cx="250" cy="85" r="6"/></g>
<g font-size="14" fill="currentColor"><text x="18" y="38">A</text><text x="18" y="140">B</text><text x="138" y="72">C</text><text x="258" y="90">D</text></g></svg>
<p>Ici, A et B ont degré 2, C degré 3, D degré 1 : 2 + 2 + 3 + 1 = 8 = 2 × 4 arêtes.</p>
<p>La <b>matrice d'adjacence</b> range ces liens : ligne <i>i</i>, colonne <i>j</i>, on met 1 si les sommets sont reliés, 0 sinon. Dans l'ordre A, B, C, D, ses lignes sont (0 1 1 0), (1 0 1 0), (1 1 0 1), (0 0 1 0). Pour un graphe non orienté, elle est symétrique.</p>`},
  {t:"Approfondir",c:"Option",h:`<p>Une <b>matrice</b> est un tableau de nombres. On additionne deux matrices de même taille terme à terme. Le <b>produit</b> <i>AB</i> d'une matrice <i>n</i> × <i>p</i> par une matrice <i>p</i> × <i>m</i> est une matrice <i>n</i> × <i>m</i> : le coefficient (<i>i</i>, <i>j</i>) est « ligne <i>i</i> de <i>A</i> fois colonne <i>j</i> de <i>B</i> », somme des produits terme à terme.</p>
<div class="ex">On note (<i>a</i> <i>b</i> ; <i>c</i> <i>d</i>) la matrice de lignes (<i>a</i> <i>b</i>) et (<i>c</i> <i>d</i>). (1 2 ; 3 4) × (0 1 ; 1 0) = (2 1 ; 4 3), mais (0 1 ; 1 0) × (1 2 ; 3 4) = (3 4 ; 1 2). Le produit n'est pas commutatif.</div>
<p><b>Inverse 2 × 2.</b> (<i>a</i> <i>b</i> ; <i>c</i> <i>d</i>) est inversible si et seulement si <i>ad</i> − <i>bc</i> ≠ 0, et son inverse est <span class="frac"><i>1</i><i>ad − bc</i></span> (<i>d</i> −<i>b</i> ; −<i>c</i> <i>a</i>). Exemple : (2 1 ; 5 3) a pour inverse (3 −1 ; −5 2), car 2 × 3 − 1 × 5 = 1.</p>
<p><b>Chemins et puissances.</b> Le coefficient (<i>i</i>, <i>j</i>) de <i>A</i><sup><i>n</i></sup> (<i>A</i> matrice d'adjacence) compte les chemins de longueur <i>n</i> de <i>i</i> à <i>j</i>. Dans le graphe ci-dessus, <i>A</i><sup>2</sup> a 3 en position (C, C) : C–A–C, C–B–C, C–D–C.</p>`},
  {t:"Défi expert",c:"Option",h:`<p><b>Chaîne de Markov.</b> Un système passe d'un état à l'autre avec des probabilités fixes (voir la lettre sur les probabilités conditionnelles). Exemple : s'il fait beau (état 1), il fait beau le lendemain avec probabilité 0,9 ; s'il pleut (état 2), il fait beau le lendemain avec probabilité 0,4. La <b>matrice de transition</b> est <i>P</i> = (0,9 0,1 ; 0,4 0,6) : chaque ligne a pour somme 1.</p>
<p>La distribution du jour <i>n</i> est une matrice ligne π<sub><i>n</i></sub>, et <b>π<sub><i>n</i>+1</sub> = π<sub><i>n</i></sub><i>P</i></b>, donc π<sub><i>n</i></sub> = π<sub>0</sub><i>P</i><sup><i>n</i></sup>.</p>
<div class="ex">π<sub>0</sub> = (1 0) : π<sub>1</sub> = (0,9 0,1), π<sub>2</sub> = (0,9 × 0,9 + 0,1 × 0,4 ; 0,9 × 0,1 + 0,1 × 0,6) = (0,85 0,15).</div>
<div class="ex"><b>État stable</b> π = (<i>p</i> 1 − <i>p</i>) avec π<i>P</i> = π : <i>p</i> = 0,9<i>p</i> + 0,4(1 − <i>p</i>), soit 0,5<i>p</i> = 0,4 et <i>p</i> = 0,8. À long terme, 80 % de jours de beau temps dans ce modèle.</div>
<p>Piège : l'ordre compte. Avec une distribution en ligne, on écrit π<i>P</i>, pas <i>P</i>π.</p>
<p><b>À quoi ça sert ?</b> Les moteurs de recherche ont classé les pages web avec une chaîne de Markov ; les GPS cherchent des chemins dans des graphes ; les réseaux sociaux sont des graphes géants. À très bientôt pour la lettre suivante.</p>`}],
 retiens:"Somme des degrés = 2 × nombre d'arêtes. (Aⁿ)ᵢⱼ = nombre de chemins de longueur n de i à j. Produit ligne × colonne, non commutatif. Markov : πₙ₊₁ = πₙP, lignes de P de somme 1.",
 ex:[
  [1,"Somme des degrés d'un graphe à 7 arêtes :","14",["7","21","49"],"Chaque arête compte pour deux sommets.",{pieges:{"7":"Chaque arête est comptée deux fois, une par extrémité."}}],
  [1,"Graphe d'arêtes AB, AC, BC, CD. Degré de C :","3",["2","4","1"],"C est relié à A, B et D."],
  [1,"La matrice d'adjacence d'un graphe non orienté est toujours :","symétrique",["diagonale","inversible","nulle sur la première ligne"],"Si i est relié à j, j est relié à i."],
  [1,"Taille du produit d'une matrice 2 × 3 par une matrice 3 × 4 :","2 × 4",["3 × 3","2 × 3","produit impossible"],"(n × p)(p × m) donne n × m."],
  [1,"Un graphe est connexe si :","deux sommets sont toujours reliés par une chaîne",["tous les sommets sont reliés directement","il n'a pas de boucle","tous les degrés sont pairs"],"Une chaîne peut passer par d'autres sommets.",{pieges:{"tous les sommets sont reliés directement":"Ça, c'est un graphe complet ; connexe est moins exigeant."}}],
  [2,"(1 2 ; 3 4) × (0 1 ; 1 0) =","(2 1 ; 4 3)",["(3 4 ; 1 2)","(0 2 ; 3 0)","(1 3 ; 4 4)"],"Ligne 1 : (1×0 + 2×1 ; 1×1 + 2×0) = (2 ; 1).",{pieges:{"(3 4 ; 1 2)":"Ça, c'est le produit dans l'autre ordre : il n'est pas commutatif.","(0 2 ; 3 0)":"On ne multiplie pas terme à terme : c'est ligne × colonne."}}],
  [2,"Inverse de (2 1 ; 5 3) :","(3 −1 ; −5 2)",["(3 1 ; 5 2)","(−3 1 ; 5 −2)","(1/2 1 ; 1/5 1/3)"],"ad − bc = 1, puis (d −b ; −c a).",{pieges:{"(1/2 1 ; 1/5 1/3)":"On n'inverse pas les coefficients un par un."}}],
  [2,"(a b ; c d) est inversible si et seulement si :","ad − bc ≠ 0",["ad + bc ≠ 0","a ≠ 0","ad − bc = 0"],"C'est le déterminant qui doit être non nul."],
  [2,"Si A est la matrice d'adjacence, le coefficient (i, j) de Aⁿ est :","le nombre de chemins de longueur n de i à j",["la longueur du plus court chemin","le degré de i","1 si i et j sont reliés"],"On le montre par récurrence sur n."],
  [2,"Graphe AB, AC, BC, CD : nombre de chemins de longueur 2 de C à C :","3",["0","1","2"],"C–A–C, C–B–C, C–D–C.",{pieges:{"0":"Un aller-retour par un voisin est un chemin de longueur 2."}}],
  [3,"P = (0,9 0,1 ; 0,4 0,6), π₀ = (1 0). π₂ =","(0,85 0,15)",["(0,81 0,19)","(0,9 0,1)","(0,5 0,5)"],"π₁ = (0,9 0,1) ; π₂ = (0,81 + 0,04 ; 0,09 + 0,06).",{pieges:{"(0,81 0,19)":"Tu as oublié le passage pluie → beau (0,1 × 0,4).","(0,9 0,1)":"C'est π₁ : il faut encore une étape."}}],
  [3,"Avec la même P, l'état stable est :","(0,8 0,2)",["(0,9 0,1)","(0,5 0,5)","(0,4 0,6)"],"p = 0,9p + 0,4(1 − p) donne p = 0,8."],
  [3,"Dans une matrice de transition, la somme de chaque ligne vaut :","1",["0","le nombre d'états","100"],"Depuis un état, on va forcément quelque part."],
  [3,"Avec πₙ en ligne, πₙ₊₁ =","πₙ × P",["P × πₙ","πₙ + P","Pⁿ"],"La distribution en ligne se multiplie à gauche de P."],
  [3,"(1 1 ; 0 1)³ =","(1 3 ; 0 1)",["(3 3 ; 0 3)","(1 1 ; 0 1)","(1 3 ; 0 3)"],"Le carré vaut (1 2 ; 0 1), puis le cube (1 3 ; 0 1).",{pieges:{"(3 3 ; 0 3)":"Élever au cube n'est pas multiplier par 3."}}]
 ],
 idees:[["la somme des degres vaut deux fois le nombre d'aretes","degres+aretes|deux fois|double"],["les puissances de la matrice d'adjacence comptent les chemins","puissance+chemins"],["le produit de matrices se fait ligne fois colonne et n'est pas commutatif","ligne+colonne|commutatif"],["dans une chaine de markov on multiplie la distribution par la matrice de transition","markov|transition+distribution|matrice"]]
}
];

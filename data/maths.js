/* Lettres à une lycéenne · Première générale — Spécialité Mathématiques.
   Une compétence = une seule lettre en trois étages (L'essentiel, Approfondir, Niveau bac).
   Référence : programme d'enseignement de spécialité de mathématiques de première générale,
   arrêté du 26 février 2026, BO n° 14 du 2 avril 2026. Épreuve anticipée de mathématiques (fin de première, 2 h, sans calculatrice). */
window.CIRE=window.CIRE||{};
window.CIRE.ma=[
/* ───────────── AUTOMATISMES ───────────── */
{id:"ma-evolutions", dom:"Automatismes", icone:"📈", titre:"Taux d'évolution",
 cles:["taux d'évolution","pourcentage","hausse","baisse","augmentation","diminution","coefficient multiplicateur","évolutions successives","taux global","taux réciproque","valeur initiale","valeur finale","variation relative","soldes","remise","automatismes","pourcent","cm"],
 accroche:"Un jean soldé à −10 % puis remonté de 10 % ne revient pas à son prix de départ. Pourquoi ? Parce qu'un pourcentage se calcule toujours sur une valeur, et que cette valeur a changé.",
 etages:[
  {t:"L'essentiel",c:"Cours",h:`<p>Chère lectrice, pourquoi « +10 % puis −10 % » ne donne-t-il pas « 0 % » ? Pour le comprendre, oublions les pourcentages et pensons en <b>multiplications</b>.</p>
<p>Augmenter une valeur de 10 %, c'est lui ajouter 10 % d'elle-même : <i>V</i> + 0,10 <i>V</i> = 1,10 × <i>V</i>. Baisser de 10 %, c'est multiplier par 0,90. Le nombre 1 + <i>t</i> s'appelle le <b>coefficient multiplicateur</b> (CM), où <i>t</i> est le taux écrit en décimal (hausse : <i>t</i> &gt; 0, baisse : <i>t</i> &lt; 0).</p>
<ul><li><b>Valeur finale</b> : <i>V</i><sub>1</sub> = <i>V</i><sub>0</sub> × (1 + <i>t</i>).</li>
<li><b>Valeur initiale</b> : <i>V</i><sub>0</sub> = <i>V</i><sub>1</sub> ÷ (1 + <i>t</i>).</li>
<li><b>Taux d'évolution</b> : <i>t</i> = (<i>V</i><sub>1</sub> − <i>V</i><sub>0</sub>) ÷ <i>V</i><sub>0</sub>, que l'on écrit en pourcentage.</li></ul>
<div class="ex">Ton forfait passe de 20 € à 25 €. <i>t</i> = (25 − 20) ÷ 20 = 0,25, soit une hausse de 25 %. On divise toujours par la valeur <b>de départ</b>.</div>
<div class="ex">Un sweat soldé à −20 % coûte 40 €. Avant les soldes : 40 ÷ 0,8 = 50 €. Et non 40 × 1,2 = 48 €.</div>
<svg viewBox="0 0 300 170" width="100%" style="max-height:200px" role="img"><title>Une valeur de 100 passe à 110 après +10 %, puis à 99 après −10 %</title><g fill="none" stroke="currentColor"><line x1="20" y1="150" x2="290" y2="150"/></g><rect x="40" y="50" width="50" height="100" fill="currentColor" opacity="0.35"/><rect x="125" y="40" width="50" height="110" fill="currentColor" opacity="0.55"/><rect x="210" y="51" width="50" height="99" fill="currentColor" opacity="0.35"/><g font-size="13" fill="currentColor" text-anchor="middle"><text x="65" y="44">100</text><text x="150" y="34">110</text><text x="235" y="45">99</text><text x="107" y="100">×1,1</text><text x="192" y="100">×0,9</text><text x="65" y="166">départ</text><text x="150" y="166">+10 %</text><text x="235" y="166">−10 %</text></g></svg>`},
  {t:"Approfondir",c:"Cours",h:`<p>Une idée suffit pour tout le reste : <b>des évolutions successives se multiplient</b>, elles ne s'ajoutent pas.</p>
<ul><li><b>Évolutions successives</b> : si les taux sont <i>t</i><sub>1</sub> puis <i>t</i><sub>2</sub>, le coefficient global est CM = (1 + <i>t</i><sub>1</sub>)(1 + <i>t</i><sub>2</sub>) et le taux global est CM − 1.</li>
<li><b>Taux réciproque</b> : c'est le taux qui ramène à la valeur de départ. Son coefficient est l'inverse : 1 ÷ (1 + <i>t</i>), et le taux réciproque vaut 1 ÷ (1 + <i>t</i>) − 1.</li></ul>
<div class="ex">+10 % puis −10 % : CM = 1,1 × 0,9 = 0,99, soit −1 %. La baisse porte sur une valeur déjà gonflée : elle retire davantage.</div>
<div class="ex">Deux hausses de 20 % : 1,2 × 1,2 = 1,44, soit +44 % (et non +40 %). Le deuxième 20 % s'applique aussi aux gains du premier.</div>
<div class="ex">Taux réciproque d'une hausse de 25 % : 1 ÷ 1,25 = 0,8, soit −20 %. Taux réciproque d'une baisse de 50 % : 1 ÷ 0,5 = 2, soit +100 % : il faut doubler pour revenir.</div>
<p>Quand une même évolution se répète <i>n</i> fois, le coefficient global est (1 + <i>t</i>)<sup><i>n</i></sup> : c'est exactement l'idée des suites géométriques (voir la lettre sur les suites arithmétiques et géométriques).</p>`},
  {t:"Niveau bac",c:"Méthodes",h:`<p>Dans la partie automatismes de l'épreuve anticipée, <b>sans calculatrice</b>, ces questions tombent presque toujours. Méthode en trois gestes :</p>
<ol><li>Traduire chaque pourcentage en coefficient : −20 % → 0,8 ; +5 % → 1,05 ; +100 % → 2.</li>
<li>Multiplier les coefficients (ou diviser pour remonter le temps).</li>
<li>Revenir au taux : CM − 1, puis en pourcentage.</li></ol>
<p><b>Calculs mentaux utiles</b> : 1,2 × 0,75 = 0,9 ; 1,25 × 0,8 = 1 ; 1,5 × 0,5 = 0,75 ; 0,8 × 0,8 = 0,64 ; 1,1 × 1,1 = 1,21.</p>
<p><b>Pièges classiques</b> :</p>
<ul><li>Ajouter les taux (−20 % puis −20 % ne fait pas −40 %, mais −36 %).</li>
<li>Diviser par la valeur d'arrivée pour calculer un taux.</li>
<li>Retrouver un prix initial en appliquant le taux « à l'envers » (×1,2 au lieu de ÷0,8).</li>
<li>Confondre le coefficient et le taux : CM = 0,625 signifie −37,5 %, pas −62,5 %.</li></ul>
<p><b>À quoi ça sert ?</b> Lire une facture, comparer des soldes, comprendre l'inflation, un intérêt bancaire, l'évolution de tes abonnés : partout où « ça augmente de… ».</p>
<p>À très bientôt pour la lettre suivante.</p>`}],
 retiens:"Évoluer de t %, c'est multiplier par 1 + t. Des évolutions successives se multiplient ; le taux réciproque a pour coefficient l'inverse 1/(1 + t). Un taux se calcule toujours par rapport à la valeur de départ.",
 ex:[
  [1,"Un prix de 80 € augmente de 15 %. Le nouveau prix est :","92 €",["95 €","80,15 €","12 €"],"80 × 1,15 = 92 €.",{pieges:{"80,15 €":"On a ajouté 0,15 € au lieu de 15 % du prix : 15 % de 80 vaut 0,15 × 80 = 12 €."}}],
  [1,"Coefficient multiplicateur associé à une baisse de 30 % :","0,7",["0,3","1,3","−0,3"],"1 + (−0,30) = 0,7.",{pieges:{"0,3":"0,3 est la part retirée, pas ce qui reste : il reste 100 % − 30 % = 70 %, d'où 0,7."}}],
  [1,"Un abonnement passe de 20 € à 25 €. Taux d'évolution :","+25 %",["+20 %","+5 %","+125 %"],"(25 − 20) ÷ 20 = 0,25.",{pieges:{"+20 %":"Tu as divisé par la valeur d'arrivée (5 ÷ 25) : on divise toujours par la valeur de départ.","+125 %":"1,25 est le coefficient ; le taux est 1,25 − 1 = 0,25."}}],
  [1,"Un coefficient multiplicateur de 1,08 correspond à :","une hausse de 8 %",["une hausse de 108 %","une hausse de 0,08 %","une baisse de 8 %"],"1,08 = 1 + 0,08 : hausse de 8 %."],
  [1,"Soldé à −20 %, un sweat coûte 40 €. Son prix avant soldes :","50 €",["48 €","60 €","32 €"],"40 ÷ 0,8 = 50 €.",{pieges:{"48 €":"Remonter de 20 % ne compense pas une baisse de 20 % : il faut diviser par 0,8."}}],
  [1,"Un compte passe de 400 à 300 abonnés. Taux d'évolution :","−25 %",["−33,3 %","−75 %","+25 %"],"(300 − 400) ÷ 400 = −0,25.",{pieges:{"−33,3 %":"Tu as divisé 100 par 300, la valeur finale : la référence est 400."}}],
  [2,"Une hausse de 10 % suivie d'une baisse de 10 % donne au total :","−1 %",["0 %","+1 %","−10 %"],"1,1 × 0,9 = 0,99, soit −1 %.",{pieges:{"0 %":"Les taux ne s'ajoutent pas : la baisse porte sur une valeur plus grande. On multiplie 1,1 × 0,9."}}],
  [2,"Deux hausses successives de 20 % équivalent à une hausse de :","+44 %",["+40 %","+20 %","+24 %"],"1,2² = 1,44.",{pieges:{"+40 %":"Les taux successifs se multiplient via les coefficients : 1,2 × 1,2 = 1,44."}}],
  [2,"Taux réciproque d'une hausse de 25 % :","−20 %",["−25 %","+20 %","−75 %"],"1 ÷ 1,25 = 0,8, soit −20 %.",{pieges:{"−25 %":"Baisser de 25 % donne 1,25 × 0,75 = 0,9375 : on ne revient pas au départ. Le coefficient réciproque est l'inverse 1/1,25."}}],
  [2,"Taux réciproque d'une baisse de 50 % :","+100 %",["+50 %","−50 %","+200 %"],"1 ÷ 0,5 = 2 : il faut doubler, soit +100 %."],
  [2,"Un prix augmente de 5 % par an pendant 3 ans. Coefficient global :","1,05³",["1,15","3 × 1,05","1,5"],"Trois multiplications par 1,05.",{pieges:{"1,15":"Ajouter 3 × 5 % oublie que chaque hausse s'applique au prix déjà augmenté."}}],
  [2,"Une hausse de 50 % suivie d'une baisse de 50 % donne :","−25 %",["0 %","−50 %","+25 %"],"1,5 × 0,5 = 0,75, soit −25 %."],
  [3,"Sans calculatrice : ×1,2 puis ×0,75. Évolution globale :","−10 %",["0 %","−5 %","+10 %"],"1,2 × 0,75 = 0,9.",{pieges:{"−5 %":"On a additionné les taux (+20 % et −25 %) : il faut multiplier les coefficients."}}],
  [3,"Une population baisse de 20 % par an pendant 2 ans. Taux global :","−36 %",["−40 %","−4 %","−64 %"],"0,8² = 0,64, soit −36 %.",{pieges:{"−64 %":"0,64 est le coefficient (ce qui reste) ; le taux vaut 0,64 − 1 = −0,36.","−40 %":"Les taux ne s'additionnent pas : 0,8 × 0,8 = 0,64."}}],
  [3,"Après une hausse de 60 %, quelle baisse ramène au départ ?","−37,5 %",["−60 %","−40 %","−62,5 %"],"1 ÷ 1,6 = 0,625, soit −37,5 %.",{pieges:{"−62,5 %":"0,625 est le coefficient réciproque ; le taux est 0,625 − 1 = −0,375."}}],
  [3,"Un loyer passe de 600 € à 630 €. Taux d'évolution :","+5 %",["+30 %","+4,8 %","+105 %"],"30 ÷ 600 = 0,05."],
  [3,"Après une hausse de 10 %, un prix vaut 132 €. Prix initial :","120 €",["118,8 €","122 €","145,2 €"],"132 ÷ 1,1 = 120 €.",{pieges:{"118,8 €":"Retirer 10 % de 132 ne revient pas au départ : il faut diviser par 1,1."}}]],
 idees:[["Évoluer de t %, c'est multiplier par le coefficient 1 + t","multipli+coefficient"],["Des évolutions successives se multiplient, elles ne s'ajoutent pas","successiv+multipli|produit"],["Le taux réciproque a pour coefficient l'inverse","reciproque+inverse"],["On calcule un taux en divisant par la valeur de départ","depart|initiale+divis"]]
},
{id:"ma-calcul", dom:"Automatismes", icone:"🧮", titre:"Facteur commun, signe de ax + b et droites",
 cles:["développer","factoriser","réduire","distributivité","facteur commun","signe de ax+b","premier degré","fonction affine","coefficient directeur","équation réduite","ordonnée à l'origine","droite","pente","droite verticale","droites parallèles","intersection de droites","lecture graphique","résolution graphique","y=mx+p"],
 accroche:"Une droite se résume à deux nombres : où elle coupe l'axe, et de combien elle monte à chaque pas. Avec eux, tu lis tout : son équation, son signe, où elle en croise une autre.",
 etages:[
  {t:"L'essentiel",c:"Cours",h:`<p>Chère lectrice, commençons par deux gestes de base. <b>Développer</b> transforme un produit en somme grâce à la distributivité <i>k</i>(<i>a</i> + <i>b</i>) = <i>ka</i> + <i>kb</i> ; <b>factoriser par un facteur commun</b> fait l'inverse.</p>
<div class="ex">5(2<i>x</i> − 3) = 10<i>x</i> − 15 ; 4<i>x</i>² − 12<i>x</i> = 4<i>x</i>(<i>x</i> − 3).</div>
<p>Les identités remarquables ont leur propre lettre (voir la lettre sur les identités remarquables), et l'équation produit nul aussi (voir la lettre sur les équations et inéquations).</p>
<p><b>Signe de <i>ax</i> + <i>b</i></b> (<i>a</i> ≠ 0) : l'expression s'annule en −<i>b</i>/<i>a</i> ; elle a le signe de <i>a</i> à droite de cette valeur, le signe contraire à gauche.</p>
<div class="ex">−2<i>x</i> + 6 s'annule en 3 ; comme <i>a</i> = −2 &lt; 0, elle est négative pour <i>x</i> &gt; 3 et positive pour <i>x</i> &lt; 3.</div>
<p>Ce résultat est la brique de base des tableaux de signes de produits et de quotients (voir la lettre sur les équations et inéquations).</p>`},
  {t:"Approfondir",c:"Cours",h:`<p><b>Droites</b>. Une droite non verticale a une équation réduite <i>y</i> = <i>mx</i> + <i>p</i> : <i>p</i> est l'ordonnée à l'origine (le point (0 ; <i>p</i>)), <i>m</i> le coefficient directeur, c'est-à-dire de combien on monte quand on avance de 1. Une droite verticale a une équation <i>x</i> = <i>c</i>.</p>
<p>Avec deux points A et B : <i>m</i> = (<i>y</i><sub>B</sub> − <i>y</i><sub>A</sub>) ÷ (<i>x</i><sub>B</sub> − <i>x</i><sub>A</sub>), puis on trouve <i>p</i> en écrivant que A est sur la droite.</p>
<div class="ex">A(1 ; 2), B(3 ; 8) : <i>m</i> = 6 ÷ 2 = 3 ; 2 = 3 × 1 + <i>p</i> donne <i>p</i> = −1, d'où <i>y</i> = 3<i>x</i> − 1.</div>
<svg viewBox="0 0 260 330" width="100%" style="max-height:280px" role="img"><title>La droite d'équation y = 2x − 1 : quand x augmente de 1, y augmente de 2</title><g stroke="currentColor" fill="none"><line x1="20" y1="260" x2="250" y2="260"/><line x1="60" y1="20" x2="60" y2="325"/><line x1="50" y1="320" x2="190" y2="40" stroke-width="2"/><path d="M100 220 H140 V140" stroke-dasharray="4 3"/></g><g fill="currentColor" font-size="13"><circle cx="60" cy="300" r="3"/><text x="66" y="314">(0 ; −1)</text><text x="110" y="236">+1</text><text x="146" y="184">+2</text><text x="170" y="40">y = 2x − 1</text><text x="240" y="276">x</text><text x="66" y="30">y</text></g></svg>
<p><b>Deux droites</b> : même coefficient directeur, elles sont parallèles (confondues si elles ont aussi le même <i>p</i>) ; sinon elles se coupent, et on trouve le point commun en égalant les deux expressions de <i>y</i>.</p>
<p><b>Résolution graphique</b> : les solutions de <i>f</i>(<i>x</i>) = <i>k</i> sont les abscisses des points de la courbe à la hauteur <i>k</i> ; celles de <i>f</i>(<i>x</i>) &lt; <i>k</i>, les abscisses des points situés strictement sous la droite <i>y</i> = <i>k</i>.</p>`},
  {t:"Niveau bac",c:"Méthodes",h:`<p>À l'épreuve anticipée, <b>sans calculatrice</b>, ces gestes doivent être instantanés.</p>
<ul><li><b>La pente, c'est Δy ÷ Δx</b>, jamais l'inverse.</li>
<li><b>L'ordonnée d'un point n'est pas <i>p</i></b>, sauf si son abscisse vaut 0.</li>
<li><b>Lire une équation de droite</b> : <i>p</i> sur l'axe des ordonnées, puis compter « avancer de 1, monter de <i>m</i> » (descendre si <i>m</i> &lt; 0).</li>
<li><b>Deux points de même abscisse</b> : la droite est verticale, d'équation <i>x</i> = <i>c</i>, sans coefficient directeur.</li></ul>
<div class="ex">Droite passant par A(−1 ; 4) et B(3 ; −4) : <i>m</i> = (−4 − 4) ÷ (3 − (−1)) = −2 ; 4 = −2 × (−1) + <i>p</i> donne <i>p</i> = 2. Équation : <i>y</i> = −2<i>x</i> + 2. Vérification avec B : −2 × 3 + 2 = −4.</div>
<div class="ex">Intersection de <i>y</i> = 2<i>x</i> − 1 et <i>y</i> = −<i>x</i> + 5 : 2<i>x</i> − 1 = −<i>x</i> + 5 donne <i>x</i> = 2, puis <i>y</i> = 3. Point (2 ; 3).</div>
<p>Rédaction : vérifie toujours ton équation avec le second point, et conclus par une phrase.</p>
<p><b>À quoi ça sert ?</b> Le signe de <i>ax</i> + <i>b</i> servira sans cesse : tableaux de signes, variations à partir de la dérivée, tangentes, position de deux courbes.</p>
<p>À très bientôt pour la lettre suivante.</p>`}],
 retiens:"k(a + b) = ka + kb ; factoriser, c'est sortir le facteur commun. ax + b s'annule en −b/a et a le signe de a à droite de cette valeur. Une droite y = mx + p a pour pente m = Δy/Δx et coupe l'axe des ordonnées en p ; même pente = droites parallèles.",
 ex:[
  [1,"Signe de −2x + 6 pour x > 3 :","négatif",["positif","nul","il change de signe"],"Racine 3 et a = −2 < 0 : négatif à droite de 3.",{pieges:{"positif":"a = −2 est négatif : à droite de la racine, ax + b a le signe de a."}}],
  [1,"Coefficient directeur de la droite (AB) avec A(1 ; 2) et B(3 ; 8) :","3",["1/3","6","2"],"(8 − 2) ÷ (3 − 1) = 3.",{pieges:{"1/3":"Tu as fait Δx ÷ Δy : la pente est Δy ÷ Δx."}}],
  [1,"Factoriser 4x² − 12x :","4x(x − 3)",["4x(x − 12)","4(x² − 3)","x(4x − 3)"],"Facteur commun 4x : 4x × x − 4x × 3.",{pieges:{"4x(x − 12)":"On divise chaque terme par 4x : 12x ÷ 4x = 3."}}],
  [1,"Valeur où 3x − 12 s'annule :","4",["−4","12","3"],"3x = 12 donne x = 4.",{pieges:{"−4":"3x − 12 = 0 donne 3x = 12, donc x = 4 : la racine est −b/a = 12/3."}}],
  [1,"La droite y = −x + 4 coupe l'axe des ordonnées en :","(0 ; 4)",["(4 ; 0)","(0 ; −1)","(−1 ; 4)"],"Pour x = 0, y = 4.",{pieges:{"(4 ; 0)":"(4 ; 0) est sur l'axe des abscisses : sur l'axe des ordonnées, x = 0."}}],
  [1,"Développer 5(2x − 3) :","10x − 15",["10x − 3","7x − 15","10x + 15"],"5 × 2x − 5 × 3.",{pieges:{"10x − 3":"Le 5 multiplie chaque terme de la parenthèse : 5 × (−3) = −15."}}],
  [2,"Droite de coefficient directeur 2 passant par (1 ; 5) :","y = 2x + 3",["y = 2x + 5","y = 5x + 2","y = 2x − 3"],"5 = 2 × 1 + p donne p = 3.",{pieges:{"y = 2x + 5":"5 est l'ordonnée du point d'abscisse 1, pas l'ordonnée à l'origine."}}],
  [2,"Développer (2x − 1)(x + 3) :","2x² + 5x − 3",["2x² − 3","2x² + 7x − 3","2x² + 5x + 3"],"2x² + 6x − x − 3.",{pieges:{"2x² − 3":"Chaque terme multiplie chaque terme : il manque 6x − x = 5x."}}],
  [2,"Signe de 4x + 2 pour x < −1/2 :","négatif",["positif","nul","il change de signe"],"Racine −1/2, a = 4 > 0 : négatif à gauche de −1/2.",{pieges:{"positif":"À gauche de la racine, ax + b a le signe contraire de a = 4."}}],
  [2,"Coefficient directeur de la droite passant par (0 ; 3) et (2 ; −1) :","−2",["2","−1/2","1"],"(−1 − 3) ÷ (2 − 0) = −2.",{pieges:{"−1/2":"Tu as fait Δx ÷ Δy : la pente est Δy ÷ Δx.","2":"Δy = −1 − 3 = −4 : la droite descend, sa pente est négative."}}],
  [2,"Factoriser 6x² + 9x :","3x(2x + 3)",["3x(2x + 9)","9x(x + 1)","x(6x + 3)"],"Facteur commun 3x : 3x × 2x + 3x × 3.",{pieges:{"3x(2x + 9)":"On divise chaque terme par 3x : 9x ÷ 3x = 3, pas 9."}}],
  [2,"Le point (2 ; 5) est-il sur la droite y = 3x − 1 ?","oui",["non","seulement si x = 0","on ne peut pas savoir"],"3 × 2 − 1 = 5 : les coordonnées vérifient l'équation."],
  [3,"Équation de la droite passant par A(−1 ; 4) et B(3 ; −4) :","y = −2x + 2",["y = 2x + 6","y = −2x + 4","y = −x/2 + 3,5"],"m = −8 ÷ 4 = −2, puis 4 = 2 + p.",{pieges:{"y = −2x + 4":"L'ordonnée de A n'est pas l'ordonnée à l'origine : A n'a pas pour abscisse 0."}}],
  [3,"Une droite passe par (0 ; −1) et monte de 3 quand x augmente de 1. Son équation :","y = 3x − 1",["y = −x + 3","y = 3x + 1","y = x − 3"],"m = 3, p = −1.",{pieges:{"y = −x + 3":"Pente et ordonnée à l'origine ont été échangées : m multiplie x."}}],
  [3,"Ensemble des x tels que −5x + 10 > 0 :","]−∞ ; 2[",["]2 ; +∞[","]−∞ ; −2[","[2 ; +∞["],"Racine 2, a = −5 < 0 : positif à gauche de 2.",{pieges:{"]2 ; +∞[":"a = −5 est négatif : à droite de 2, l'expression a le signe de a, donc est négative.","]−∞ ; −2[":"−5x + 10 = 0 donne x = 10/5 = 2, pas −2."}}],
  [3,"Les droites y = 2x + 1 et y = 2x − 3 sont :","parallèles",["sécantes en (0 ; 1)","confondues","perpendiculaires"],"Même coefficient directeur 2, ordonnées à l'origine différentes.",{pieges:{"perpendiculaires":"Même pente signifie même direction : elles sont parallèles.","confondues":"Les ordonnées à l'origine 1 et −3 diffèrent : elles ne se superposent pas."}}],
  [3,"Point d'intersection des droites y = 2x − 1 et y = −x + 5 :","(2 ; 3)",["(3 ; 5)","(2 ; 5)","(4/3 ; 5/3)"],"2x − 1 = −x + 5 donne 3x = 6, x = 2, puis y = 2 × 2 − 1 = 3.",{pieges:{"(2 ; 5)":"Une fois x = 2 trouvé, on calcule y avec une équation : y = 2 × 2 − 1 = 3."}}],
  [3,"Une droite passe par (2 ; 1) et (2 ; 6). Son équation :","x = 2",["y = 2","y = 2x + 1","elle n'en a pas"],"Même abscisse : la droite est verticale.",{pieges:{"y = 2":"Les deux points ont la même abscisse : la droite est verticale, d'équation x = 2."}}]],
 idees:[["Factoriser, c'est sortir le facteur commun de chaque terme","factoris+commun"],["ax + b a le signe de a à droite de sa racine","signe+racine|annule"],["La pente d'une droite est le quotient de la variation de y par celle de x","pente|coefficient directeur+variation|delta|difference"],["Deux droites de même pente sont parallèles","parallele+pente|coefficient"]]
},
/* ───────────── RAISONNER ───────────── */
{id:"ma-logique", dom:"Raisonner", icone:"🧩", titre:"Ensembles et logique",
 cles:["ensemble","élément","appartient","inclus","sous-ensemble","intersection","réunion","complémentaire","ensemble vide","cardinal","card","produit cartésien","couple","implication","réciproque","contraposée","équivalence","condition nécessaire","condition suffisante","contre-exemple","négation","quantificateur","pour tout","il existe","raisonnement par l'absurde","disjonction des cas","identité","inconnue","paramètre"],
 accroche:"« Si tu as 18 ans, tu peux voter. » Est-ce que « tu peux voter » prouve que tu as 18 ans ? La logique sert à ne pas se faire piéger par les phrases.",
 etages:[
  {t:"L'essentiel",c:"Cours",h:`<p>Chère lectrice, pourquoi les mathématiciens parlent-ils d'ensembles ? Parce qu'il faut savoir de quoi l'on parle avant de dire quoi que ce soit de vrai.</p>
<ul><li><b>Appartenance</b> : 3 ∈ {1 ; 2 ; 3} (un élément appartient à un ensemble).</li>
<li><b>Inclusion</b> : {1 ; 2} ⊂ {1 ; 2 ; 3} (un ensemble est inclus dans un autre). Ø est l'ensemble vide.</li>
<li><b>Intersection</b> A ∩ B : les éléments communs (« et »). <b>Réunion</b> A ∪ B : ceux qui sont dans l'un <i>ou</i> l'autre, ou les deux.</li>
<li><b>Complémentaire</b> de A dans E, noté E \ A (ou A barre en probabilités) : ce qui est dans E mais pas dans A.</li>
<li><b>Card(A)</b> : le nombre d'éléments de A, s'il est fini.</li>
<li><b>Couple</b> (<i>a</i> ; <i>b</i>) : l'ordre compte. Le <b>produit cartésien</b> A × B est l'ensemble des couples (<i>a</i> ; <i>b</i>) avec <i>a</i> ∈ A et <i>b</i> ∈ B.</li></ul>
<div class="ex">A = {1 ; 2 ; 3 ; 4}, B = {3 ; 4 ; 5} : A ∩ B = {3 ; 4}, A ∪ B = {1 ; 2 ; 3 ; 4 ; 5}, Card(A) = 4.</div>
<svg viewBox="0 0 300 160" width="100%" style="max-height:190px" role="img"><title>Deux ensembles A et B qui se chevauchent ; la zone commune est l'intersection</title><defs><clipPath id="maClipA"><circle cx="115" cy="80" r="60"/></clipPath></defs><circle cx="185" cy="80" r="60" fill="currentColor" opacity="0.35" clip-path="url(#maClipA)"/><g fill="none" stroke="currentColor" stroke-width="2"><circle cx="115" cy="80" r="60"/><circle cx="185" cy="80" r="60"/></g><g fill="currentColor" font-size="14" text-anchor="middle"><text x="80" y="85">A</text><text x="220" y="85">B</text><text x="150" y="85">A ∩ B</text></g></svg>
<p>En mathématiques, « ou » est <b>inclusif</b> : « <i>x</i> &lt; 0 ou <i>x</i> &gt; −5 » est vrai pour <i>x</i> = −1, qui vérifie les deux.</p>`},
  {t:"Approfondir",c:"Cours",h:`<p><b>Implication</b> « si P, alors Q » (P ⇒ Q). Sa <b>réciproque</b> est « si Q, alors P » ; elle peut être fausse. « Si ABCD est un carré, c'est un losange » est vraie, la réciproque est fausse.</p>
<p>Sa <b>contraposée</b> est « si non Q, alors non P » : elle est <b>toujours équivalente</b> à l'implication. « S'il pleut, le sol est mouillé » équivaut à « si le sol n'est pas mouillé, il ne pleut pas ».</p>
<p>Si P ⇒ Q, on dit que P est une <b>condition suffisante</b> pour Q, et Q une <b>condition nécessaire</b> pour P. Si les deux implications sont vraies, P et Q sont <b>équivalentes</b> (P ⇔ Q).</p>
<p><b>Quantificateurs</b> : « pour tout » et « il existe ». Ils sont souvent cachés : « un carré est positif » veut dire « pour tout réel <i>x</i>, <i>x</i>² ≥ 0 ». Un seul <b>contre-exemple</b> suffit à prouver qu'une phrase « pour tout » est fausse.</p>
<p><b>Négations</b> :</p>
<ul><li>non(pour tout <i>x</i>, P) = il existe <i>x</i> tel que non P ;</li>
<li>non(il existe <i>x</i> tel que P) = pour tout <i>x</i>, non P ;</li>
<li>non(P et Q) = non P ou non Q ; non(P ou Q) = non P et non Q.</li></ul>
<p><b>Statut des égalités</b> : (<i>a</i> + <i>b</i>)² = <i>a</i>² + 2<i>ab</i> + <i>b</i>² est une <b>identité</b> (vraie pour toutes valeurs) ; 2<i>x</i> + 1 = 7 est une <b>équation</b> (<i>x</i> est une inconnue). Dans <i>y</i> = <i>mx</i> + 2, <i>x</i> est une variable et <i>m</i> un paramètre.</p>`},
  {t:"Niveau bac",c:"Méthodes",h:`<p>Trois façons de raisonner sont au programme.</p>
<ol><li><b>Disjonction des cas</b>. Montrer que <i>n</i>(<i>n</i> + 1) est pair pour tout entier <i>n</i> : si <i>n</i> est pair, le produit l'est ; si <i>n</i> est impair, <i>n</i> + 1 est pair, donc le produit aussi. Les deux cas couvrent tout.</li>
<li><b>Contraposée</b>. Montrer « si <i>n</i>² est pair, alors <i>n</i> est pair » : on prouve plutôt « si <i>n</i> est impair, alors <i>n</i>² est impair ». Si <i>n</i> = 2<i>k</i> + 1, <i>n</i>² = 4<i>k</i>² + 4<i>k</i> + 1 = 2(2<i>k</i>² + 2<i>k</i>) + 1, impair.</li>
<li><b>Par l'absurde</b>. On suppose le contraire de ce qu'on veut montrer et l'on aboutit à une contradiction. Exemple : c'est ainsi que l'on prouve, dans la lettre sur le nombre dérivé, que la fonction racine carrée n'est pas dérivable en 0.</li></ol>
<p><b>Pièges</b> :</p>
<ul><li>Confondre réciproque et contraposée.</li>
<li>Croire qu'un exemple démontre une phrase « pour tout » : il faut une preuve générale. En revanche un contre-exemple suffit à la réfuter.</li>
<li>Nier « tous » par « aucun » : la négation de « tous les élèves ont un téléphone » est « au moins un élève n'en a pas ».</li>
<li>Oublier le cas d'égalité : la négation de <i>x</i>² &lt; 0 est <i>x</i>² ≥ 0.</li></ul>
<p><b>À quoi ça sert ?</b> À rédiger une démonstration, mais aussi à lire un contrat, un sondage ou un argument politique sans confondre « nécessaire » et « suffisant ».</p>
<p>À très bientôt pour la lettre suivante.</p>`}],
 retiens:"∩ = « et », ∪ = « ou » inclusif. Une implication équivaut à sa contraposée, pas à sa réciproque. Un contre-exemple suffit à réfuter un « pour tout » ; la négation de « pour tout… » est « il existe… tel que non… ».",
 ex:[
  [1,"A = {1 ; 2 ; 3 ; 4} et B = {3 ; 4 ; 5}. A ∩ B =","{3 ; 4}",["{1 ; 2 ; 3 ; 4 ; 5}","{1 ; 2}","{5}"],"Les éléments communs.",{pieges:{"{1 ; 2 ; 3 ; 4 ; 5}":"C'est la réunion A ∪ B ; l'intersection ne garde que les éléments communs."}}],
  [1,"Avec les mêmes ensembles, A ∪ B =","{1 ; 2 ; 3 ; 4 ; 5}",["{3 ; 4}","{1 ; 2 ; 5}","{1 ; 2 ; 3 ; 4}"],"Tous les éléments de A ou de B, sans répétition."],
  [1,"A = {1 ; 2 ; 3 ; 4}. Card(A) =","4",["3","5","10"],"A a quatre éléments.",{pieges:{"10":"Card compte les éléments, il ne les additionne pas."}}],
  [1,"Le symbole ⊂ signifie :","est inclus dans",["appartient à","intersection","est égal à"],"⊂ relie deux ensembles.",{pieges:{"appartient à":"« Appartient » se note ∈ et relie un élément à un ensemble."}}],
  [1,"L'affirmation « 2 ∈ [0 ; 1] » est :","fausse",["vraie","mal écrite","ni vraie ni fausse"],"2 > 1 : 2 n'est pas dans l'intervalle."],
  [1,"E = {1 ; 2 ; 3 ; 4 ; 5 ; 6} et A = {2 ; 4 ; 6}. E \\ A =","{1 ; 3 ; 5}",["{2 ; 4 ; 6}","Ø","{1 ; 2 ; 3 ; 4 ; 5 ; 6}"],"Ce qui est dans E mais pas dans A."],
  [2,"Réciproque de « si x = 2, alors x² = 4 » :","si x² = 4, alors x = 2",["si x ≠ 2, alors x² ≠ 4","si x² ≠ 4, alors x ≠ 2","x = 2 et x² = 4"],"On échange hypothèse et conclusion. Elle est fausse (x = −2).",{pieges:{"si x² ≠ 4, alors x ≠ 2":"C'est la contraposée : on nie et on échange. La réciproque échange seulement."}}],
  [2,"Contraposée de « s'il pleut, le sol est mouillé » :","si le sol n'est pas mouillé, il ne pleut pas",["s'il ne pleut pas, le sol n'est pas mouillé","si le sol est mouillé, il pleut","il pleut et le sol est sec"],"Non Q ⇒ non P.",{pieges:{"s'il ne pleut pas, le sol n'est pas mouillé":"Nier sans échanger ne donne pas une phrase équivalente : un arrosage mouille le sol sans pluie."}}],
  [2,"Négation de « tous les élèves ont un téléphone » :","au moins un élève n'a pas de téléphone",["aucun élève n'a de téléphone","un seul élève n'a pas de téléphone","au moins un élève a un téléphone"],"Non(pour tout, P) = il existe, non P.",{pieges:{"aucun élève n'a de téléphone":"« Aucun » est bien plus fort : il suffit d'un seul élève sans téléphone pour que « tous » soit faux."}}],
  [2,"Un contre-exemple à « pour tout réel x, x² > x » :","x = 1/2",["x = 2","x = 3","x = −1"],"(1/2)² = 1/4 < 1/2."],
  [2,"« x > 3 » est, pour « x > 1 », une condition :","suffisante",["nécessaire","nécessaire et suffisante","ni nécessaire ni suffisante"],"x > 3 ⇒ x > 1, mais x = 2 vérifie x > 1 sans x > 3."],
  [2,"L'égalité (a + b)² = a² + 2ab + b² est :","une identité",["une équation","une inéquation","une définition"],"Elle est vraie pour toutes les valeurs de a et b."],
  [2,"Nombre de couples dans {0 ; 1} × {a ; b} :","4",["2","3","8"],"(0 ; a), (0 ; b), (1 ; a), (1 ; b) : 2 × 2 = 4."],
  [3,"Négation de « il existe un réel x tel que x² < 0 » :","pour tout réel x, x² ≥ 0",["pour tout réel x, x² < 0","il existe un réel x tel que x² ≥ 0","pour tout réel x, x² > 0"],"Il existe devient pour tout, < devient ≥.",{pieges:{"pour tout réel x, x² > 0":"La négation de < est ≥ : le cas d'égalité (x = 0) doit être inclus."}}],
  [3,"Pour montrer « si n² est pair, alors n est pair », on prouve plus simplement :","si n est impair, alors n² est impair",["si n est pair, alors n² est pair","n² est pair pour tout n","l'exemple n = 4"],"C'est la contraposée, équivalente.",{pieges:{"si n est pair, alors n² est pair":"C'est la réciproque : elle est vraie, mais ne démontre pas l'implication demandée."}}],
  [3,"Pour démontrer que n(n + 1) est pair pour tout entier n, on utilise :","une disjonction des cas",["un contre-exemple","la vérification pour n = 1, 2, 3","l'absurde sur n = 0"],"Cas n pair, cas n impair : tout est couvert."],
  [3,"Un raisonnement par l'absurde commence par :","supposer le contraire de ce qu'on veut montrer",["supposer ce qu'on veut montrer","chercher un exemple","écrire la réciproque"],"On aboutit ensuite à une contradiction."],
  [3,"« Si ABCD est un carré, alors c'est un losange. » Implication et réciproque :","vraie, réciproque fausse",["vraie, réciproque vraie","fausse, réciproque fausse","fausse, réciproque vraie"],"Un losange non carré est un contre-exemple à la réciproque."]],
 idees:[["L'intersection correspond à et, la réunion à ou inclusif","intersection+reunion"],["Une implication équivaut à sa contraposée, pas à sa réciproque","contraposee+reciproque"],["Un contre-exemple suffit à montrer qu'une phrase pour tout est fausse","contre-exemple|contre exemple"],["La négation de pour tout est il existe","negation+existe"]]
},
/* ───────────── ALGÈBRE ───────────── */
{id:"ma-suites", dom:"Algèbre", icone:"🔢", titre:"Suites numériques",
 cles:["suite","suite numérique","terme","indice","u_n","un","u(n)","récurrence","formule explicite","terme général","premier terme","croissante","décroissante","sens de variation","limite","seuil","nombres figurés","syracuse","fibonacci","liste","python","append","range","boucle","algorithme"],
 accroche:"Tu mets 2 € de côté, puis chaque semaine un peu plus. Ou bien une rumeur double chaque jour. Dès qu'une grandeur évolue par étapes, on a une suite.",
 etages:[
  {t:"L'essentiel",c:"Cours",h:`<p>Chère lectrice, pourquoi inventer les suites alors que les fonctions existent ? Parce que beaucoup de phénomènes avancent <b>par sauts</b> : une semaine, une année, une génération. Une suite est une liste infinie de nombres numérotés : <i>u</i><sub>0</sub>, <i>u</i><sub>1</sub>, <i>u</i><sub>2</sub>… Le nombre <i>u<sub>n</sub></i> est le <b>terme d'indice <i>n</i></b>. On note la suite (<i>u<sub>n</sub></i>) ou (<i>u</i>(<i>n</i>)).</p>
<p>Trois façons de la fabriquer :</p>
<ul><li><b>Formule explicite</b> <i>u<sub>n</sub></i> = <i>f</i>(<i>n</i>) : on calcule directement n'importe quel terme. Avec <i>u<sub>n</sub></i> = 3<i>n</i> + 1, <i>u</i><sub>4</sub> = 13.</li>
<li><b>Récurrence</b> <i>u</i><sub><i>n</i>+1</sub> = <i>f</i>(<i>u<sub>n</sub></i>) et un premier terme : chaque terme se calcule à partir du précédent, comme des marches. Avec <i>u</i><sub>0</sub> = 2 et <i>u</i><sub><i>n</i>+1</sub> = 2<i>u<sub>n</sub></i> − 1 : <i>u</i><sub>1</sub> = 3, <i>u</i><sub>2</sub> = 5.</li>
<li><b>Motif</b> : nombre de points dans des figures qui grandissent. Les nombres triangulaires 1, 3, 6, 10, 15… comptent les billes d'un triangle de plus en plus grand.</li></ul>
<div class="ex">Attention aux écritures : <i>u</i><sub><i>n</i>+1</sub> est le terme suivant ; <i>u<sub>n</sub></i> + 1 est le terme augmenté de 1. Pour <i>u<sub>n</sub></i> = <i>n</i>², <i>u</i><sub><i>n</i>+1</sub> = (<i>n</i> + 1)², mais <i>u<sub>n</sub></i> + 1 = <i>n</i>² + 1.</div>`},
  {t:"Approfondir",c:"Cours",h:`<p><b>Sens de variation</b>. La suite est croissante si <i>u</i><sub><i>n</i>+1</sub> ≥ <i>u<sub>n</sub></i> pour tout <i>n</i>, décroissante si <i>u</i><sub><i>n</i>+1</sub> ≤ <i>u<sub>n</sub></i>. Méthode : étudier le <b>signe de <i>u</i><sub><i>n</i>+1</sub> − <i>u<sub>n</sub></i></b>. Si <i>u<sub>n</sub></i> = <i>f</i>(<i>n</i>) avec <i>f</i> monotone sur [0 ; +∞[, la suite a le même sens que <i>f</i>.</p>
<div class="ex"><i>u<sub>n</sub></i> = 2 + 1/<i>n</i> (<i>n</i> ≥ 1) : <i>u</i><sub><i>n</i>+1</sub> − <i>u<sub>n</sub></i> = 1/(<i>n</i> + 1) − 1/<i>n</i> = −1/(<i>n</i>(<i>n</i> + 1)) &lt; 0 : décroissante.</div>
<p><b>Limite, intuitivement</b>. Que deviennent les termes quand <i>n</i> devient très grand ?</p>
<ul><li>1/(<i>n</i> + 1) se rapproche autant qu'on veut de 0 : limite 0.</li>
<li><i>n</i>² − 10 dépasse tout nombre : limite +∞.</li>
<li>(−1)<sup><i>n</i></sup> oscille entre 1 et −1 : pas de limite.</li></ul>
<svg viewBox="0 0 300 180" width="100%" style="max-height:210px" role="img"><title>Termes de la suite u0 = 0, u(n+1) = 0,5 u(n) + 2 : 0 ; 2 ; 3 ; 3,5 ; 3,75 ; 3,875 qui se rapprochent de 4</title><g stroke="currentColor" fill="none"><line x1="30" y1="160" x2="290" y2="160"/><line x1="30" y1="10" x2="30" y2="165"/><line x1="30" y1="40" x2="290" y2="40" stroke-dasharray="5 4"/></g><g fill="currentColor"><circle cx="40" cy="160" r="4"/><circle cx="85" cy="100" r="4"/><circle cx="130" cy="70" r="4"/><circle cx="175" cy="55" r="4"/><circle cx="220" cy="47.5" r="4"/><circle cx="265" cy="43.75" r="4"/></g><g fill="currentColor" font-size="12"><text x="8" y="44">4</text><text x="8" y="164">0</text><text x="200" y="30">limite 4</text><text x="270" y="176">n</text></g></svg>
<p>Ici <i>u</i><sub>0</sub> = 0 et <i>u</i><sub><i>n</i>+1</sub> = 0,5<i>u<sub>n</sub></i> + 2 : on observe 0 ; 2 ; 3 ; 3,5 ; 3,75 ; 3,875… On <b>conjecture</b> une limite égale à 4 (la démonstration viendra en terminale).</p>`},
  {t:"Niveau bac",c:"Méthodes",h:`<p><b>Les listes en Python</b> sont l'outil naturel des suites. Une liste s'écrit entre crochets, ses indices commencent à 0, <code>L.append(x)</code> ajoute <i>x</i> à la fin, <code>L[-1]</code> est le dernier élément.</p>
<pre><code>def termes(n):
    u = 0
    L = [u]
    for k in range(n):
        u = 0.5*u + 2
        L.append(u)
    return L</code></pre>
<p><code>termes(3)</code> renvoie <code>[0, 2.0, 3.0, 3.5]</code> : <code>range(n)</code> fait <i>n</i> tours (de 0 à <i>n</i> − 1). En compréhension : <code>[n**2 for n in range(5)]</code> donne <code>[0, 1, 4, 9, 16]</code>, et <code>[k for k in range(10) if k % 3 == 0]</code> donne <code>[0, 3, 6, 9]</code>.</p>
<p><b>Recherche de seuil</b> : premier <i>n</i> tel que <i>u<sub>n</sub></i> ≥ 3,9.</p>
<pre><code>def seuil():
    u, n = 0, 0
    while u &lt; 3.9:
        u = 0.5*u + 2
        n = n + 1
    return n</code></pre>
<p>Elle renvoie 6 (<i>u</i><sub>5</sub> = 3,875 et <i>u</i><sub>6</sub> = 3,9375). Fibonacci : <code>F = [1, 1]</code> puis répéter <code>F.append(F[-1] + F[-2])</code> donne 1, 1, 2, 3, 5, 8…</p>
<p><b>Pièges</b> : décaler les indices (<i>u</i><sub>0</sub> est le 1<sup>er</sup> terme), confondre <i>u</i><sub><i>n</i>+1</sub> et <i>u<sub>n</sub></i> + 1, conclure sur le sens de variation avec seulement <i>u</i><sub>0</sub> et <i>u</i><sub>1</sub>.</p>
<p><b>À quoi ça sert ?</b> Prévoir une épargne, une population, le nombre d'abonnés ; et toute simulation pas à pas sur ordinateur.</p>
<p>À très bientôt pour la lettre suivante.</p>`}],
 retiens:"Une suite se définit par une formule explicite, par récurrence ou par un motif. Pour le sens de variation, on étudie le signe de u(n+1) − u(n). La limite se conjecture en observant les termes pour n grand ; en Python, une liste et une boucle produisent les termes.",
 ex:[
  [1,"u<sub>n</sub> = 3n + 1. Calculer u<sub>4</sub>.","13",["12","7","16"],"3 × 4 + 1 = 13.",{pieges:{"16":"16 = 3 × 5 + 1 est u<sub>5</sub> : l'indice est la valeur de n, pas le rang compté à partir de 1."}}],
  [1,"u<sub>0</sub> = 2 et u<sub>n+1</sub> = 2u<sub>n</sub> − 1. Calculer u<sub>2</sub>.","5",["3","9","4"],"u<sub>1</sub> = 3, puis u<sub>2</sub> = 2 × 3 − 1 = 5.",{pieges:{"3":"3 est u<sub>1</sub> : il faut répéter le calcul une fois de plus."}}],
  [1,"u<sub>n</sub> = n². Alors u<sub>n+1</sub> =","(n + 1)²",["n² + 1","n² + 2n","2n + 1"],"On remplace n par n + 1.",{pieges:{"n² + 1":"C'est u<sub>n</sub> + 1 : le terme suivant s'obtient en remplaçant n par n + 1."}}],
  [1,"Nombres triangulaires : 1, 3, 6, 10. Le suivant :","15",["14","13","16"],"On ajoute 2, 3, 4, puis 5."],
  [1,"Une suite donnée par u<sub>n+1</sub> = f(u<sub>n</sub>) et u<sub>0</sub> est définie :","par récurrence",["explicitement","par un motif","graphiquement"],"Chaque terme dépend du précédent."],
  [1,"u<sub>n</sub> = 5 − 2n. La suite est :","décroissante",["croissante","constante","ni croissante ni décroissante"],"u<sub>n+1</sub> − u<sub>n</sub> = −2 < 0."],
  [2,"Pour tout n, u<sub>n+1</sub> − u<sub>n</sub> = n² + 1. La suite est :","croissante",["décroissante","constante","on ne peut pas savoir"],"n² + 1 > 0 pour tout n."],
  [2,"Limite intuitive de u<sub>n</sub> = 1/(n + 1) :","0",["1","+∞","pas de limite"],"Le dénominateur grandit sans fin."],
  [2,"La suite u<sub>n</sub> = (−1)<sup>n</sup> :","n'a pas de limite",["tend vers 0","tend vers 1","tend vers −1"],"Elle oscille entre 1 et −1."],
  [2,"Limite intuitive de u<sub>n</sub> = n² − 10 :","+∞",["−10","0","pas de limite"],"n² dépasse tout nombre."],
  [2,"u<sub>n</sub> = 2 + 1/n pour n ≥ 1. La suite est :","décroissante",["croissante","constante","alternée"],"1/n diminue quand n augmente.",{pieges:{"croissante":"n augmente mais 1/n diminue : ajouter un nombre de plus en plus petit fait décroître la suite."}}],
  [2,"u<sub>0</sub> = 1 et u<sub>n+1</sub> = u<sub>n</sub> + 2n. Calculer u<sub>3</sub>.","7",["9","5","13"],"u<sub>1</sub> = 1 + 0 = 1, u<sub>2</sub> = 1 + 2 = 3, u<sub>3</sub> = 3 + 4 = 7."],
  [3,"Que renvoie [n**2 for n in range(5)] ?","[0, 1, 4, 9, 16]",["[1, 4, 9, 16, 25]","[0, 1, 4, 9, 16, 25]","[0, 2, 4, 6, 8]"],"range(5) parcourt 0, 1, 2, 3, 4.",{pieges:{"[1, 4, 9, 16, 25]":"range(5) commence à 0 et s'arrête à 4.","[0, 1, 4, 9, 16, 25]":"range(5) ne contient pas 5 : cinq valeurs, de 0 à 4."}}],
  [3,"L = [3, 7, 2] puis L.append(5). Que vaut L[1] ?","7",["3","5","2"],"Les indices commencent à 0 : L[1] est le 2<sup>e</sup> élément.",{pieges:{"3":"3 est L[0] : en Python le premier élément a l'indice 0."}}],
  [3,"u<sub>0</sub> = 0 et u<sub>n+1</sub> = 0,5u<sub>n</sub> + 2. Plus petit n tel que u<sub>n</sub> ≥ 3,9 :","6",["5","7","4"],"u<sub>5</sub> = 3,875 < 3,9 et u<sub>6</sub> = 3,9375."],
  [3,"Que renvoie [k for k in range(10) if k % 3 == 0] ?","[0, 3, 6, 9]",["[3, 6, 9]","[1, 4, 7]","[0, 1, 2]"],"Les entiers de 0 à 9 divisibles par 3, 0 compris."],
  [3,"F = [1, 1], puis 4 fois F.append(F[-1] + F[-2]). Dernier élément :","8",["5","13","6"],"1, 1, 2, 3, 5, 8."],
  [3,"Pour prouver qu'une suite est croissante, on étudie le signe de :","u<sub>n+1</sub> − u<sub>n</sub> pour tout n",["u<sub>n</sub>","u<sub>n+1</sub> + u<sub>n</sub>","u<sub>1</sub> − u<sub>0</sub> seulement"],"La comparaison doit valoir pour tout n.",{pieges:{"u<sub>1</sub> − u<sub>0</sub> seulement":"Deux termes ne suffisent pas : la suite pourrait ensuite redescendre."}}]],
 idees:[["Une suite peut être définie explicitement ou par récurrence","explicite+recurrence"],["Pour le sens de variation on étudie le signe de la différence entre deux termes consécutifs","signe+difference|consecutif|u n+1"],["On conjecture une limite en regardant les termes pour n grand","limite"],["En Python on stocke les termes dans une liste avec append","liste|append"]]
},
{id:"ma-suites-ag", dom:"Algèbre", icone:"🪜", titre:"Suites arithmétiques et géométriques",
 cles:["suite arithmétique","suite géométrique","raison","premier terme","terme général","u_n=u_0+nr","u_n=u_0q^n","somme des termes","1+2+...+n","1+q+...+q^n","nombre de termes","croissance linéaire","croissance exponentielle","intérêts composés","capital","taux fixe","modélisation","sens de variation"],
 accroche:"Mettre 10 € de côté chaque semaine, ou voir ses abonnés grandir de 3 % par semaine : au début, ça se ressemble ; au bout d'un an, plus du tout. Ajouter ou multiplier, toute la différence est là.",
 etages:[
  {t:"L'essentiel",c:"Cours",h:`<p>Chère lectrice, pourquoi deux familles de suites méritent-elles un nom ? Parce qu'elles décrivent les deux manières les plus simples de grandir : <b>en ajoutant</b> toujours la même quantité, ou <b>en multipliant</b> toujours par le même nombre.</p>
<ul><li><b>Arithmétique</b> de raison <i>r</i> : <i>u</i><sub><i>n</i>+1</sub> = <i>u<sub>n</sub></i> + <i>r</i>. Terme général : <i>u<sub>n</sub></i> = <i>u</i><sub>0</sub> + <i>nr</i>, et plus généralement <i>u<sub>n</sub></i> = <i>u<sub>p</sub></i> + (<i>n</i> − <i>p</i>)<i>r</i>.</li>
<li><b>Géométrique</b> de raison <i>q</i> : <i>u</i><sub><i>n</i>+1</sub> = <i>q</i> × <i>u<sub>n</sub></i>. Terme général : <i>u<sub>n</sub></i> = <i>u</i><sub>0</sub> × <i>q<sup>n</sup></i>.</li></ul>
<div class="ex">Tirelire : 50 € puis +10 € par semaine : <i>u<sub>n</sub></i> = 50 + 10<i>n</i> (arithmétique, <i>r</i> = 10). Abonnés : 1 000 puis +3 % par semaine : <i>v<sub>n</sub></i> = 1 000 × 1,03<sup><i>n</i></sup> (géométrique, <i>q</i> = 1,03).</div>
<p>Reconnaître : différences constantes → arithmétique (7, 4, 1, −2 : <i>r</i> = −3) ; quotients constants → géométrique (2, 6, 18, 54 : <i>q</i> = 3). Une évolution à <b>taux fixe</b> <i>t</i> est toujours géométrique de raison 1 + <i>t</i> (voir la lettre sur les taux d'évolution).</p>
<svg viewBox="0 0 300 170" width="100%" style="max-height:200px" role="img"><title>Comparaison : suite arithmétique 1, 3, 5, 7, 9 et suite géométrique 1, 2, 4, 8, 16</title><g stroke="currentColor"><line x1="20" y1="150" x2="290" y2="150"/></g><g fill="currentColor" opacity="0.35"><rect x="30" y="142" width="18" height="8"/><rect x="80" y="126" width="18" height="24"/><rect x="130" y="110" width="18" height="40"/><rect x="180" y="94" width="18" height="56"/><rect x="230" y="78" width="18" height="72"/></g><g fill="currentColor" opacity="0.75"><rect x="50" y="142" width="18" height="8"/><rect x="100" y="134" width="18" height="16"/><rect x="150" y="118" width="18" height="32"/><rect x="200" y="86" width="18" height="64"/><rect x="250" y="22" width="18" height="128"/></g><g fill="currentColor" font-size="11"><text x="30" y="20">clair : +2 à chaque pas</text><text x="30" y="34">foncé : ×2 à chaque pas</text></g></svg>`},
  {t:"Approfondir",c:"Cours",h:`<p><b>Démonstrations du terme général</b>. Arithmétique : pour aller de <i>u</i><sub>0</sub> à <i>u<sub>n</sub></i>, on ajoute <i>n</i> fois <i>r</i>. Géométrique : on multiplie <i>n</i> fois par <i>q</i>.</p>
<p><b>Somme 1 + 2 + … + <i>n</i></b>. On écrit la somme S deux fois, à l'endroit puis à l'envers, et on additionne colonne par colonne : chaque colonne vaut <i>n</i> + 1, et il y a <i>n</i> colonnes. Donc 2S = <i>n</i>(<i>n</i> + 1) et <b>S = <i>n</i>(<i>n</i> + 1)/2</b>. Ainsi 1 + 2 + … + 100 = 5 050.</p>
<p><b>Somme 1 + <i>q</i> + … + <i>q<sup>n</sup></i></b> (<i>q</i> ≠ 1). Soit S cette somme ; <i>q</i>S = <i>q</i> + <i>q</i>² + … + <i>q</i><sup><i>n</i>+1</sup>. En soustrayant, presque tout disparaît : S − <i>q</i>S = 1 − <i>q</i><sup><i>n</i>+1</sup>, donc <b>S = (1 − <i>q</i><sup><i>n</i>+1</sup>)/(1 − <i>q</i>)</b>. Attention : cette somme a <i>n</i> + 1 termes. Exemple : 1 + 2 + … + 2<sup>9</sup> = 2<sup>10</sup> − 1 = 1 023. Au XIV<sup>e</sup> siècle, Nicole Oresme calculait déjà de telles sommes.</p>
<p><b>Sens de variation</b>. Arithmétique : croissante si <i>r</i> &gt; 0, décroissante si <i>r</i> &lt; 0. Géométrique avec <i>u</i><sub>0</sub> &gt; 0 : croissante si <i>q</i> &gt; 1, décroissante si 0 &lt; <i>q</i> &lt; 1. Si <i>u</i><sub>0</sub> &lt; 0, c'est l'inverse ; si <i>q</i> &lt; 0, les signes alternent.</p>
<p><b>Liens</b> : les points (<i>n</i> ; <i>u<sub>n</sub></i>) d'une suite arithmétique sont alignés (fonction affine) ; une suite géométrique est la version « à pas entiers » de l'exponentielle (voir la lettre sur la fonction exponentielle). Si 0 &lt; <i>q</i> &lt; 1, <i>q<sup>n</sup></i> semble tendre vers 0 ; si <i>q</i> &gt; 1, vers +∞.</p>`},
  {t:"Niveau bac",c:"Méthodes",h:`<p><b>Modéliser</b> : « augmente de 30 € par mois » → arithmétique ; « augmente de 3 % par an » → géométrique de raison 1,03 ; « perd 20 % par heure » → géométrique de raison 0,8.</p>
<p><b>Somme de termes consécutifs d'une suite arithmétique</b> : S = (nombre de termes) × (premier + dernier)/2. Le nombre de termes de <i>u<sub>p</sub></i> à <i>u<sub>n</sub></i> est <i>n</i> − <i>p</i> + 1.</p>
<div class="ex"><i>u</i><sub>0</sub> = 2, <i>r</i> = 3. <i>u</i><sub>0</sub> + … + <i>u</i><sub>9</sub> : 10 termes, <i>u</i><sub>9</sub> = 2 + 27 = 29, S = 10 × 31/2 = 155.</div>
<p><b>Somme géométrique</b> : on factorise par le premier terme. 3 + 6 + 12 + … + 384 = 3(1 + 2 + … + 2<sup>7</sup>) = 3 × (2<sup>8</sup> − 1) = 3 × 255 = 765.</p>
<div class="ex">Capital à intérêts composés : 1 000 € à 3 % par an donne <i>C<sub>n</sub></i> = 1 000 × 1,03<sup><i>n</i></sup>. Médicament éliminé à 20 % par heure, 100 mg au départ : 100 × 0,8² = 64 mg après 2 h.</div>
<p><b>Pièges</b> : compter les termes (de <i>u</i><sub>5</sub> à <i>u</i><sub>20</sub>, il y en a 16) ; prendre 0,2 au lieu de 0,8 pour une baisse de 20 % ; conclure « croissante » pour <i>q</i> &gt; 1 sans regarder le signe de <i>u</i><sub>0</sub>.</p>
<p><b>À quoi ça sert ?</b> Prêts, épargne, amortissement d'un scooter, croissance de bactéries, décroissance radioactive, viralité d'une vidéo.</p>
<p>À très bientôt pour la lettre suivante.</p>`}],
 retiens:"Arithmétique : on ajoute r, u(n) = u(0) + nr. Géométrique : on multiplie par q, u(n) = u(0)qⁿ. 1 + 2 + … + n = n(n + 1)/2 et 1 + q + … + qⁿ = (1 − qⁿ⁺¹)/(1 − q) pour q ≠ 1.",
 ex:[
  [1,"Suite arithmétique : u<sub>0</sub> = 4, r = 3. Calculer u<sub>10</sub>.","34",["37","7","12"],"4 + 10 × 3 = 34."],
  [1,"Suite géométrique : u<sub>0</sub> = 5, q = 2. Calculer u<sub>3</sub>.","40",["30","11","80"],"5 × 2³ = 40.",{pieges:{"11":"Tu as ajouté 3 × 2 comme pour une suite arithmétique : ici on multiplie.","80":"u<sub>3</sub> = u<sub>0</sub> × q³ : l'exposant est l'indice, 3."}}],
  [1,"La suite 2, 6, 18, 54… est :","géométrique de raison 3",["arithmétique de raison 4","géométrique de raison 4","arithmétique de raison 3"],"Chaque terme est le triple du précédent."],
  [1,"Suite arithmétique 7, 4, 1, −2… Sa raison :","−3",["3","−2","4/7"],"4 − 7 = −3."],
  [1,"50 € puis +10 € par semaine. Modèle :","suite arithmétique de raison 10",["suite géométrique de raison 10","suite géométrique de raison 1,1","suite arithmétique de raison 50"],"On ajoute une quantité fixe."],
  [1,"Une population augmente de 2 % par an. Modèle :","suite géométrique de raison 1,02",["suite géométrique de raison 0,02","suite arithmétique de raison 2","suite géométrique de raison 2"],"Taux fixe : multiplier par 1 + 0,02.",{pieges:{"suite géométrique de raison 0,02":"Multiplier par 0,02 ferait presque disparaître la population : la raison est 1 + t."}}],
  [2,"1 + 2 + … + 100 =","5050",["10100","5000","100"],"100 × 101/2 = 5 050.",{pieges:{"10100":"C'est 2S : on a oublié de diviser par 2."}}],
  [2,"1 + 2 + 4 + … + 2<sup>9</sup> =","1023",["1024","512","2047"],"(2<sup>10</sup> − 1)/(2 − 1) = 1 023."],
  [2,"Suite arithmétique avec u<sub>3</sub> = 11 et u<sub>7</sub> = 23. Raison :","3",["4","12","2"],"(23 − 11)/(7 − 3) = 3.",{pieges:{"12":"12 est l'écart sur 4 pas : il faut diviser par le nombre de pas."}}],
  [2,"Suite géométrique : u<sub>0</sub> = −2, q = 3. Elle est :","décroissante",["croissante","constante","ni croissante ni décroissante"],"−2, −6, −18… : de plus en plus négatifs.",{pieges:{"croissante":"q > 1 donne une suite croissante seulement si u<sub>0</sub> > 0."}}],
  [2,"Suite géométrique : u<sub>0</sub> = 8, q = 0,5. Limite intuitive :","0",["8","4","−∞"],"8, 4, 2, 1, 0,5… se rapprochent de 0."],
  [2,"u<sub>n</sub> = 3 − 2n définit une suite :","arithmétique de raison −2",["géométrique de raison −2","arithmétique de raison 3","arithmétique de raison 2"],"u<sub>n+1</sub> − u<sub>n</sub> = −2."],
  [2,"Pour q ≠ 1, 1 + q + … + q<sup>n</sup> =","(1 − q<sup>n+1</sup>)/(1 − q)",["(1 − q<sup>n</sup>)/(1 − q)","(1 − q)/(1 − q<sup>n+1</sup>)","n × q"],"La somme a n + 1 termes.",{pieges:{"(1 − q<sup>n</sup>)/(1 − q)":"De q<sup>0</sup> à q<sup>n</sup> il y a n + 1 termes : l'exposant est n + 1."}}],
  [3,"u<sub>0</sub> = 2, r = 3. Calculer u<sub>0</sub> + u<sub>1</sub> + … + u<sub>9</sub>.","155",["140","310","165"],"10 termes, u<sub>9</sub> = 29 : 10 × 31/2.",{pieges:{"310":"On a oublié de diviser par 2 : S = nombre de termes × (premier + dernier)/2."}}],
  [3,"Nombre de termes de u<sub>5</sub> à u<sub>20</sub> :","16",["15","20","25"],"20 − 5 + 1 = 16.",{pieges:{"15":"On oublie souvent le +1 : les deux extrémités comptent."}}],
  [3,"1 000 € placés à 3 % par an à intérêts composés. Capital après n années :","1000 × 1,03ⁿ",["1000 + 30n","1000 × 0,03ⁿ","1000 × 1,3ⁿ"],"Taux fixe : géométrique de raison 1,03.",{pieges:{"1000 + 30n":"Intérêts composés : les intérêts produisent eux-mêmes des intérêts, on multiplie."}}],
  [3,"3 + 6 + 12 + … + 384 =","765",["768","381","1533"],"3(2<sup>8</sup> − 1) = 765 (8 termes car 384 = 3 × 2<sup>7</sup>)."],
  [3,"100 mg de médicament, −20 % par heure. Quantité après 2 h :","64 mg",["60 mg","80 mg","36 mg"],"100 × 0,8² = 64.",{pieges:{"60 mg":"Les baisses ne s'ajoutent pas : la 2<sup>e</sup> porte sur 80 mg, pas sur 100 mg."}}]],
 idees:[["Une suite arithmétique ajoute toujours la même raison","arithmetique+ajout|ajoute|plus"],["Une suite géométrique multiplie toujours par la même raison","geometrique+multipli"],["La somme 1 plus 2 jusqu'à n vaut n fois n plus 1 sur 2","somme+n"],["Une évolution à taux fixe se modélise par une suite géométrique","taux+geometrique"]]
},
{id:"ma-second-degre-fact", dom:"Algèbre", icone:"🎯", titre:"Second degré : forme factorisée",
 cles:["second degré","polynôme du second degré","trinôme","forme factorisée","racines","racine évidente","a(x-x1)(x-x2)","signe du trinôme","tableau de signes","somme des racines","produit des racines","-b/a","c/a","factoriser","parabole","axe de symétrie","racine double","inéquation du second degré"],
 accroche:"Quand une balle lancée retombe, sa hauteur passe par zéro deux fois : au départ et à l'arrivée. Connaître ces deux instants, c'est presque tout savoir de la trajectoire.",
 etages:[
  {t:"L'essentiel",c:"Cours",h:`<p>Chère lectrice, pourquoi commencer le second degré par la forme factorisée ? Parce que c'est celle qui <b>parle</b> : elle montre tout de suite où la courbe coupe l'axe des abscisses.</p>
<p>Une fonction polynôme du second degré peut s'écrire <i>f</i>(<i>x</i>) = <i>ax</i>² + <i>bx</i> + <i>c</i> avec <i>a</i> ≠ 0. Lorsqu'elle s'annule en deux nombres <i>x</i><sub>1</sub> et <i>x</i><sub>2</sub>, appelés <b>racines</b>, elle s'écrit :</p>
<p style="text-align:center"><b><i>f</i>(<i>x</i>) = <i>a</i>(<i>x</i> − <i>x</i><sub>1</sub>)(<i>x</i> − <i>x</i><sub>2</sub>)</b></p>
<p>Trois choses à lire sur cette écriture :</p>
<ol><li><b>Les racines</b> : les nombres qui annulent un facteur. Dans 2(<i>x</i> − 3)(<i>x</i> + 1), ce sont 3 et −1 (attention : <i>x</i> + 1 = <i>x</i> − (−1)). Le nombre 2 n'est pas une racine : c'est <i>a</i>.</li>
<li><b>Le coefficient <i>a</i></b> : c'est aussi le coefficient de <i>x</i>² une fois développé. Il donne l'allure : parabole tournée vers le haut si <i>a</i> &gt; 0, vers le bas si <i>a</i> &lt; 0.</li>
<li><b>Le signe</b> : <i>f</i>(<i>x</i>) est <b>du signe de <i>a</i> à l'extérieur des racines</b> et du signe contraire entre elles.</li></ol>
<div class="ex"><i>f</i>(<i>x</i>) = (<i>x</i> + 1)(<i>x</i> − 3) : racines −1 et 3, <i>a</i> = 1 &gt; 0. Donc <i>f</i>(<i>x</i>) &gt; 0 si <i>x</i> &lt; −1 ou <i>x</i> &gt; 3, et <i>f</i>(<i>x</i>) &lt; 0 entre −1 et 3. Vérification : <i>f</i>(0) = 1 × (−3) = −3 &lt; 0.</div>
<svg viewBox="0 0 280 300" width="100%" style="max-height:260px" role="img"><title>Parabole de f(x) = (x + 1)(x − 3) : positive à l'extérieur des racines −1 et 3, négative entre elles, sommet en (1 ; −4)</title><g stroke="currentColor" fill="none"><line x1="10" y1="200" x2="275" y2="200"/><line x1="100" y1="20" x2="100" y2="295"/><path d="M20 100 Q140 460 260 100" stroke-width="2"/><line x1="140" y1="40" x2="140" y2="290" stroke-dasharray="4 4"/></g><g fill="currentColor" font-size="13"><circle cx="60" cy="200" r="4"/><circle cx="220" cy="200" r="4"/><text x="44" y="218">−1</text><text x="224" y="218">3</text><text x="28" y="160">+</text><text x="245" y="160">+</text><text x="150" y="235">−</text><text x="146" y="286">sommet (1 ; −4)</text></g></svg>`},
  {t:"Approfondir",c:"Cours",h:`<p><b>Somme et produit des racines</b>. Développons <i>a</i>(<i>x</i> − <i>x</i><sub>1</sub>)(<i>x</i> − <i>x</i><sub>2</sub>) = <i>ax</i>² − <i>a</i>(<i>x</i><sub>1</sub> + <i>x</i><sub>2</sub>)<i>x</i> + <i>ax</i><sub>1</sub><i>x</i><sub>2</sub>. En comparant avec <i>ax</i>² + <i>bx</i> + <i>c</i> :</p>
<p style="text-align:center"><b><i>x</i><sub>1</sub> + <i>x</i><sub>2</sub> = −<i>b</i>/<i>a</i></b> et <b><i>x</i><sub>1</sub> × <i>x</i><sub>2</sub> = <i>c</i>/<i>a</i></b></p>
<p><b>Factoriser sans formule</b>, selon les cas :</p>
<ul><li><b>Coefficient de <i>x</i> nul</b> : 3<i>x</i>² − 12 = 3(<i>x</i>² − 4) = 3(<i>x</i> − 2)(<i>x</i> + 2). Mais <i>x</i>² + 4 ne s'annule jamais (un carré plus 4 reste ≥ 4).</li>
<li><b>Coefficient constant nul</b> : <i>x</i>² + 7<i>x</i> = <i>x</i>(<i>x</i> + 7), racines 0 et −7.</li>
<li><b>Somme et produit de tête</b> : pour <i>x</i>² − 5<i>x</i> + 6, on cherche deux nombres de somme 5 et de produit 6 : 2 et 3. Donc <i>x</i>² − 5<i>x</i> + 6 = (<i>x</i> − 2)(<i>x</i> − 3).</li>
<li><b>Racine évidente</b> : 1 annule <i>x</i>² + 4<i>x</i> − 5 (1 + 4 − 5 = 0). Le produit des racines vaut <i>c</i>/<i>a</i> = −5, donc l'autre racine est −5.</li>
<li><b>Identité remarquable</b> : <i>x</i>² − 6<i>x</i> + 9 = (<i>x</i> − 3)², une seule racine (dite double).</li></ul>
<p><b>Fonctions qui s'annulent en deux réels donnés</b>. Celles qui s'annulent en 2 et −1 sont exactement les <i>a</i>(<i>x</i> − 2)(<i>x</i> + 1), <i>a</i> ≠ 0 : il y en a une infinité. Un point de plus fixe <i>a</i>.</p>
<div class="ex">Si de plus <i>f</i>(0) = 4 : <i>a</i> × (−2) × 1 = 4, donc <i>a</i> = −2 et <i>f</i>(<i>x</i>) = −2(<i>x</i> − 2)(<i>x</i> + 1).</div>
<p><b>Axe de symétrie</b> : la parabole est symétrique par rapport à la droite verticale passant par le milieu des racines, <i>x</i> = (<i>x</i><sub>1</sub> + <i>x</i><sub>2</sub>)/2. Le sommet y est. Pour (<i>x</i> − 1)(<i>x</i> − 5), le sommet a pour abscisse 3.</p>`},
  {t:"Niveau bac",c:"Méthodes",h:`<p><b>Résoudre une inéquation avec une forme factorisée</b>, sans calculatrice :</p>
<ol><li>Tout passer d'un côté (on compare à 0).</li>
<li>Lire les racines et le signe de <i>a</i>.</li>
<li>Appliquer la règle : signe de <i>a</i> à l'extérieur, signe contraire entre les racines.</li>
<li>Écrire S avec les bons crochets (≤ ou ≥ : racines incluses).</li></ol>
<div class="ex">−(<i>x</i> − 2)(<i>x</i> − 6) &gt; 0. Racines 2 et 6, <i>a</i> = −1 &lt; 0 : négatif à l'extérieur, positif entre. S = ]2 ; 6[.</div>
<div class="ex">Parabole coupant l'axe en −2 et 4 et passant par (0 ; −8) : <i>f</i>(<i>x</i>) = <i>a</i>(<i>x</i> + 2)(<i>x</i> − 4), <i>f</i>(0) = −8<i>a</i> = −8, donc <i>a</i> = 1 et <i>f</i>(<i>x</i>) = <i>x</i>² − 2<i>x</i> − 8.</div>
<p><b>Les erreurs à ne plus faire</b> :</p>
<ul><li><b>Oublier le <i>a</i></b> : 3<i>x</i>² − 12 n'est pas (<i>x</i> − 2)(<i>x</i> + 2), il manque le facteur 3. Développe pour vérifier : le coefficient de <i>x</i>² doit revenir.</li>
<li><b>Se tromper de signe sur les racines</b> : (<i>x</i> + 3) s'annule en −3, pas en 3.</li>
<li><b>Oublier le signe de <i>a</i></b> dans le tableau : avec <i>a</i> &lt; 0, tout s'inverse.</li>
<li><b>Signe dans −<i>b</i>/<i>a</i></b> : la somme des racines de 2<i>x</i>² − 6<i>x</i> + 1 vaut −(−6)/2 = 3.</li>
<li><b>Inventer des racines</b> : <i>x</i>² + 4 = 0 n'a aucune solution réelle.</li></ul>
<p><b>À quoi ça sert ?</b> Savoir quand une hauteur, un bénéfice ou une aire devient positif ; trouver deux nombres dont on connaît la somme et le produit (ils sont les racines de <i>x</i>² − <i>sx</i> + <i>p</i>). Pour les cas où aucune racine ne se voit, la lettre suivante donne la méthode générale.</p>
<p>À très bientôt pour la lettre suivante.</p>`}],
 retiens:"Si f s'annule en x₁ et x₂, f(x) = a(x − x₁)(x − x₂), avec le même a que devant x². f(x) a le signe de a à l'extérieur des racines, le signe contraire entre elles. x₁ + x₂ = −b/a et x₁x₂ = c/a.",
 ex:[
  [1,"Racines de f(x) = 2(x − 3)(x + 1) :","3 et −1",["−3 et 1","2, 3 et −1","3 et 1"],"x − 3 = 0 ou x + 1 = 0.",{pieges:{"−3 et 1":"x − 3 s'annule pour x = 3 : on prend l'opposé du nombre écrit dans la parenthèse.","2, 3 et −1":"2 est le coefficient a, pas une racine : 2 ne s'annule jamais."}}],
  [1,"Signe de (x − 1)(x − 5) pour 1 < x < 5 :","négatif",["positif","nul","il dépend de x"],"a = 1 > 0 : signe contraire de a entre les racines."],
  [1,"Signe de −(x − 1)(x − 5) pour x > 5 :","négatif",["positif","nul","il dépend de x"],"a = −1 : signe de a, donc négatif, à l'extérieur des racines.",{pieges:{"positif":"Tu as oublié le signe de a : ici a = −1, donc à l'extérieur des racines f est négative."}}],
  [1,"Factoriser x² − 16 :","(x − 4)(x + 4)",["(x − 4)²","(x − 8)(x + 8)","x(x − 16)"],"a² − b² = (a − b)(a + b).",{pieges:{"(x − 8)(x + 8)":"(x − 8)(x + 8) = x² − 64 : il faut la racine carrée de 16, soit 4."}}],
  [1,"Coefficient de x² dans 3(x − 2)(x + 4) une fois développé :","3",["1","−24","6"],"Le facteur a devant les parenthèses est le coefficient de x²."],
  [1,"Racines de x(x + 7) :","0 et −7",["7 seulement","0 et 7","−7 seulement"],"x = 0 ou x + 7 = 0.",{pieges:{"−7 seulement":"Le facteur x est lui aussi un facteur : x = 0 est une racine."}}],
  [1,"Laquelle s'annule en 1 et en 4 ?","2(x − 1)(x − 4)",["(x + 1)(x + 4)","(x − 1) + (x − 4)","x² − 4"],"Chaque facteur s'annule en l'une des racines."],
  [1,"Signe de 5(x + 2)(x − 3) à l'extérieur de [−2 ; 3] :","positif",["négatif","nul","celui de −5"],"a = 5 > 0."],
  [2,"Racines de x² − 5x + 6 (somme 5, produit 6) :","2 et 3",["−2 et −3","1 et 6","−1 et 6"],"2 + 3 = 5 et 2 × 3 = 6.",{pieges:{"−2 et −3":"La somme des racines vaut −b/a = −(−5)/1 = 5, pas −5."}}],
  [2,"Racines de x² + x − 12 :","3 et −4",["−3 et 4","3 et 4","2 et −6"],"Somme −1, produit −12.",{pieges:{"−3 et 4":"−3 + 4 = 1 : la somme doit être −b/a = −1."}}],
  [2,"Somme des racines de 2x² − 6x + 1 :","3",["−3","6","1/2"],"−b/a = 6/2.",{pieges:{"−3":"−b/a avec b = −6 donne +6/2 : attention au double signe moins.","6":"On divise par a : la somme vaut −b/a, pas −b."}}],
  [2,"Produit des racines de 2x² − 6x + 1 :","1/2",["1","−1/2","2"],"c/a = 1/2.",{pieges:{"1":"Le produit vaut c/a : il faut diviser par a = 2."}}],
  [2,"1 est racine de x² + 4x − 5. L'autre racine :","−5",["5","−4","4"],"Produit c/a = −5, donc 1 × x<sub>2</sub> = −5."],
  [2,"Factoriser 3x² − 12 :","3(x − 2)(x + 2)",["(x − 2)(x + 2)","3(x − 4)(x + 4)","3(x − 2)²"],"3(x² − 4) = 3(x − 2)(x + 2).",{pieges:{"(x − 2)(x + 2)":"Oubli du a : en développant tu obtiens x² − 4, pas 3x² − 12."}}],
  [2,"f s'annule en 2 et −1, et f(0) = 4. Alors f(x) =","−2(x − 2)(x + 1)",["2(x − 2)(x + 1)","(x − 2)(x + 1)","4(x − 2)(x + 1)"],"f(0) = a × (−2) × 1 = 4 donne a = −2.",{pieges:{"(x − 2)(x + 1)":"Oubli du a : cette fonction vaut −2 en 0, pas 4. On détermine a avec le point donné.","4(x − 2)(x + 1)":"f(0) n'est pas a : f(0) = a × (0 − 2)(0 + 1) = −2a."}}],
  [2,"Forme factorisée de x² − 7x + 10 :","(x − 2)(x − 5)",["(x + 2)(x + 5)","(x − 1)(x − 10)","(x − 2)(x + 5)"],"Somme des racines 7, produit 10 : racines 2 et 5.",{pieges:{"(x + 2)(x + 5)":"Les racines ont pour somme −b/a = 7 : ce sont 2 et 5, d'où (x − 2)(x − 5). (x + 2)(x + 5) donne x² + 7x + 10."}}],
  [3,"Solutions de −(x − 2)(x − 6) > 0 :","]2 ; 6[",["]−∞ ; 2[ ∪ ]6 ; +∞[","]−6 ; −2[","[2 ; 6]"],"a < 0 : positif entre les racines, bornes exclues.",{pieges:{"]−∞ ; 2[ ∪ ]6 ; +∞[":"Signe de a oublié : avec a = −1, c'est entre les racines que f est positive.","[2 ; 6]":"Inégalité stricte : les racines, où f vaut 0, sont exclues."}}],
  [3,"Solutions de 2(x + 3)(x − 1) ≤ 0 :","[−3 ; 1]",["]−3 ; 1[","]−∞ ; −3] ∪ [1 ; +∞[","[−1 ; 3]"],"a > 0 : négatif entre les racines, bornes incluses.",{pieges:{"[−1 ; 3]":"x + 3 s'annule en −3 et x − 1 en 1 : signes des racines inversés."}}],
  [3,"Deux nombres ont pour somme 10 et pour produit 21 :","3 et 7",["1 et 21","4 et 6","−3 et −7"],"Racines de x² − 10x + 21 : 3 + 7 = 10, 3 × 7 = 21."],
  [3,"Abscisse du sommet de f(x) = (x − 1)(x − 5) :","3",["5","−3","6"],"Milieu des racines : (1 + 5)/2.",{pieges:{"6":"6 est la somme des racines : le sommet est au milieu, on divise par 2."}}],
  [3,"Parabole coupant l'axe en −2 et 4, passant par (0 ; −8). Forme développée :","x² − 2x − 8",["x² + 2x − 8","−x² + 2x + 8","2x² − 4x − 16"],"a(x + 2)(x − 4) et −8a = −8 donne a = 1."],
  [3,"Signe de x² − 9 sur ]−3 ; 3[ :","négatif",["positif","nul","positif puis négatif"],"(x − 3)(x + 3) avec a = 1 > 0 : négatif entre les racines."],
  [3,"Laquelle n'a qu'une seule racine ?","4(x − 1)²",["4(x − 1)(x + 1)","x(x − 1)","(x − 1)(x − 4)"],"Racine double 1."],
  [3,"Forme factorisée de f(x) = 2x² − 8x + 6 :","2(x − 1)(x − 3)",["(x − 1)(x − 3)","2(x + 1)(x + 3)","2(x − 1)(x − 6)"],"1 est racine (2 − 8 + 6 = 0) ; produit des racines c/a = 3, donc l'autre racine est 3.",{pieges:{"(x − 1)(x − 3)":"Oubli de a = 2 : développée, cette forme donne x² − 4x + 3.","2(x − 1)(x − 6)":"Le produit des racines est c/a = 6/2 = 3, pas c = 6."}}]],
 idees:[["Une fonction du second degré qui a deux racines s'écrit a fois x moins x1 fois x moins x2","racine|facteur+a"],["Elle a le signe de a à l'extérieur des racines","signe+exterieur|dehors"],["La somme des racines vaut moins b sur a et le produit c sur a","somme+produit"],["On n'oublie pas le coefficient a quand on factorise","oubli|coefficient+a"]]
},
{id:"ma-second-degre", dom:"Algèbre", icone:"🏺", titre:"Second degré : discriminant et forme canonique",
 cles:["second degré","trinôme","discriminant","delta","Δ","b²-4ac","forme canonique","complétion du carré","sommet","alpha","beta","-b/2a","racines","racine double","équation du second degré","inéquation","signe du trinôme","parabole","extremum","maximum","minimum","optimisation","al-khwârizmî","forme développée"],
 accroche:"Il y a près de 4 000 ans, des scribes de Babylone résolvaient déjà des problèmes de champs et de côtés qui reviennent à nos équations du second degré. Ils n'avaient ni lettres ni nombres négatifs : seulement des carrés à compléter.",
 etages:[
  {t:"L'essentiel",c:"Cours",h:`<p>Chère lectrice, que faire quand aucune racine ne se voit, comme pour 2<i>x</i>² − 3<i>x</i> − 2 = 0 ? On utilise un nombre qui dit tout d'avance : le <b>discriminant</b>.</p>
<p>Pour <i>f</i>(<i>x</i>) = <i>ax</i>² + <i>bx</i> + <i>c</i> (<i>a</i> ≠ 0) : <b>Δ = <i>b</i>² − 4<i>ac</i></b>.</p>
<ul><li><b>Δ &gt; 0</b> : deux racines <i>x</i><sub>1</sub> = (−<i>b</i> − √Δ)/(2<i>a</i>) et <i>x</i><sub>2</sub> = (−<i>b</i> + √Δ)/(2<i>a</i>). La parabole coupe l'axe des abscisses deux fois.</li>
<li><b>Δ = 0</b> : une racine double <i>x</i><sub>0</sub> = −<i>b</i>/(2<i>a</i>). La parabole touche l'axe en son sommet.</li>
<li><b>Δ &lt; 0</b> : aucune racine réelle. La parabole ne touche pas l'axe.</li></ul>
<div class="ex">2<i>x</i>² − 3<i>x</i> − 2 = 0 : <i>a</i> = 2, <i>b</i> = −3, <i>c</i> = −2. Δ = (−3)² − 4 × 2 × (−2) = 9 + 16 = 25, √Δ = 5. <i>x</i><sub>1</sub> = (3 − 5)/4 = −1/2 et <i>x</i><sub>2</sub> = (3 + 5)/4 = 2.</div>
<div class="ex">−<i>x</i>² + 4<i>x</i> + 5 = 0 : Δ = 16 − 4 × (−1) × 5 = 36. <i>x</i><sub>1</sub> = (−4 − 6)/(−2) = 5 et <i>x</i><sub>2</sub> = (−4 + 6)/(−2) = −1. Attention : 2<i>a</i> = −2 est négatif.</div>
<p><b>La forme canonique</b> <i>f</i>(<i>x</i>) = <i>a</i>(<i>x</i> − α)² + β montre le <b>sommet</b> S(α ; β), avec α = −<i>b</i>/(2<i>a</i>) et β = <i>f</i>(α). Dans 2(<i>x</i> − 1)² + 3, le sommet est (1 ; 3) : minimum 3 car <i>a</i> &gt; 0.</p>`},
  {t:"Approfondir",c:"Cours",h:`<p><b>D'où vient Δ ? L'histoire d'un carré.</b> Vers 820, à Bagdad, Al-Khwârizmî écrit un traité dont le titre contient le mot <i>al-jabr</i>, qui a donné « algèbre ». Il résout « un carré et dix racines égalent trente-neuf », soit <i>x</i>² + 10<i>x</i> = 39, avec une figure : un carré de côté <i>x</i>, deux rectangles de côtés <i>x</i> et 5. Il manque un coin de 5 × 5 = 25 pour obtenir un grand carré : (<i>x</i> + 5)² = 39 + 25 = 64, donc <i>x</i> + 5 = 8 et <i>x</i> = 3. Sans nombres négatifs, il ne garde que cette solution.</p>
<svg viewBox="0 0 300 200" width="100%" style="max-height:220px" role="img"><title>Complétion du carré d'Al-Khwârizmî : un carré x², deux rectangles 5x et un coin de 25 forment le carré de côté x + 5</title><g stroke="currentColor" fill="none" stroke-width="2"><rect x="20" y="20" width="100" height="100" fill="currentColor" fill-opacity="0.25"/><rect x="120" y="20" width="50" height="100" fill="currentColor" fill-opacity="0.1"/><rect x="20" y="120" width="100" height="50" fill="currentColor" fill-opacity="0.1"/><rect x="120" y="120" width="50" height="50" stroke-dasharray="5 4"/></g><g fill="currentColor" font-size="14" text-anchor="middle"><text x="70" y="75">x²</text><text x="145" y="75">5x</text><text x="70" y="150">5x</text><text x="145" y="150">25</text><text x="70" y="14">x</text><text x="145" y="14">5</text></g><g fill="currentColor" font-size="12"><text x="185" y="70">x² + 10x = 39</text><text x="185" y="95">+ 25 de chaque côté</text><text x="185" y="120">(x + 5)² = 64</text><text x="185" y="145">x = 3</text></g></svg>
<p>C'est la <b>complétion du carré</b> : <i>x</i>² + 2<i>kx</i> = (<i>x</i> + <i>k</i>)² − <i>k</i>². Ainsi <i>x</i>² + 6<i>x</i> + 5 = (<i>x</i> + 3)² − 9 + 5 = (<i>x</i> + 3)² − 4.</p>
<p><b>Démonstration de la résolution</b>. Pour <i>a</i> ≠ 0, on met <i>a</i> en facteur et on complète le carré :</p>
<p style="text-align:center"><i>ax</i>² + <i>bx</i> + <i>c</i> = <i>a</i>[(<i>x</i> + <i>b</i>/(2<i>a</i>))² − Δ/(4<i>a</i>²)].</p>
<p>Si Δ &lt; 0, le crochet est un carré plus un nombre strictement positif : il ne s'annule jamais. Si Δ = 0, il reste <i>a</i>(<i>x</i> + <i>b</i>/(2<i>a</i>))². Si Δ &gt; 0, Δ/(4<i>a</i>²) = (√Δ/(2<i>a</i>))² et une différence de deux carrés se factorise : on obtient <i>a</i>(<i>x</i> − <i>x</i><sub>1</sub>)(<i>x</i> − <i>x</i><sub>2</sub>), d'où les formules.</p>
<p><b>Signe</b> : si Δ &gt; 0, signe de <i>a</i> à l'extérieur des racines (voir la lettre sur la forme factorisée) ; si Δ ≤ 0, signe de <i>a</i> partout (nul à la racine double). <b>Variations</b> : si <i>a</i> &gt; 0, décroissante puis croissante, minimum β en α ; si <i>a</i> &lt; 0, croissante puis décroissante, maximum β.</p>
<p>La suite de l'histoire : au XVI<sup>e</sup> siècle, en Italie, la querelle entre Tartaglia et Cardan, qui publia en 1545 la méthode que Tartaglia lui avait confiée, portait sur l'étape suivante, les équations du <b>troisième</b> degré.</p>`},
  {t:"Niveau bac",c:"Méthodes",h:`<p><b>Choisir la bonne forme</b>, c'est gagner la moitié de l'exercice :</p>
<ul><li><b>Forme développée</b> <i>ax</i>² + <i>bx</i> + <i>c</i> : image de 0 (<i>c</i>), calcul de Δ, dérivée.</li>
<li><b>Forme canonique</b> : sommet, extremum, variations, résoudre <i>f</i>(<i>x</i>) = β.</li>
<li><b>Forme factorisée</b> : racines, signe, inéquations.</li></ul>
<p>Avant Δ, cherche toujours une factorisation directe (voir la lettre précédente) : c'est plus rapide et sans calculatrice.</p>
<div class="ex">Résoudre −2<i>x</i>² + <i>x</i> + 1 &gt; 0. Δ = 1 + 8 = 9 ; <i>x</i><sub>1</sub> = (−1 − 3)/(−4) = 1, <i>x</i><sub>2</sub> = (−1 + 3)/(−4) = −1/2. Comme <i>a</i> = −2 &lt; 0, le trinôme est positif <b>entre</b> les racines : S = ]−1/2 ; 1[.</div>
<div class="ex">Optimisation : un enclos rectangulaire de périmètre 20 m. Si un côté vaut <i>x</i>, l'autre vaut 10 − <i>x</i> et l'aire est <i>A</i>(<i>x</i>) = <i>x</i>(10 − <i>x</i>) = −(<i>x</i> − 5)² + 25. Aire maximale 25 m² pour <i>x</i> = 5 : un carré.</div>
<p><b>Les erreurs à ne plus faire</b> :</p>
<ul><li><b>Signe dans Δ</b> : avec <i>c</i> négatif, −4<i>ac</i> devient positif (Δ de <i>x</i>² + 3<i>x</i> − 4 vaut 9 + 16 = 25, pas −7). Écris les parenthèses : (−3)², −4 × 2 × (−2).</li>
<li><b>−<i>b</i>/(2<i>a</i>)</b> : pour 2<i>x</i>² − 8<i>x</i> + 1, α = 8/4 = 2, ni −2 (signe) ni 4 (oubli du 2).</li>
<li><b>Diviser par 2<i>a</i> en entier</b>, pas seulement √Δ.</li>
<li><b>Oublier <i>a</i></b> dans la factorisation : 2<i>x</i>² − 3<i>x</i> − 2 = 2(<i>x</i> − 2)(<i>x</i> + 1/2).</li>
<li><b>Signe du trinôme</b> : c'est le signe de <i>a</i> qui compte, pas celui de Δ. Si Δ &lt; 0 et <i>a</i> &gt; 0, le trinôme est toujours positif : <i>x</i>² + 2<i>x</i> + 5 &lt; 0 n'a aucune solution.</li>
<li><b>Abscisse ou valeur ?</b> Le maximum de −<i>x</i>² + 4<i>x</i> est 4, atteint en <i>x</i> = 2.</li></ul>
<p><b>À quoi ça sert ?</b> Trajectoire d'un ballon, freinage, bénéfice maximal, plus grande aire pour un périmètre donné.</p>
<p>À très bientôt pour la lettre suivante.</p>`}],
 retiens:"Δ = b² − 4ac : Δ > 0, deux racines (−b ± √Δ)/(2a) ; Δ = 0, une racine −b/(2a) ; Δ < 0, aucune. Forme canonique a(x − α)² + β avec α = −b/(2a), β = f(α). Le trinôme a le signe de a, sauf entre deux racines.",
 ex:[
  [1,"Discriminant de x² + 3x − 4 :","25",["−7","7","−25"],"9 − 4 × 1 × (−4) = 9 + 16.",{pieges:{"−7":"Erreur de signe : −4ac avec c = −4 donne +16."}}],
  [1,"Si Δ < 0, l'équation ax² + bx + c = 0 a :","aucune solution réelle",["deux solutions négatives","une solution double","deux solutions"],"Le signe de Δ, pas celui des racines.",{pieges:{"deux solutions négatives":"Δ < 0 ne dit rien du signe de solutions : il n'y en a aucune."}}],
  [1,"Solutions de x² − 2x − 3 = 0 :","−1 et 3",["1 et −3","3 seulement","1 et 3"],"Δ = 16 ; (2 ± 4)/2."],
  [1,"Forme canonique de x² + 6x + 5 :","(x + 3)² − 4",["(x + 3)² + 5","(x − 3)² − 4","(x + 6)² − 31"],"x² + 6x = (x + 3)² − 9.",{pieges:{"(x + 3)² + 5":"(x + 3)² = x² + 6x + 9 : il faut retirer les 9 ajoutés."}}],
  [1,"Sommet de la parabole de f(x) = 2(x − 1)² + 3 :","(1 ; 3)",["(−1 ; 3)","(1 ; −3)","(2 ; 3)"],"a(x − α)² + β avec α = 1, β = 3.",{pieges:{"(−1 ; 3)":"Dans (x − α)², α est le nombre qui annule la parenthèse : ici 1."}}],
  [1,"Abscisse du sommet de f(x) = 2x² − 8x + 1 :","2",["−2","4","8"],"−b/(2a) = 8/4.",{pieges:{"−2":"−b avec b = −8 donne +8 : attention au double signe.","4":"On divise par 2a = 4, pas par a."}}],
  [1,"Nombre de solutions de x² − 4x + 4 = 0 :","une (racine double)",["deux","aucune","une infinité"],"Δ = 16 − 16 = 0 ; c'est (x − 2)²."],
  [1,"Si a = −1, la parabole est tournée :","vers le bas",["vers le haut","selon le signe de Δ","ce n'est pas une parabole"],"a < 0 : elle admet un maximum."],
  [2,"Solutions de 2x² − 3x − 2 = 0 :","2 et −1/2",["−2 et 1/2","4 et −1","2 et −1"],"Δ = 25 ; (3 ± 5)/4.",{pieges:{"4 et −1":"On divise par 2a = 4, pas par 2.","−2 et 1/2":"−b = +3 car b = −3 : les signes ont été inversés."}}],
  [2,"Discriminant de 3x² − 2x + 1 :","−8",["16","8","−10"],"4 − 4 × 3 × 1 = −8.",{pieges:{"16":"Ici c > 0 : −4ac = −12, on soustrait."}}],
  [2,"Discriminant de −x² + 4x + 5 :","36",["−4","16","4"],"16 − 4 × (−1) × 5 = 16 + 20.",{pieges:{"−4":"Avec a = −1, −4ac = −4 × (−1) × 5 = +20 : deux signes moins."}}],
  [2,"Solutions de −x² + 4x + 5 = 0 :","−1 et 5",["1 et −5","5 seulement","1 et 5"],"(−4 ± 6)/(−2) : −1 et 5."],
  [2,"Forme factorisée de 2x² − 3x − 2 :","2(x − 2)(x + 1/2)",["(x − 2)(x + 1/2)","2(x + 2)(x − 1/2)","(x + 2)(2x − 1)"],"a(x − x<sub>1</sub>)(x − x<sub>2</sub>) avec a = 2.",{pieges:{"(x − 2)(x + 1/2)":"Oubli du a : développé, cela donne x² − 1,5x − 1, pas 2x² − 3x − 2."}}],
  [2,"Signe de x² + x + 1 sur ℝ :","toujours positif",["toujours négatif","il change de signe","nul en 1"],"Δ = −3 < 0 et a = 1 > 0."],
  [2,"Minimum de f(x) = x² − 6x + 11 :","2",["3","11","−2"],"(x − 3)² + 2 : minimum 2 atteint en 3.",{pieges:{"3":"3 est l'abscisse où le minimum est atteint ; la valeur du minimum est β = 2."}}],
  [2,"Dans la démonstration, ax² + bx + c = a[(x + b/(2a))² − …]. Que vaut … ?","Δ/(4a²)",["Δ/(2a)","Δ","b²/a"],"(b/(2a))² − c/a = (b² − 4ac)/(4a²)."],
  [3,"Solutions de x² − x − 6 ≥ 0 :","]−∞ ; −2] ∪ [3 ; +∞[",["[−2 ; 3]","]−∞ ; −3] ∪ [2 ; +∞[","[3 ; +∞["],"Racines −2 et 3, a > 0 : positif à l'extérieur.",{pieges:{"[−2 ; 3]":"Entre les racines le trinôme a le signe contraire de a, donc négatif ici."}}],
  [3,"Solutions de −2x² + x + 1 > 0 :","]−1/2 ; 1[",["]−∞ ; −1/2[ ∪ ]1 ; +∞[","]−1 ; 1/2[","ℝ"],"Racines −1/2 et 1, a < 0 : positif entre.",{pieges:{"]−∞ ; −1/2[ ∪ ]1 ; +∞[":"C'est le signe de a qui compte : a = −2 < 0, donc négatif à l'extérieur."}}],
  [3,"Solutions de x² + 2x + 5 < 0 :","aucune",["ℝ","]−1 ; 5[","]−5 ; 1["],"Δ = −16 < 0 et a > 0 : toujours positif.",{pieges:{"ℝ":"Δ < 0 ne rend pas le trinôme négatif : il a le signe de a, ici positif."}}],
  [3,"Pour trouver l'extremum d'un trinôme, la forme la plus adaptée :","canonique",["développée","factorisée","aucune, il faut Δ"],"a(x − α)² + β donne directement l'extremum β."],
  [3,"Pour résoudre 3(x − 1)(x + 2) < 0, la forme la plus adaptée :","factorisée",["canonique","développée","aucune, il faut Δ"],"Racines et signe se lisent directement."],
  [3,"Enclos rectangulaire de périmètre 20 m. Aire maximale :","25 m²",["100 m²","20 m²","24 m²"],"x(10 − x) = −(x − 5)² + 25."],
  [3,"Maximum de f(x) = −x² + 4x :","4",["2","−4","0"],"−(x − 2)² + 4.",{pieges:{"2":"2 est l'abscisse du sommet ; le maximum est f(2) = 4."}}],
  [3,"Al-Khwârizmî : x² + 10x = 39. On ajoute 25. Solution positive :","3",["8","5","13"],"(x + 5)² = 64, x + 5 = 8.",{pieges:{"8":"8 est x + 5 : il reste à retirer 5."}}]],
 idees:[["Le discriminant b carré moins 4ac indique le nombre de racines","discriminant|delta+racine"],["La forme canonique donne le sommet de la parabole","canonique+sommet"],["Le trinôme a le signe de a sauf entre les racines","signe+a"],["Al-Khwârizmî résolvait les équations en complétant un carré","carre+complet|khwarizmi"]]
},
/* ───────────── ANALYSE ───────────── */
{id:"ma-derivee-locale", dom:"Analyse", icone:"🛵", titre:"Nombre dérivé et tangente",
 cles:["taux de variation","taux d'accroissement","sécante","nombre dérivé","f'(a)","tangente","pente","coefficient directeur","équation de la tangente","y=f(a)+f'(a)(x-a)","vitesse moyenne","vitesse instantanée","approximation affine","approximation linéaire","coût marginal","limite","h tend vers 0","dy/dx","newton","leibniz","non dérivable"],
 accroche:"Ton compteur de scooter affiche 43 km/h. Ce n'est pas une moyenne sur le trajet : c'est la vitesse à cet instant précis. Comment peut-on parler de vitesse « à un instant », alors qu'en un instant on ne parcourt rien ?",
 etages:[
  {t:"L'essentiel",c:"Cours",h:`<p>Chère lectrice, commençons par ce que tu sais déjà : la <b>vitesse moyenne</b>. Si tu as parcouru 30 km en une demi-heure, ta vitesse moyenne est 30 ÷ 0,5 = 60 km/h : une variation de distance divisée par une variation de temps.</p>
<p>Pour une fonction <i>f</i>, c'est le <b>taux de variation</b> entre <i>a</i> et <i>a</i> + <i>h</i> :</p>
<p style="text-align:center">(<i>f</i>(<i>a</i> + <i>h</i>) − <i>f</i>(<i>a</i>)) ÷ <i>h</i></p>
<p>Sur le dessin, c'est la <b>pente de la sécante</b> qui relie les points d'abscisses <i>a</i> et <i>a</i> + <i>h</i>. Faisons rétrécir <i>h</i> avec <i>f</i>(<i>x</i>) = <i>x</i>² et <i>a</i> = 1 :</p>
<ul><li><i>h</i> = 1 : (4 − 1) ÷ 1 = 3 ;</li><li><i>h</i> = 0,1 : (1,21 − 1) ÷ 0,1 = 2,1 ;</li><li><i>h</i> = 0,01 : (1,0201 − 1) ÷ 0,01 = 2,01.</li></ul>
<p>Les pentes se rapprochent de 2. Ce nombre limite s'appelle le <b>nombre dérivé</b> de <i>f</i> en 1, noté <i>f</i> ′(1) = 2. Les sécantes, elles, se rapprochent d'une droite limite : la <b>tangente</b>, qui « frôle » la courbe en ce point. Le nombre dérivé est sa pente.</p>
<svg viewBox="0 0 260 310" width="100%" style="max-height:280px" role="img"><title>Parabole y = x², sécante passant par (1 ; 1) et (2 ; 4), de pente 3, et tangente en (1 ; 1), de pente 2</title><g stroke="currentColor" fill="none"><line x1="10" y1="250" x2="255" y2="250"/><line x1="60" y1="20" x2="60" y2="305"/><path d="M30 240 Q111 294 192 56.4" stroke-width="2"/><line x1="60" y1="290" x2="192" y2="114" stroke-width="2"/><line x1="90" y1="270" x2="192" y2="66" stroke-dasharray="5 4"/></g><g fill="currentColor" font-size="12"><circle cx="120" cy="210" r="4"/><circle cx="180" cy="90" r="4"/><text x="196" y="118">tangente, pente 2</text><text x="150" y="40">sécante, pente 3</text><text x="126" y="226">(1 ; 1)</text><text x="186" y="96">(2 ; 4)</text></g></svg>
<p>En vitesse : taux de variation = vitesse moyenne ; nombre dérivé = <b>vitesse instantanée</b>, celle du compteur.</p>`},
  {t:"Approfondir",c:"Cours",h:`<p><b>Calculer un nombre dérivé par l'algèbre</b>. Pour <i>f</i>(<i>x</i>) = <i>x</i>² : ((<i>a</i> + <i>h</i>)² − <i>a</i>²) ÷ <i>h</i> = (2<i>ah</i> + <i>h</i>²) ÷ <i>h</i> = 2<i>a</i> + <i>h</i>. Quand <i>h</i> tend vers 0, il reste <b><i>f</i> ′(<i>a</i>) = 2<i>a</i></b>.</p>
<p>Pour <i>f</i>(<i>x</i>) = 1/<i>x</i> et <i>a</i> ≠ 0 : (1/(<i>a</i> + <i>h</i>) − 1/<i>a</i>) ÷ <i>h</i> = −1/(<i>a</i>(<i>a</i> + <i>h</i>)), qui tend vers <b>−1/<i>a</i>²</b>.</p>
<p><b>Équation de la tangente</b> au point d'abscisse <i>a</i> : <b><i>y</i> = <i>f</i>(<i>a</i>) + <i>f</i> ′(<i>a</i>)(<i>x</i> − <i>a</i>)</b>. Démonstration : la tangente a pour pente <i>f</i> ′(<i>a</i>), donc une équation <i>y</i> = <i>f</i> ′(<i>a</i>)<i>x</i> + <i>p</i> ; elle passe par (<i>a</i> ; <i>f</i>(<i>a</i>)), donc <i>p</i> = <i>f</i>(<i>a</i>) − <i>f</i> ′(<i>a</i>)<i>a</i>, ce qui donne la formule.</p>
<div class="ex"><i>f</i>(2) = 5 et <i>f</i> ′(2) = 3 : <i>y</i> = 5 + 3(<i>x</i> − 2), soit <i>y</i> = 3<i>x</i> − 1.</div>
<p><b>Lire un nombre dérivé sur un graphique</b> : c'est la pente de la tangente, lue avec deux de ses points. Une tangente horizontale signifie <i>f</i> ′(<i>a</i>) = 0.</p>
<p><b>Une fonction peut ne pas être dérivable</b>. Racine carrée en 0 : le taux vaut (√<i>h</i> − 0) ÷ <i>h</i> = 1/√<i>h</i> pour <i>h</i> &gt; 0. Si ce taux tendait vers un nombre <i>L</i>, il resterait borné ; or pour <i>h</i> = 1/<i>N</i>² il vaut <i>N</i>, aussi grand qu'on veut : absurde. La tangente en 0 est verticale.</p>
<p><b>Un peu d'histoire</b>. Newton (vers 1665-1666) et Leibniz (publication en 1684) inventent ce calcul chacun de leur côté, à partir d'idées encore floues d'« infiniment petits ». Une querelle de priorité très amère s'ensuit. On doit à Leibniz la notation d<i>y</i>/d<i>x</i>, à côté de Δ<i>y</i>/Δ<i>x</i> pour un taux de variation. Il fallut attendre le XIX<sup>e</sup> siècle pour fonder rigoureusement la notion de limite.</p>`},
  {t:"Niveau bac",c:"Méthodes",h:`<p><b>Approximation affine</b> : près de <i>a</i>, la courbe ressemble à sa tangente. Donc, pour <i>h</i> petit : <b><i>f</i>(<i>a</i> + <i>h</i>) ≈ <i>f</i>(<i>a</i>) + <i>f</i> ′(<i>a</i>) × <i>h</i></b>.</p>
<div class="ex">Sans calculatrice : √1,02 ≈ 1 + 0,5 × 0,02 = 1,01 (car la dérivée de √ en 1 vaut 1/2). 1/1,01 ≈ 1 − 0,01 = 0,99. 1,003² ≈ 1 + 2 × 0,003 = 1,006.</div>
<p><b>En économie</b>, si <i>C</i>(<i>q</i>) est le coût de production de <i>q</i> objets, <i>C</i> ′(<i>q</i>), le <b>coût marginal</b>, est environ le coût de fabrication d'un objet de plus.</p>
<p><b>Liste des pentes de sécantes en Python</b> :</p>
<pre><code>def pentes(a, pas):
    L = []
    for h in pas:
        L.append(((a + h)**2 - a**2) / h)
    return L</code></pre>
<p><code>pentes(1, [1, 0.1, 0.01])</code> renvoie environ <code>[3.0, 2.1, 2.01]</code> : on voit les pentes s'approcher de 2 (aux arrondis de l'ordinateur près).</p>
<p><b>Rédaction d'une tangente</b> : 1) calculer <i>f</i>(<i>a</i>) ; 2) calculer <i>f</i> ′(<i>a</i>) ; 3) écrire <i>y</i> = <i>f</i>(<i>a</i>) + <i>f</i> ′(<i>a</i>)(<i>x</i> − <i>a</i>) ; 4) développer.</p>
<p><b>Pièges</b> : oublier de diviser par <i>h</i> ; écrire <i>y</i> = <i>f</i> ′(<i>a</i>)<i>x</i> + <i>f</i>(<i>a</i>) (on oublie le « − <i>a</i> ») ; confondre <i>f</i>(<i>a</i>), une hauteur, et <i>f</i> ′(<i>a</i>), une pente. Pour calculer des dérivées rapidement, voir la lettre sur la fonction dérivée.</p>
<p><b>À quoi ça sert ?</b> Vitesse instantanée en physique, coût marginal, calculs approchés, et toutes les études de variations qui suivent.</p>
<p>À très bientôt pour la lettre suivante.</p>`}],
 retiens:"Le taux de variation (f(a + h) − f(a))/h est la pente d'une sécante ; sa limite quand h tend vers 0 est le nombre dérivé f′(a), pente de la tangente. Tangente : y = f(a) + f′(a)(x − a). Pour h petit, f(a + h) ≈ f(a) + f′(a)h.",
 ex:[
  [1,"f(x) = x². Taux de variation entre 1 et 3 :","4",["8","2","5"],"(9 − 1) ÷ (3 − 1) = 4.",{pieges:{"8":"8 est la variation de f : il faut la diviser par la variation de x, ici 2."}}],
  [1,"30 km parcourus en 0,5 h. Vitesse moyenne :","60 km/h",["30 km/h","15 km/h","120 km/h"],"30 ÷ 0,5 = 60.",{pieges:{"15 km/h":"On divise par 0,5, ce qui revient à multiplier par 2."}}],
  [1,"Graphiquement, f ′(a) est :","la pente de la tangente au point d'abscisse a",["l'ordonnée du point d'abscisse a","la pente de la sécante entre 0 et a","l'abscisse du point de contact"],"Le nombre dérivé est une pente.",{pieges:{"l'ordonnée du point d'abscisse a":"L'ordonnée est f(a), une hauteur ; f ′(a) est l'inclinaison de la tangente."}}],
  [1,"f(x) = x² : le taux entre 1 et 1 + h vaut 2 + h. Donc f ′(1) =","2",["2 + h","1","3"],"Quand h tend vers 0, 2 + h tend vers 2.",{pieges:{"2 + h":"Le nombre dérivé est la limite quand h tend vers 0 : il ne dépend plus de h."}}],
  [1,"Une tangente horizontale en a signifie :","f ′(a) = 0",["f(a) = 0","f ′(a) = 1","f ′(a) n'existe pas"],"Une droite horizontale a une pente nulle."],
  [1,"f(2) = 5 et f ′(2) = 3. Pente de la tangente en 2 :","3",["5","2","15"],"La pente est le nombre dérivé."],
  [2,"f(2) = 5 et f ′(2) = 3. Équation de la tangente en 2 :","y = 3x − 1",["y = 3x + 5","y = 5x + 3","y = 3x − 6"],"y = 5 + 3(x − 2).",{pieges:{"y = 3x + 5":"Oubli du « − a » : la formule est y = f(a) + f ′(a)(x − a).","y = 3x − 6":"Oubli de f(a) : la tangente doit passer par le point (2 ; 5)."}}],
  [2,"Taux de variation de x ↦ x² entre a et a + h (h ≠ 0) :","2a + h",["2a","a² + h","2ah + h²"],"(2ah + h²) ÷ h.",{pieges:{"2ah + h²":"C'est la variation de f : il reste à diviser par h.","2a":"2a est la limite, le nombre dérivé ; le taux lui-même vaut 2a + h."}}],
  [2,"f(x) = 1/x. Calculer f ′(2).","−1/4",["1/4","−1/2","1/2"],"−1/a² avec a = 2.",{pieges:{"1/4":"La fonction inverse est décroissante : son nombre dérivé est négatif, −1/a²."}}],
  [2,"La tangente en A(1 ; 1) passe aussi par (3 ; 5). f ′(1) =","2",["4","1/2","1"],"(5 − 1) ÷ (3 − 1) = 2.",{pieges:{"1/2":"La pente est Δy ÷ Δx, pas l'inverse."}}],
  [2,"La fonction racine carrée en 0 est :","non dérivable",["dérivable, de nombre dérivé 0","dérivable, de nombre dérivé 1","non définie"],"Le taux 1/√h devient aussi grand qu'on veut : tangente verticale."],
  [2,"Notation de Leibniz pour une dérivée :","dy/dx",["Δy/Δx","y/x","x/y"],"Δy/Δx désigne un taux de variation."],
  [3,"Valeur approchée de √1,02 (la dérivée de √ en 1 vaut 1/2) :","1,01",["1,02","1,001","1,1"],"1 + 0,5 × 0,02.",{pieges:{"1,02":"On a oublié de multiplier h par f ′(1) = 1/2."}}],
  [3,"Valeur approchée de 1/1,01 (f(1) = 1, f ′(1) = −1) :","0,99",["1,01","0,9","0,999"],"1 − 1 × 0,01."],
  [3,"Valeur approchée de 1,003² :","1,006",["1,009","1,003","1,06"],"1 + 2 × 0,003."],
  [3,"C(q) coût en euros de q objets ; C ′(100) = 12. Interprétation :","le 101e objet coûte environ 12 €",["100 objets coûtent 12 €","le coût moyen est 12 €","le coût baisse de 12 €"],"Coût marginal : environ le coût d'un objet de plus.",{pieges:{"100 objets coûtent 12 €":"C(100) serait le coût total ; C ′(100) mesure le coût d'un objet supplémentaire."}}],
  [3,"f(1) = 2 et f ′(1) = −3. Tangente en 1 :","y = −3x + 5",["y = −3x + 2","y = 2x − 3","y = −3x − 1"],"y = 2 − 3(x − 1)."],
  [3,"Pente de la sécante à x ↦ x² entre 1 et 1,1 :","2,1",["0,21","2","1,21"],"(1,21 − 1) ÷ 0,1.",{pieges:{"0,21":"0,21 est la variation de f ; on la divise par h = 0,1."}}]],
 idees:[["Le taux de variation est la pente d'une sécante","taux+secante|pente"],["Le nombre dérivé est la limite du taux de variation quand h tend vers 0","limite+derive"],["La tangente a pour équation y égale f(a) plus f prime de a fois x moins a","tangente+equation|f(a)"],["Près de a, la courbe ressemble à sa tangente : approximation affine","approximation|ressemble"]]
},
{id:"ma-derivee", dom:"Analyse", icone:"⚙️", titre:"Fonction dérivée et calculs",
 cles:["fonction dérivée","dérivable","dérivée","f'","f'(x)","dérivées usuelles","dérivée de x²","dérivée de x³","dérivée de 1/x","dérivée de racine","x^n","somme","produit","u'v+uv'","inverse","quotient","(u'v-uv')/v²","-v'/v²","valeur absolue","dérivabilité en 0","calcul de dérivée"],
 accroche:"Calculer un nombre dérivé avec des limites, c'est comme mesurer une vitesse en chronométrant chaque mètre. Mieux vaut une formule qui donne la vitesse à tout instant d'un seul coup.",
 etages:[
  {t:"L'essentiel",c:"Cours",h:`<p>Chère lectrice, pourquoi refaire le calcul de limite pour chaque point ? Dans la lettre sur le nombre dérivé, on a trouvé pour <i>x</i>² que <i>f</i> ′(<i>a</i>) = 2<i>a</i>, quel que soit <i>a</i>. Autrement dit, la machine « <i>a</i> ↦ 2<i>a</i> » donne toutes les pentes à la fois : c'est la <b>fonction dérivée</b> <i>f</i> ′. Une fonction est dérivable sur un intervalle si elle a un nombre dérivé en chaque point.</p>
<p>Le tableau à connaître, du plus simple au plus fin :</p>
<ul><li><i>f</i>(<i>x</i>) = <i>k</i> (constante) : <i>f</i> ′(<i>x</i>) = 0 (une droite horizontale ne monte pas).</li>
<li><i>f</i>(<i>x</i>) = <i>mx</i> + <i>p</i> : <i>f</i> ′(<i>x</i>) = <i>m</i> (la pente d'une droite est partout la même).</li>
<li><i>f</i>(<i>x</i>) = <i>x</i>² : <i>f</i> ′(<i>x</i>) = 2<i>x</i> ; <i>f</i>(<i>x</i>) = <i>x</i>³ : <i>f</i> ′(<i>x</i>) = 3<i>x</i>².</li>
<li><i>f</i>(<i>x</i>) = 1/<i>x</i> : <i>f</i> ′(<i>x</i>) = −1/<i>x</i>², sur ]−∞ ; 0[ et sur ]0 ; +∞[.</li>
<li><i>f</i>(<i>x</i>) = √<i>x</i> : <i>f</i> ′(<i>x</i>) = 1/(2√<i>x</i>), sur ]0 ; +∞[ seulement (pas en 0).</li>
<li>Plus généralement, pour <i>n</i> entier relatif : (<i>x<sup>n</sup></i>)′ = <i>n x</i><sup><i>n</i>−1</sup> (avec <i>x</i> ≠ 0 si <i>n</i> &lt; 0). On « descend l'exposant et on retire 1 ».</li></ul>
<div class="ex">(<i>x</i><sup>5</sup>)′ = 5<i>x</i><sup>4</sup>. Et 1/<i>x</i> = <i>x</i><sup>−1</sup> donne −1 × <i>x</i><sup>−2</sup> = −1/<i>x</i>² : la formule générale contient la dérivée de l'inverse. De même 1/<i>x</i>² = <i>x</i><sup>−2</sup> a pour dérivée −2<i>x</i><sup>−3</sup> = −2/<i>x</i>³.</div>`},
  {t:"Approfondir",c:"Cours",h:`<p><b>Opérations</b> (<i>u</i> et <i>v</i> dérivables, <i>k</i> réel) :</p>
<ul><li>Somme : (<i>u</i> + <i>v</i>)′ = <i>u</i>′ + <i>v</i>′ ; multiple : (<i>ku</i>)′ = <i>ku</i>′.</li>
<li>Produit : <b>(<i>uv</i>)′ = <i>u</i>′<i>v</i> + <i>uv</i>′</b> (et non <i>u</i>′<i>v</i>′).</li>
<li>Inverse (<i>v</i> ne s'annulant pas) : (1/<i>v</i>)′ = −<i>v</i>′/<i>v</i>².</li>
<li>Quotient : <b>(<i>u</i>/<i>v</i>)′ = (<i>u</i>′<i>v</i> − <i>uv</i>′)/<i>v</i>²</b>.</li></ul>
<p><b>Pourquoi le produit donne deux termes</b>. Pense à l'aire d'un rectangle de côtés <i>u</i> et <i>v</i> qui grandissent tous les deux : l'aire gagne une bande le long de chaque côté. Par le calcul, le taux de variation de <i>uv</i> en <i>a</i> s'écrit</p>
<p style="text-align:center">[(<i>u</i>(<i>a</i>+<i>h</i>) − <i>u</i>(<i>a</i>))/<i>h</i>] × <i>v</i>(<i>a</i>+<i>h</i>) + <i>u</i>(<i>a</i>) × [(<i>v</i>(<i>a</i>+<i>h</i>) − <i>v</i>(<i>a</i>))/<i>h</i>],</p>
<p>qui tend vers <i>u</i>′(<i>a</i>)<i>v</i>(<i>a</i>) + <i>u</i>(<i>a</i>)<i>v</i>′(<i>a</i>).</p>
<div class="ex"><i>f</i>(<i>x</i>) = 3<i>x</i>² − 5<i>x</i> + 2 : <i>f</i> ′(<i>x</i>) = 6<i>x</i> − 5 (la constante disparaît).<br><i>g</i>(<i>x</i>) = <i>x</i>√<i>x</i> : <i>u</i> = <i>x</i>, <i>v</i> = √<i>x</i>, <i>g</i> ′(<i>x</i>) = √<i>x</i> + <i>x</i>/(2√<i>x</i>) pour <i>x</i> &gt; 0.<br><i>k</i>(<i>x</i>) = 1/(<i>x</i>² + 1) : <i>k</i> ′(<i>x</i>) = −2<i>x</i>/(<i>x</i>² + 1)².</div>
<p><b>La valeur absolue en 0</b>. Le taux de variation vaut |<i>h</i>|/<i>h</i> : 1 si <i>h</i> &gt; 0, −1 si <i>h</i> &lt; 0. Il ne se rapproche d'aucun nombre unique : la fonction n'est <b>pas dérivable en 0</b>. La courbe y fait un angle.</p>
<svg viewBox="0 0 260 150" width="100%" style="max-height:170px" role="img"><title>Courbe de la valeur absolue : un angle en 0, pente −1 à gauche et pente 1 à droite</title><g stroke="currentColor" fill="none"><line x1="10" y1="130" x2="250" y2="130"/><line x1="130" y1="10" x2="130" y2="140"/><path d="M30 30 L130 130 L230 30" stroke-width="2"/></g><g fill="currentColor" font-size="12"><text x="36" y="70">pente −1</text><text x="180" y="70">pente 1</text><text x="136" y="124">angle en 0</text></g></svg>`},
  {t:"Niveau bac",c:"Méthodes",h:`<p><b>Méthode</b> : 1) reconnaître la structure (somme, produit, quotient) ; 2) nommer <i>u</i> et <i>v</i>, écrire <i>u</i>′ et <i>v</i>′ ; 3) appliquer la formule ; 4) simplifier, souvent en factorisant pour étudier le signe ensuite.</p>
<div class="ex"><i>h</i>(<i>x</i>) = (<i>x</i> + 1)/(<i>x</i> − 2) sur ]2 ; +∞[. <i>u</i> = <i>x</i> + 1, <i>u</i>′ = 1 ; <i>v</i> = <i>x</i> − 2, <i>v</i>′ = 1. <i>h</i> ′(<i>x</i>) = (1 × (<i>x</i> − 2) − (<i>x</i> + 1) × 1)/(<i>x</i> − 2)² = −3/(<i>x</i> − 2)².</div>
<div class="ex"><i>f</i>(<i>x</i>) = (2<i>x</i> + 1)√<i>x</i> sur ]0 ; +∞[ : <i>f</i> ′(<i>x</i>) = 2√<i>x</i> + (2<i>x</i> + 1)/(2√<i>x</i>). En 1 : 2 + 3/2 = 3,5.</div>
<div class="ex"><i>q</i>(<i>x</i>) = <i>x</i>²/(<i>x</i> + 1) : <i>q</i> ′(<i>x</i>) = (2<i>x</i>(<i>x</i> + 1) − <i>x</i>²)/(<i>x</i> + 1)² = (<i>x</i>² + 2<i>x</i>)/(<i>x</i> + 1)².</div>
<p><b>Pièges</b> :</p>
<ul><li>(<i>uv</i>)′ ≠ <i>u</i>′<i>v</i>′ : (<i>x</i> × <i>x</i>)′ vaut 2<i>x</i>, pas 1 × 1 = 1.</li>
<li>Dans le quotient, l'ordre compte : <i>u</i>′<i>v</i> <b>moins</b> <i>uv</i>′. L'inverser change le signe du résultat.</li>
<li>Le carré <i>v</i>² au dénominateur : on le garde factorisé, il est positif.</li>
<li>Domaine : √ n'est dérivable que sur ]0 ; +∞[.</li>
<li>(4/<i>x</i>)′ = 4 × (−1/<i>x</i>²) = −4/<i>x</i>² : un multiple, pas un quotient compliqué.</li></ul>
<p><b>À quoi ça sert ?</b> Une fois <i>f</i> ′ obtenue, son signe donne les variations de <i>f</i> (voir la lettre sur les variations) : c'est le cœur de presque tous les exercices d'analyse.</p>
<p>À très bientôt pour la lettre suivante.</p>`}],
 retiens:"(xⁿ)′ = n xⁿ⁻¹ pour n entier relatif ; (√x)′ = 1/(2√x) sur ]0 ; +∞[. (u + v)′ = u′ + v′, (uv)′ = u′v + uv′, (1/v)′ = −v′/v², (u/v)′ = (u′v − uv′)/v². La valeur absolue n'est pas dérivable en 0.",
 ex:[
  [1,"Dérivée de f(x) = 5x − 3 :","5",["−3","5x","0"],"La pente d'une droite est constante."],
  [1,"Dérivée de f(x) = x³ :","3x²",["x²","3x³","3x"],"On descend l'exposant et on retire 1.",{pieges:{"3x³":"Après avoir descendu l'exposant, on le diminue de 1 : 3x²."}}],
  [1,"Dérivée de f(x) = 1/x :","−1/x²",["1/x²","−1/x","1"],"(x<sup>−1</sup>)′ = −x<sup>−2</sup>.",{pieges:{"1/x²":"La fonction inverse décroît sur chaque intervalle : sa dérivée est négative."}}],
  [1,"Dérivée de f(x) = √x (x > 0) :","1/(2√x)",["2√x","1/√x","√x/2"],"Formule à connaître."],
  [1,"Dérivée de f(x) = 7 :","0",["7","1","7x"],"Une constante ne varie pas."],
  [1,"Dérivée de f(x) = x<sup>5</sup> :","5x⁴",["5x⁵","x⁴","4x⁵"],"n xⁿ⁻¹ avec n = 5."],
  [2,"Dérivée de f(x) = 3x² − 5x + 2 :","6x − 5",["6x − 3","3x − 5","6x + 2"],"3 × 2x − 5 + 0.",{pieges:{"6x − 3":"La dérivée de la constante 2 est 0 : elle disparaît."}}],
  [2,"Dérivée de g(x) = x√x (x > 0) :","√x + x/(2√x)",["1/(2√x)","√x + 1/(2√x)","x/(2√x)"],"u′v + uv′ avec u = x, v = √x.",{pieges:{"1/(2√x)":"C'est u′ × v′ : la dérivée d'un produit est u′v + uv′."}}],
  [2,"Formule de la dérivée d'un produit :","u′v + uv′",["u′v′","u′v − uv′","u′v + v′"],"Chaque facteur varie à son tour.",{pieges:{"u′v′":"Contre-exemple : x × x = x² a pour dérivée 2x, pas 1 × 1."}}],
  [2,"Dérivée de k(x) = 1/(x² + 1) :","−2x/(x² + 1)²",["1/(2x)","−1/(x² + 1)²","2x/(x² + 1)²"],"(1/v)′ = −v′/v² avec v′ = 2x.",{pieges:{"1/(2x)":"On n'inverse pas la dérivée : (1/v)′ = −v′/v²."}}],
  [2,"Dérivée de f(x) = 1/x² (x ≠ 0) :","−2/x³",["2/x³","−2/x","−1/(2x)"],"(x<sup>−2</sup>)′ = −2x<sup>−3</sup>."],
  [2,"La fonction valeur absolue en 0 est :","non dérivable",["dérivable, de nombre dérivé 0","dérivable, de nombre dérivé 1","non définie"],"Le taux vaut 1 à droite et −1 à gauche."],
  [2,"Pour h < 0, le taux |h|/h de la valeur absolue en 0 vaut :","−1",["1","0","h"],"|h| = −h quand h < 0."],
  [3,"Dérivée de h(x) = (x + 1)/(x − 2) sur ]2 ; +∞[ :","−3/(x − 2)²",["3/(x − 2)²","1","−1/(x − 2)²"],"(1 × (x − 2) − (x + 1) × 1)/(x − 2)².",{pieges:{"3/(x − 2)²":"L'ordre est u′v − uv′ : en l'inversant on change le signe.","1":"On ne dérive pas le numérateur et le dénominateur séparément."}}],
  [3,"f(x) = (2x + 1)√x. Calculer f ′(1).","3,5",["2","1","3"],"2√1 + 3/(2√1) = 2 + 1,5.",{pieges:{"1":"2 × 1/2 = u′v′ : il faut u′v + uv′."}}],
  [3,"Dérivée de q(x) = x²/(x + 1) :","(x² + 2x)/(x + 1)²",["2x","(x² + 2x)/(x + 1)","(3x² + 2x)/(x + 1)²"],"(2x(x + 1) − x²)/(x + 1)²."],
  [3,"Ensemble où la fonction racine carrée est dérivable :","]0 ; +∞[",["[0 ; +∞[","ℝ","]−∞ ; 0["],"Définie en 0 mais pas dérivable en 0.",{pieges:{"[0 ; +∞[":"√ est définie en 0, mais sa tangente y est verticale : pas dérivable en 0."}}],
  [3,"f(x) = x³ − 3x. Calculer f ′(2).","9",["2","6","3"],"f ′(x) = 3x² − 3 ; 12 − 3 = 9."],
  [3,"Dérivée de f(x) = 4/x :","−4/x²",["4/x²","−1/(4x²)","4"],"4 × (−1/x²)."]],
 idees:[["La fonction dérivée donne le nombre dérivé en chaque point","derivee+point|chaque"],["La dérivée de x puissance n est n fois x puissance n moins 1","puissance|exposant"],["La dérivée d'un produit est u prime v plus u v prime","produit+u"],["La valeur absolue n'est pas dérivable en 0 car la courbe fait un angle","absolue+angle|pas derivable"]]
},
{id:"ma-variations", dom:"Analyse", icone:"🎢", titre:"Variations, extremums, optimisation",
 cles:["sens de variation","tableau de variations","signe de la dérivée","croissante","décroissante","constante","extremum","maximum","minimum","tangente horizontale","optimisation","fonction paire","fonction impaire","symétrie","position relative","inégalité","étude de fonction","f'(x)>0"],
 accroche:"Sur des montagnes russes, tu sais si tu montes ou descends sans voir toute la piste : il suffit de sentir la pente sous tes pieds. La dérivée, c'est cette pente.",
 etages:[
  {t:"L'essentiel",c:"Cours",h:`<p>Chère lectrice, pourquoi le signe de la dérivée dit-il si une fonction monte ? Parce que <i>f</i> ′(<i>x</i>) est la pente de la tangente : pente positive, la courbe monte ; pente négative, elle descend.</p>
<p><b>Théorème</b> (admis) : sur un <b>intervalle</b> I, pour <i>f</i> dérivable,</p>
<ul><li>si <i>f</i> ′(<i>x</i>) ≥ 0 pour tout <i>x</i> de I, <i>f</i> est croissante sur I ;</li>
<li>si <i>f</i> ′(<i>x</i>) ≤ 0 pour tout <i>x</i> de I, <i>f</i> est décroissante sur I ;</li>
<li><i>f</i> est constante sur I si et seulement si <i>f</i> ′ est nulle sur I.</li></ul>
<p><b>Méthode</b> : calculer <i>f</i> ′, étudier son signe (voir les lettres sur le calcul et le second degré), puis dresser le tableau : une ligne pour le signe de <i>f</i> ′, une ligne de flèches pour <i>f</i>.</p>
<div class="ex"><i>f</i>(<i>x</i>) = <i>x</i>² − 4<i>x</i> + 1. <i>f</i> ′(<i>x</i>) = 2<i>x</i> − 4, négatif pour <i>x</i> &lt; 2, positif pour <i>x</i> &gt; 2. Donc <i>f</i> décroît sur ]−∞ ; 2], croît sur [2 ; +∞[, et admet un minimum <i>f</i>(2) = 4 − 8 + 1 = −3.</div>
<p>Attention : ne confonds pas le signe de <i>f</i> ′ (qui dit si <i>f</i> monte) et le signe de <i>f</i> (qui dit si la courbe est au-dessus de l'axe).</p>`},
  {t:"Approfondir",c:"Cours",h:`<p><b>Extremums</b>. Si <i>f</i> admet un extremum local en <i>a</i>, intérieur à l'intervalle, alors <i>f</i> ′(<i>a</i>) = 0 : la tangente y est <b>horizontale</b>. La réciproque est fausse : pour <i>x</i>³, <i>f</i> ′(0) = 0 mais pas d'extremum (la fonction monte avant et après). Il y a un extremum quand <i>f</i> ′ <b>s'annule en changeant de signe</b>.</p>
<svg viewBox="0 0 300 260" width="100%" style="max-height:240px" role="img"><title>Courbe de f(x) = x³ − 3x : maximum local 2 en x = −1, minimum local −2 en x = 1, tangentes horizontales</title><g stroke="currentColor" fill="none"><line x1="10" y1="150" x2="295" y2="150"/><line x1="150" y1="10" x2="150" y2="255"/><polyline stroke-width="2" points="55.5,238.8 60.0,210.0 64.5,184.8 69.0,163.0 73.5,144.4 78.0,128.9 82.5,116.2 87.0,106.3 91.5,98.9 96.0,93.8 100.5,90.9 105.0,90.0 109.5,90.9 114.0,93.4 118.5,97.3 123.0,102.5 127.5,108.8 132.0,115.9 136.5,123.8 141.0,132.2 145.5,141.0 150.0,150.0 154.5,159.0 159.0,167.8 163.5,176.2 168.0,184.1 172.5,191.3 177.0,197.5 181.5,202.7 186.0,206.6 190.5,209.1 195.0,210.0 199.5,209.1 204.0,206.2 208.5,201.1 213.0,193.7 217.5,183.7 222.0,171.1 226.5,155.6 231.0,137.0 235.5,115.2 240.0,90.0 244.5,61.2"/><line x1="80" y1="90" x2="130" y2="90" stroke-dasharray="4 3"/><line x1="170" y1="210" x2="220" y2="210" stroke-dasharray="4 3"/></g><g fill="currentColor" font-size="12"><circle cx="105" cy="90" r="4"/><circle cx="195" cy="210" r="4"/><text x="70" y="80">max (−1 ; 2)</text><text x="168" y="230">min (1 ; −2)</text></g></svg>
<div class="ex"><i>f</i>(<i>x</i>) = <i>x</i>³ − 3<i>x</i> : <i>f</i> ′(<i>x</i>) = 3<i>x</i>² − 3 = 3(<i>x</i> − 1)(<i>x</i> + 1). Positive à l'extérieur de [−1 ; 1], négative entre. Maximum local <i>f</i>(−1) = 2, minimum local <i>f</i>(1) = −2.</div>
<p><b>Second degré par la dérivée</b> : <i>f</i>(<i>x</i>) = <i>ax</i>² + <i>bx</i> + <i>c</i> donne <i>f</i> ′(<i>x</i>) = 2<i>ax</i> + <i>b</i>, nulle en −<i>b</i>/(2<i>a</i>) : on retrouve le sommet. Si <i>a</i> &gt; 0, minimum ; si <i>a</i> &lt; 0, maximum.</p>
<p><b>Parité</b> (sur un ensemble symétrique par rapport à 0) : <i>f</i> est <b>paire</b> si <i>f</i>(−<i>x</i>) = <i>f</i>(<i>x</i>) : courbe symétrique par rapport à l'axe des ordonnées (<i>x</i>², |<i>x</i>|). <i>f</i> est <b>impaire</b> si <i>f</i>(−<i>x</i>) = −<i>f</i>(<i>x</i>) : courbe symétrique par rapport à l'origine (<i>x</i>³, 1/<i>x</i>, <i>x</i>³ − 3<i>x</i>). Utile : on étudie <i>f</i> sur [0 ; +∞[ et on complète par symétrie.</p>`},
  {t:"Niveau bac",c:"Méthodes",h:`<p><b>Optimisation</b> : 1) choisir la variable et son intervalle ; 2) exprimer la grandeur à optimiser ; 3) dériver, signe, tableau ; 4) conclure par une phrase en contexte, avec l'unité.</p>
<div class="ex">Bénéfice (en centaines d'euros) <i>B</i>(<i>x</i>) = −<i>x</i>² + 40<i>x</i> − 300 pour <i>x</i> objets, <i>x</i> ∈ [10 ; 30]. <i>B</i> ′(<i>x</i>) = −2<i>x</i> + 40, positive avant 20, négative après. Maximum <i>B</i>(20) = −400 + 800 − 300 = 100, soit 10 000 € pour 20 objets.</div>
<p><b>Démontrer une inégalité</b> : pour montrer <i>x</i>³ ≥ 3<i>x</i> − 2 sur [0 ; +∞[, on étudie <i>g</i>(<i>x</i>) = <i>x</i>³ − 3<i>x</i> + 2. <i>g</i> ′(<i>x</i>) = 3(<i>x</i> − 1)(<i>x</i> + 1) : sur [0 ; +∞[, <i>g</i> décroît jusqu'à 1 puis croît. Son minimum est <i>g</i>(1) = 0, donc <i>g</i>(<i>x</i>) ≥ 0.</p>
<p><b>Position relative de deux courbes</b> : étudier le signe de <i>f</i>(<i>x</i>) − <i>g</i>(<i>x</i>). Positif : C<sub><i>f</i></sub> au-dessus de C<sub><i>g</i></sub>.</p>
<p><b>Pièges</b> :</p>
<ul><li>Oublier le signe de <i>a</i> quand <i>f</i> ′ est un trinôme : −(<i>x</i> − 1)(<i>x</i> − 5) est positif <b>entre</b> 1 et 5.</li>
<li>Donner l'abscisse au lieu de la valeur de l'extremum, ou l'inverse : lis bien « en quelle valeur » ou « quel est le maximum ».</li>
<li>Croire que <i>f</i> ′(<i>a</i>) = 0 suffit pour un extremum.</li>
<li>Comparer les dérivées pour comparer les courbes : c'est <i>f</i> − <i>g</i> qu'il faut étudier.</li></ul>
<p><b>À quoi ça sert ?</b> Minimiser un coût, la matière d'une canette, un temps de trajet ; maximiser une aire, un bénéfice, une portée.</p>
<p>À très bientôt pour la lettre suivante.</p>`}],
 retiens:"Sur un intervalle : f′ ≥ 0, f croissante ; f′ ≤ 0, f décroissante ; f′ = 0, f constante. Un extremum intérieur annule f′ (tangente horizontale) ; f′ doit changer de signe. Paire : symétrie d'axe (Oy) ; impaire : symétrie de centre O.",
 ex:[
  [1,"f ′(x) > 0 pour tout x d'un intervalle I. Alors f est :","croissante sur I",["décroissante sur I","positive sur I","constante sur I"],"Pente positive : la courbe monte.",{pieges:{"positive sur I":"Le signe de f ′ donne le sens de variation, pas le signe de f."}}],
  [1,"f(x) = x² − 4x + 1. f ′(x) =","2x − 4",["2x − 3","x − 4","2x + 1"],"2x − 4 + 0."],
  [1,"Minimum de f(x) = x² − 4x + 1 :","−3",["2","1","−4"],"Atteint en 2 : f(2) = −3.",{pieges:{"2":"2 est l'abscisse du minimum ; le minimum vaut f(2) = −3."}}],
  [1,"f ′(x) = −3 pour tout réel x. Alors f est :","décroissante sur ℝ",["croissante sur ℝ","constante sur ℝ","négative sur ℝ"],"Dérivée négative."],
  [1,"f ′(x) = 0 pour tout x d'un intervalle. Alors f est :","constante",["nulle","croissante","affine non constante"],"Pente nulle partout.",{pieges:{"nulle":"f peut valoir 5 partout : f ′ = 0 dit que f ne varie pas, pas qu'elle vaut 0."}}],
  [1,"f ′(x) = 2x + 6. Alors f est :","décroissante sur ]−∞ ; −3]",["croissante sur ]−∞ ; −3]","décroissante sur [−3 ; +∞[","décroissante sur ]−∞ ; 3]"],"2x + 6 ≤ 0 pour x ≤ −3."],
  [2,"f(x) = x³ : f ′(0) = 0. En 0, f admet :","pas d'extremum",["un minimum","un maximum","une tangente verticale"],"f ′(x) = 3x² ≥ 0 ne change pas de signe.",{pieges:{"un minimum":"f ′(a) = 0 ne suffit pas : il faut que f ′ change de signe en a."}}],
  [2,"f est paire si, pour tout x :","f(−x) = f(x)",["f(−x) = −f(x)","f(x) ≥ 0","f(0) = 0"],"Exemple : x²."],
  [2,"La courbe d'une fonction impaire est symétrique par rapport :","à l'origine",["à l'axe des ordonnées","à l'axe des abscisses","à la droite y = x"],"f(−x) = −f(x).",{pieges:{"à l'axe des ordonnées":"C'est le cas des fonctions paires, comme x²."}}],
  [2,"La fonction x ↦ x³ − x est :","impaire",["paire","ni paire ni impaire","paire et impaire"],"(−x)³ − (−x) = −(x³ − x)."],
  [2,"f(x) = x³ − 3x. Abscisses des extremums locaux :","−1 et 1",["0","−√3 et √3","−3 et 3"],"f ′(x) = 3(x − 1)(x + 1) change de signe en −1 et 1.",{pieges:{"−√3 et √3":"Ce sont des solutions de f(x) = 0 ; les extremums annulent f ′, pas f."}}],
  [2,"f(x) = ax² + bx + c. f ′(x) =","2ax + b",["ax + b","2ax + b + c","2a + b"],"(ax²)′ = 2ax, (bx)′ = b, c′ = 0."],
  [2,"Maximum local de f(x) = x³ − 3x :","2",["−1","−2","0"],"f(−1) = −1 + 3 = 2."],
  [3,"Pour prouver x³ − 3x + 2 ≥ 0 sur [0 ; +∞[, on :","étudie ses variations et son minimum",["teste quelques valeurs","calcule un discriminant","regarde sa valeur en 0"],"Le minimum g(1) = 0 donne l'inégalité."],
  [3,"g(x) = x³ − 3x + 2. Minimum de g sur [0 ; +∞[ :","0",["1","2","−2"],"Atteint en 1 : 1 − 3 + 2 = 0.",{pieges:{"1":"1 est l'abscisse où le minimum est atteint ; sa valeur est g(1) = 0."}}],
  [3,"C<sub>f</sub> est au-dessus de C<sub>g</sub> sur I si, sur I :","f(x) − g(x) ≥ 0",["f ′(x) ≥ g ′(x)","f(0) ≥ g(0)","f est croissante"],"On étudie le signe de la différence.",{pieges:{"f ′(x) ≥ g ′(x)":"Comparer les pentes ne compare pas les hauteurs : on étudie f − g."}}],
  [3,"B(x) = −x² + 40x − 300. Valeur maximale de B :","100",["20","400","−300"],"B ′(x) = −2x + 40 s'annule en 20 ; B(20) = 100."],
  [3,"f ′(x) = −(x − 1)(x − 5). Alors f est :","croissante sur [1 ; 5]",["décroissante sur [1 ; 5]","croissante sur [5 ; +∞[","croissante sur ]−∞ ; 1]"],"a = −1 : f ′ positive entre les racines.",{pieges:{"décroissante sur [1 ; 5]":"Signe de a oublié : avec le signe moins, f ′ est positive entre 1 et 5."}}],
  [3,"En un extremum intérieur, la tangente est :","horizontale",["verticale","passe par l'origine","de pente 1"],"f ′(a) = 0."]],
 idees:[["Le signe de la dérivée donne le sens de variation","signe+derivee"],["Un extremum annule la dérivée et la tangente y est horizontale","extremum+horizontale|nul"],["Il faut que la dérivée change de signe","change+signe"],["Une fonction paire est symétrique par rapport à l'axe des ordonnées, une impaire par rapport à l'origine","paire+symetri"]]
},
{id:"ma-exponentielle", dom:"Analyse", icone:"🦠", titre:"Fonction exponentielle",
 cles:["exponentielle","exp","exp(x)","e^x","nombre e","e","f'=f","f(0)=1","propriétés algébriques","exp(x+y)","e^(-x)","e^(at)","e^(kt)","e^(-kt)","croissance exponentielle","décroissance exponentielle","décroissance radioactive","méthode d'euler","(1+1/n)^n","suite géométrique","intérêts composés"],
 accroche:"Une colonie de bactéries grandit d'autant plus vite qu'elle est nombreuse. Une fonction dont la vitesse de croissance est égale à elle-même : voilà toute l'idée de l'exponentielle.",
 etages:[
  {t:"L'essentiel",c:"Cours",h:`<p>Chère lectrice, existe-t-il une fonction qui soit sa propre dérivée ? Oui, et elle est unique si l'on impose qu'elle vaille 1 en 0. On admet son existence et son unicité : c'est la <b>fonction exponentielle</b>, notée exp, définie sur ℝ par <b>exp′ = exp et exp(0) = 1</b>.</p>
<p>Ses règles de calcul ressemblent à celles des puissances, pour tous réels <i>x</i> et <i>y</i> :</p>
<ul><li>exp(<i>x</i> + <i>y</i>) = exp(<i>x</i>) × exp(<i>y</i>) ;</li>
<li>exp(<i>x</i>) × exp(−<i>x</i>) = 1, donc exp(−<i>x</i>) = 1/exp(<i>x</i>) ;</li>
<li>exp(<i>x</i> − <i>y</i>) = exp(<i>x</i>)/exp(<i>y</i>) et exp(<i>nx</i>) = (exp(<i>x</i>))<sup><i>n</i></sup> pour <i>n</i> entier.</li></ul>
<p>On pose <b>e = exp(1) ≈ 2,718</b>. Alors exp(<i>n</i>) = e<sup><i>n</i></sup>, et l'on écrit pour tout réel <i>x</i> : <b>exp(<i>x</i>) = e<sup><i>x</i></sup></b>. Les règles deviennent naturelles : e<sup>3</sup> × e<sup>2</sup> = e<sup>5</sup>, e<sup>0</sup> = 1, 1/e<sup><i>x</i></sup> = e<sup>−<i>x</i></sup>, e<sup>2<i>x</i></sup> = (e<sup><i>x</i></sup>)².</p>
<div class="ex">Simplifier e<sup><i>x</i>+1</sup>/e<sup><i>x</i>−1</sup> = e<sup>(<i>x</i>+1)−(<i>x</i>−1)</sup> = e<sup>2</sup>.</div>
<p>Attention : e<sup><i>a</i>+<i>b</i></sup> n'est pas e<sup><i>a</i></sup> + e<sup><i>b</i></sup>, et la dérivée de e<sup><i>x</i></sup> n'est pas <i>x</i>e<sup><i>x</i>−1</sup> : ce n'est pas une puissance de <i>x</i>, l'exposant est la variable.</p>`},
  {t:"Approfondir",c:"Cours",h:`<p><b>Signe</b> : e<sup><i>x</i></sup> × e<sup>−<i>x</i></sup> = 1, donc e<sup><i>x</i></sup> ne s'annule jamais ; et e<sup><i>x</i></sup> = (e<sup><i>x</i>/2</sup>)² est un carré non nul : <b>e<sup><i>x</i></sup> &gt; 0 pour tout <i>x</i></b>.</p>
<p><b>Variations</b> : exp′ = exp &gt; 0, donc exp est <b>strictement croissante</b> sur ℝ. Conséquences : e<sup><i>a</i></sup> = e<sup><i>b</i></sup> ⇔ <i>a</i> = <i>b</i> ; e<sup><i>a</i></sup> &lt; e<sup><i>b</i></sup> ⇔ <i>a</i> &lt; <i>b</i>. La courbe passe par (0 ; 1) avec une tangente <i>y</i> = <i>x</i> + 1, et par (1 ; e).</p>
<svg viewBox="0 0 280 280" width="100%" style="max-height:260px" role="img"><title>Courbe de la fonction exponentielle, passant par (0 ; 1) avec la tangente y = x + 1, et par (1 ; e)</title><g stroke="currentColor" fill="none"><line x1="10" y1="260" x2="275" y2="260"/><line x1="180" y1="60" x2="180" y2="275"/><polyline stroke-width="2" points="30.0,258.0 40.0,257.6 50.0,257.0 60.0,256.4 70.0,255.6 80.0,254.6 90.0,253.4 100.0,251.9 110.0,250.1 120.0,248.0 130.0,245.3 140.0,242.0 150.0,238.0 160.0,233.2 170.0,227.3 180.0,220.0 190.0,211.1 200.0,200.3 210.0,187.1 220.0,171.0 230.0,151.3 240.0,127.2 250.0,97.8 255.0,80.7"/><line x1="130" y1="260" x2="255" y2="160" stroke-dasharray="5 4"/></g><g fill="currentColor" font-size="12"><circle cx="180" cy="220" r="4"/><circle cx="230" cy="151.3" r="4"/><text x="186" y="236">(0 ; 1)</text><text x="196" y="146">(1 ; e)</text><text x="60" y="200">y = x + 1</text></g></svg>
<p><b>Dérivée de <i>t</i> ↦ e<sup><i>at</i></sup></b> : <b><i>a</i>e<sup><i>at</i></sup></b>. Pour <i>k</i> &gt; 0, <i>t</i> ↦ e<sup><i>kt</i></sup> est croissante (croissance exponentielle) et <i>t</i> ↦ e<sup>−<i>kt</i></sup> décroissante (décroissance exponentielle), toujours positive.</p>
<p><b>Lien avec les suites géométriques</b> : <i>u<sub>n</sub></i> = e<sup><i>an</i></sup> = (e<sup><i>a</i></sup>)<sup><i>n</i></sup> est géométrique de raison e<sup><i>a</i></sup>. L'exponentielle est la version « en temps continu » d'une évolution à taux fixe (voir la lettre sur les suites arithmétiques et géométriques). Exemple : une masse radioactive <i>m</i>(<i>t</i>) = <i>m</i><sub>0</sub>e<sup>−<i>kt</i></sup> diminue sans jamais s'annuler.</p>`},
  {t:"Niveau bac",c:"Méthodes",h:`<p><b>Méthode d'Euler</b> : si <i>f</i> ′ = <i>f</i>, alors pour un petit pas <i>h</i>, <i>f</i>(<i>x</i> + <i>h</i>) ≈ <i>f</i>(<i>x</i>) + <i>h f</i>(<i>x</i>) = (1 + <i>h</i>)<i>f</i>(<i>x</i>). Avec <i>h</i> = 0,1 en partant de 1 : 1 ; 1,1 ; 1,21… une suite géométrique de raison 1 + <i>h</i>.</p>
<pre><code>def euler(n):
    h = 1 / n
    y = 1
    for k in range(n):
        y = y + h * y
    return y</code></pre>
<p><code>euler(n)</code> calcule (1 + 1/<i>n</i>)<sup><i>n</i></sup>, valeur approchée de e = exp(1) : 2 pour <i>n</i> = 1, 2,25 pour <i>n</i> = 2, environ 2,59 pour <i>n</i> = 10, et l'on s'approche de 2,718… quand <i>n</i> grandit.</p>
<p><b>L'histoire de e</b>. En 1683, Jacques Bernoulli étudie des intérêts composés de plus en plus souvent : c'est la question des (1 + 1/<i>n</i>)<sup><i>n</i></sup>. Au XVIII<sup>e</sup> siècle, Euler, l'auteur des célèbres <i>Lettres à une princesse d'Allemagne</i>, impose la lettre e et en calcule de nombreuses décimales.</p>
<p><b>Gestes sans calculatrice</b> :</p>
<ul><li>Équation e<sup><i>A</i></sup> = e<sup><i>B</i></sup> ⇔ <i>A</i> = <i>B</i> : e<sup>2<i>x</i>−1</sup> = e<sup>5</sup> ⇔ <i>x</i> = 3.</li>
<li>e<sup><i>x</i></sup> = −2 n'a aucune solution (e<sup><i>x</i></sup> &gt; 0).</li>
<li>Signe de (<i>x</i> − 1)e<sup><i>x</i></sup> : celui de <i>x</i> − 1, car e<sup><i>x</i></sup> &gt; 0.</li>
<li>(<i>x</i>e<sup><i>x</i></sup>)′ = e<sup><i>x</i></sup> + <i>x</i>e<sup><i>x</i></sup> = (<i>x</i> + 1)e<sup><i>x</i></sup> (produit).</li>
<li>(e<sup>3<i>t</i></sup>)′ = 3e<sup>3<i>t</i></sup>, et non e<sup>3<i>t</i></sup>.</li></ul>
<p><b>À quoi ça sert ?</b> Intérêts composés en continu, dilution d'un médicament, décroissance radioactive et datation, refroidissement d'un café, propagation d'une épidémie à ses débuts.</p>
<p>À très bientôt pour la lettre suivante.</p>`}],
 retiens:"exp est l'unique fonction dérivable telle que exp′ = exp et exp(0) = 1. e^(x+y) = eˣeʸ, e^(−x) = 1/eˣ, eˣ > 0, exp strictement croissante. (e^(at))′ = a e^(at). e ≈ 2,718.",
 ex:[
  [1,"exp(0) =","1",["0","e","n'existe pas"],"C'est la condition initiale.",{pieges:{"0":"Par définition exp(0) = 1 ; d'ailleurs eˣ n'est jamais nul."}}],
  [1,"e³ × e² =","e⁵",["e⁶","2e⁵","e³ + e²"],"On additionne les exposants.",{pieges:{"e⁶":"Pour un produit, on additionne les exposants : 3 + 2 = 5."}}],
  [1,"1/eˣ =","e⁻ˣ",["−eˣ","e^(1/x)","e^(x − 1)"],"eˣ × e⁻ˣ = 1."],
  [1,"Dérivée de x ↦ eˣ :","eˣ",["x eˣ⁻¹","1","e"],"exp′ = exp.",{pieges:{"x eˣ⁻¹":"La règle des puissances vaut pour xⁿ ; ici la variable est l'exposant, et exp′ = exp."}}],
  [1,"Valeur approchée de e :","2,718",["3,142","1,618","2,5"],"e = exp(1) ≈ 2,718."],
  [1,"e^(2x) est égal à :","(eˣ)²",["e^(x²)","2eˣ","e² + x"],"e^(2x) = e^(x + x) = eˣ × eˣ."],
  [2,"Dérivée de t ↦ e^(3t) :","3e^(3t)",["e^(3t)","3t e^(3t − 1)","e^(3t)/3"],"(e^(at))′ = a e^(at).",{pieges:{"e^(3t)":"Le facteur a = 3 sort devant : (e^(at))′ = a e^(at)."}}],
  [2,"Solutions de eˣ = −2 :","aucune",["x = −2","x = 2","x = 0"],"eˣ > 0 pour tout x."],
  [2,"Solution de e^(2x − 1) = e⁵ :","x = 3",["x = 2","x = 5","x = 2,5"],"2x − 1 = 5.",{pieges:{"x = 2,5":"On a oublié le −1 : 2x − 1 = 5 donne 2x = 6."}}],
  [2,"Sens de variation de t ↦ e^(−0,5t) :","décroissante",["croissante","constante","croissante puis décroissante"],"Dérivée −0,5e^(−0,5t) < 0.",{pieges:{"croissante":"exp est croissante, mais avec −0,5t l'exposant diminue quand t augmente."}}],
  [2,"Signe de (x − 1)eˣ pour x < 1 :","négatif",["positif","nul","il dépend de eˣ"],"eˣ > 0 : signe de x − 1."],
  [2,"Tangente à la courbe de exp au point d'abscisse 0 :","y = x + 1",["y = x","y = ex","y = 1"],"y = e⁰ + e⁰(x − 0)."],
  [2,"La suite u<sub>n</sub> = e^(0,2n) est :","géométrique de raison e^0,2",["arithmétique de raison 0,2","géométrique de raison 0,2","géométrique de raison e"],"u<sub>n+1</sub> = e^0,2 × u<sub>n</sub>."],
  [3,"Dérivée de x ↦ x eˣ :","(x + 1)eˣ",["eˣ","x eˣ","1 + eˣ"],"u′v + uv′ = eˣ + x eˣ.",{pieges:{"eˣ":"C'est u′v′ : pour un produit, (uv)′ = u′v + uv′."}}],
  [3,"Méthode d'Euler, f ′ = f, f(0) = 1, pas 0,1. Valeur approchée de f(0,2) :","1,21",["1,2","1,22","1,1"],"1 × 1,1 × 1,1.",{pieges:{"1,2":"Chaque pas multiplie par 1,1 la valeur déjà obtenue : 1,1 × 1,1 = 1,21."}}],
  [3,"Pour n = 2, (1 + 1/n)ⁿ vaut :","2,25",["2","2,5","3"],"1,5² = 2,25."],
  [3,"Solutions de eˣ > e^(3 − x) :","x > 3/2",["x > 3","x < 3/2","x > 1/2"],"exp croissante : x > 3 − x."],
  [3,"Simplifier e^(x + 1)/e^(x − 1) :","e²",["1","e","e^(2x)"],"Exposant (x + 1) − (x − 1) = 2."],
  [3,"Une masse radioactive suit m(t) = m<sub>0</sub>e^(−kt), k > 0. Elle :","diminue sans jamais s'annuler",["s'annule au bout d'un temps fini","baisse de k chaque année","augmente"],"e^(−kt) > 0 et décroissante."]],
 idees:[["L'exponentielle est l'unique fonction égale à sa dérivée et valant 1 en 0","derivee+1|egale"],["L'exponentielle d'une somme est le produit des exponentielles","somme+produit"],["L'exponentielle est strictement positive et croissante","positive+croissante"],["Une suite géométrique est l'exponentielle à temps discret","geometrique"]]
},
{id:"ma-trigo", dom:"Analyse", icone:"🎡", titre:"Cercle trigonométrique et radian",
 cles:["trigonométrie","cercle trigonométrique","radian","rad","degré","enroulement","point image","longueur d'arc","cosinus","sinus","cos","sin","valeurs remarquables","π/3","π/4","π/6","π/2","angles associés","cos²+sin²=1","sens direct","archimède"],
 accroche:"Sur une grande roue, ta nacelle tourne. Pour dire où tu es, on peut donner un angle, ou bien la distance parcourue sur le cercle. Le radian, c'est cette seconde idée.",
 etages:[
  {t:"L'essentiel",c:"Cours",h:`<p>Chère lectrice, pourquoi abandonner les degrés ? Parce que 360 est un choix humain, venu de l'Antiquité, alors qu'une longueur parcourue sur un cercle est une mesure naturelle.</p>
<p>Le <b>cercle trigonométrique</b> a pour centre l'origine O d'un repère orthonormé, pour rayon 1, et on le parcourt dans le <b>sens direct</b> (inverse des aiguilles d'une montre) à partir du point I(1 ; 0). Sa longueur est 2π.</p>
<p><b>Radian</b> : un angle mesure <i>x</i> radians s'il intercepte un arc de longueur <i>x</i> sur ce cercle. Un tour complet vaut 2π rad, donc <b>180° = π rad</b>. Ainsi 90° = π/2, 60° = π/3, 45° = π/4, 30° = π/6. Sur un cercle de rayon <i>r</i>, un arc d'angle θ radians mesure <i>r</i> × θ.</p>
<p><b>Enroulement</b> : imagine la droite des réels, graduée, que l'on enroule autour du cercle en posant 0 sur I. Chaque réel <i>x</i> vient se poser sur un point M(<i>x</i>), son <b>image</b>. Les réels <i>x</i> et <i>x</i> + 2π ont la même image : un tour de plus ramène au même endroit.</p>
<p><b>Cosinus et sinus d'un réel</b> : cos <i>x</i> est l'<b>abscisse</b> de M(<i>x</i>), sin <i>x</i> son <b>ordonnée</b>. Donc −1 ≤ cos <i>x</i> ≤ 1, −1 ≤ sin <i>x</i> ≤ 1, et, par Pythagore, <b>cos²<i>x</i> + sin²<i>x</i> = 1</b>.</p>
<div class="ex">Image de π : demi-tour, le point (−1 ; 0). Donc cos π = −1 et sin π = 0. Image de π/2 : (0 ; 1).</div>`},
  {t:"Approfondir",c:"Cours",h:`<p><b>Lien avec le triangle rectangle</b> : pour 0 &lt; <i>x</i> &lt; π/2, le triangle formé par O, M(<i>x</i>) et son projeté sur l'axe des abscisses est rectangle, d'hypoténuse 1. Le cosinus « adjacent sur hypoténuse » du collège est donc bien l'abscisse.</p>
<svg viewBox="0 0 300 300" width="100%" style="max-height:260px" role="img"><title>Cercle trigonométrique avec le point image de π/3 : cosinus 1/2 en abscisse, sinus racine de 3 sur 2 en ordonnée</title><g stroke="currentColor" fill="none"><line x1="20" y1="150" x2="285" y2="150"/><line x1="150" y1="15" x2="150" y2="285"/><circle cx="150" cy="150" r="110" stroke-width="2"/><line x1="150" y1="150" x2="205" y2="54.7" stroke-width="2"/><line x1="205" y1="54.7" x2="205" y2="150" stroke-dasharray="4 3"/><line x1="205" y1="54.7" x2="150" y2="54.7" stroke-dasharray="4 3"/><path d="M180 150 A30 30 0 0 0 165 124"/></g><g fill="currentColor" font-size="13"><circle cx="205" cy="54.7" r="4"/><text x="211" y="50">M(π/3)</text><text x="194" y="168">1/2</text><text x="104" y="59">√3/2</text><text x="181" y="140">π/3</text><text x="263" y="166">I</text><text x="136" y="166">O</text></g></svg>
<p><b>Valeurs remarquables</b> :</p>
<ul><li>cos 0 = 1, sin 0 = 0 ;</li><li>cos(π/6) = √3/2, sin(π/6) = 1/2 ;</li><li>cos(π/4) = sin(π/4) = √2/2 ;</li><li>cos(π/3) = 1/2, sin(π/3) = √3/2 ;</li><li>cos(π/2) = 0, sin(π/2) = 1.</li></ul>
<p><b>Démonstration pour π/4</b> : M(π/4) est sur la bissectrice <i>y</i> = <i>x</i>, donc cos = sin = <i>c</i> &gt; 0, et 2<i>c</i>² = 1 donne <i>c</i> = 1/√2 = √2/2.</p>
<p><b>Démonstration pour π/3</b> : OI = OM = 1 et l'angle IOM vaut 60°, donc le triangle OIM est équilatéral. Le pied de la hauteur issue de M est le milieu de [OI] : cos(π/3) = 1/2. Puis sin²(π/3) = 1 − 1/4 = 3/4, et le sinus est positif : sin(π/3) = √3/2.</p>
<p><b>Angles associés</b>, par symétries du cercle : cos(−<i>x</i>) = cos <i>x</i>, sin(−<i>x</i>) = −sin <i>x</i> (symétrie d'axe horizontal) ; cos(π − <i>x</i>) = −cos <i>x</i>, sin(π − <i>x</i>) = sin <i>x</i> ; cos(π + <i>x</i>) = −cos <i>x</i>, sin(π + <i>x</i>) = −sin <i>x</i>.</p>`},
  {t:"Niveau bac",c:"Méthodes",h:`<p><b>Placer un point</b> : écris le réel comme un multiple simple de π, retire des tours complets (2π), puis repère le quart de cercle.</p>
<div class="ex">13π/6 = 2π + π/6 : même image que π/6. 2π/3 = π − π/3 : cos(2π/3) = −1/2 et sin(2π/3) = √3/2. 7π/6 = π + π/6 : sin(7π/6) = −1/2. −π/4 : cos(−π/4) = √2/2, sin(−π/4) = −√2/2.</div>
<p><b>Réflexe des signes</b> : dans le quart en haut à droite, cos et sin sont positifs ; en haut à gauche, cos &lt; 0 et sin &gt; 0 ; en bas à gauche, les deux sont négatifs ; en bas à droite, cos &gt; 0 et sin &lt; 0.</p>
<p><b>Résoudre</b> cos <i>x</i> = 0 sur [0 ; 2π[ : les points d'abscisse 0 sont en haut et en bas, <i>x</i> = π/2 ou <i>x</i> = 3π/2.</p>
<p><b>Pièges</b> : échanger cos et sin (cos = abscisse, sin = ordonnée) ; oublier le signe selon le quart de cercle ; confondre π/3 (60°) et π/6 (30°). Astuce : 1/2 &lt; √2/2 &lt; √3/2, et le plus « grand » angle a le plus grand sinus dans le premier quart.</p>
<p><b>Histoire</b> : Archimède encadrait π en inscrivant et circonscrivant au cercle des polygones réguliers ; avec 96 côtés, il obtint 3 + 10/71 &lt; π &lt; 3 + 1/7. Les Anciens faisaient de la trigonométrie avec la « corde » d'un arc, bien moins commode que nos cosinus et sinus.</p>
<p><b>À quoi ça sert ?</b> Décrire tout ce qui tourne ou oscille : roue, aiguilles, marées, son, courant alternatif, positions des astres. Les fonctions cosinus et sinus elles-mêmes seront étudiées en terminale.</p>
<p>À très bientôt pour la lettre suivante.</p>`}],
 retiens:"π rad = 180°. Le réel x s'enroule sur le point M(x) du cercle trigonométrique ; cos x en est l'abscisse, sin x l'ordonnée, et cos²x + sin²x = 1. Valeurs : cos(π/3) = 1/2, sin(π/3) = √3/2, cos(π/4) = sin(π/4) = √2/2, cos(π/6) = √3/2, sin(π/6) = 1/2.",
 ex:[
  [1,"180° en radians :","π",["2π","π/2","180π"],"Un demi-tour vaut π rad."],
  [1,"60° en radians :","π/3",["π/6","π/2","3π"],"180/60 = 3.",{pieges:{"π/6":"π/6 correspond à 30° : 60° est le tiers de 180°, d'où π/3."}}],
  [1,"Longueur du cercle trigonométrique :","2π",["π","1","4π"],"2π × 1."],
  [1,"cos x est, pour le point image M(x) :","son abscisse",["son ordonnée","la longueur OM","la longueur de l'arc"],"Le sinus est l'ordonnée.",{pieges:{"son ordonnée":"L'ordonnée est sin x ; cos x se lit sur l'axe horizontal."}}],
  [1,"cos 0 =","1",["0","−1","π"],"M(0) = I(1 ; 0)."],
  [1,"Coordonnées du point image de π :","(−1 ; 0)",["(1 ; 0)","(0 ; −1)","(0 ; 1)"],"Un demi-tour depuis I."],
  [2,"cos(π/3) =","1/2",["√3/2","√2/2","1/3"],"Triangle équilatéral OIM.",{pieges:{"√3/2":"√3/2 est sin(π/3) : à 60°, le point est plus haut qu'il n'est à droite."}}],
  [2,"sin(π/4) =","√2/2",["1/2","√3/2","1"],"Point sur la bissectrice."],
  [2,"sin(π/6) =","1/2",["√3/2","√2/2","1/6"],"À 30°, le point est à mi-hauteur."],
  [2,"Pour tout réel x, cos²x + sin²x =","1",["0","2","π"],"Pythagore dans un cercle de rayon 1."],
  [2,"cos(−x) =","cos x",["−cos x","sin x","−sin x"],"Symétrie par rapport à l'axe des abscisses.",{pieges:{"−cos x":"La symétrie d'axe horizontal garde l'abscisse : c'est le sinus qui change de signe."}}],
  [2,"sin(π − x) =","sin x",["−sin x","cos x","−cos x"],"Symétrie par rapport à l'axe des ordonnées."],
  [2,"Arc de cercle de rayon 3 cm et d'angle 2 rad. Longueur :","6 cm",["1,5 cm","5 cm","6π cm"],"r × θ = 3 × 2.",{pieges:{"6π cm":"L'angle est déjà en radians : la longueur vaut r × θ, sans π supplémentaire."}}],
  [3,"cos(2π/3) =","−1/2",["1/2","−√3/2","√3/2"],"2π/3 = π − π/3 : cos(π − x) = −cos x.",{pieges:{"1/2":"2π/3 est dans le quart en haut à gauche : le cosinus y est négatif."}}],
  [3,"sin(5π/6) =","1/2",["−1/2","√3/2","−√3/2"],"5π/6 = π − π/6 : même sinus que π/6."],
  [3,"Le réel 13π/6 a la même image que :","π/6",["π/3","−π/6","7π/6"],"13π/6 = 2π + π/6."],
  [3,"cos(−π/4) =","√2/2",["−√2/2","1/2","−1/2"],"cos(−x) = cos x.",{pieges:{"−√2/2":"C'est sin(−π/4) qui vaut −√2/2 ; le cosinus est inchangé."}}],
  [3,"sin(7π/6) =","−1/2",["1/2","−√3/2","√3/2"],"7π/6 = π + π/6 : sin(π + x) = −sin x."],
  [3,"Solutions de cos x = 0 sur [0 ; 2π[ :","π/2 et 3π/2",["0 et π","π/2 seulement","0"],"Points d'abscisse nulle : en haut et en bas."]],
 idees:[["Un radian mesure l'angle par la longueur de l'arc sur le cercle de rayon 1","arc|longueur+radian"],["Pi radians valent 180 degrés","pi|π+180"],["Le cosinus est l'abscisse et le sinus l'ordonnée du point image","abscisse+ordonnee"],["Cosinus carré plus sinus carré égale 1","carre+1|un"]]
},
/* ───────────── GÉOMÉTRIE ───────────── */
{id:"ma-produit-scalaire", dom:"Géométrie", icone:"📐", titre:"Produit scalaire",
 cles:["produit scalaire","u.v","vecteur","projection orthogonale","projeté orthogonal","cosinus","angle","norme","orthogonal","orthogonalité","bilinéarité","symétrie","coordonnées","xx'+yy'","base orthonormée","al-kashi","théorème d'al-kashi","ma.mb","cercle de diamètre","milieu","longueur"],
 accroche:"Tirer une valise à roulettes avec la poignée inclinée : une partie de ton effort sert à avancer, une autre est perdue vers le haut. Le produit scalaire mesure la part utile.",
 etages:[
  {t:"L'essentiel",c:"Cours",h:`<p>Chère lectrice, comment multiplier deux flèches ? Pas n'importe comment : on veut savoir <b>combien l'une va dans la direction de l'autre</b>. Le résultat est un nombre (un « scalaire »), pas un vecteur.</p>
<p><b>Par la projection</b> : pour <i>u</i> = AB et <i>v</i> = AC (vecteurs), soit H le projeté orthogonal de C sur la droite (AB). Alors <i>u</i> · <i>v</i> = AB × AH si H est du côté de B par rapport à A, et −AB × AH sinon.</p>
<p><b>Par le cosinus</b> : <b><i>u</i> · <i>v</i> = ‖<i>u</i>‖ × ‖<i>v</i>‖ × cos θ</b>, où θ est l'angle entre les deux vecteurs. Angle aigu : positif ; angle obtus : négatif ; angle droit : nul.</p>
<svg viewBox="0 0 300 170" width="100%" style="max-height:200px" role="img"><title>Vecteurs AB et AC ; H est le projeté orthogonal de C sur (AB) ; le produit scalaire vaut AB × AH</title><g stroke="currentColor" fill="none" stroke-width="2"><line x1="30" y1="140" x2="270" y2="140"/><line x1="30" y1="140" x2="170" y2="40"/></g><g stroke="currentColor" fill="none"><line x1="170" y1="40" x2="170" y2="140" stroke-dasharray="4 3"/><path d="M160 140 V130 H170"/></g><g fill="currentColor" font-size="13"><circle cx="30" cy="140" r="3"/><circle cx="270" cy="140" r="3"/><circle cx="170" cy="40" r="3"/><circle cx="170" cy="140" r="3"/><text x="20" y="160">A</text><text x="268" y="160">B</text><text x="174" y="36">C</text><text x="166" y="160">H</text><text x="70" y="128">θ</text></g></svg>
<ul><li><b>Orthogonalité</b> : <i>u</i> · <i>v</i> = 0 si et seulement si <i>u</i> et <i>v</i> sont orthogonaux (le vecteur nul étant orthogonal à tout vecteur).</li>
<li><i>u</i> · <i>u</i> = ‖<i>u</i>‖², que l'on note aussi <i>u</i>².</li></ul>
<div class="ex">‖<i>u</i>‖ = 3, ‖<i>v</i>‖ = 4, angle π/3 : <i>u</i> · <i>v</i> = 3 × 4 × 1/2 = 6 (cos(π/3) : voir la lettre sur le cercle trigonométrique).</div>`},
  {t:"Approfondir",c:"Cours",h:`<p><b>Règles de calcul</b> : symétrie <i>u</i> · <i>v</i> = <i>v</i> · <i>u</i> ; bilinéarité <i>u</i> · (<i>v</i> + <i>w</i>) = <i>u</i> · <i>v</i> + <i>u</i> · <i>w</i> et (<i>ku</i>) · <i>v</i> = <i>k</i>(<i>u</i> · <i>v</i>). On développe donc comme avec des nombres :</p>
<ul><li>‖<i>u</i> + <i>v</i>‖² = ‖<i>u</i>‖² + 2 <i>u</i> · <i>v</i> + ‖<i>v</i>‖² ;</li>
<li>‖<i>u</i> − <i>v</i>‖² = ‖<i>u</i>‖² − 2 <i>u</i> · <i>v</i> + ‖<i>v</i>‖².</li></ul>
<p>D'où une formule avec les seules normes : <i>u</i> · <i>v</i> = ½(‖<i>u</i> + <i>v</i>‖² − ‖<i>u</i>‖² − ‖<i>v</i>‖²).</p>
<p><b>En base orthonormée</b> (<i>i</i>, <i>j</i>), avec <i>u</i>(<i>x</i> ; <i>y</i>) et <i>v</i>(<i>x</i>′ ; <i>y</i>′) : <b><i>u</i> · <i>v</i> = <i>xx</i>′ + <i>yy</i>′</b>, ‖<i>u</i>‖ = √(<i>x</i>² + <i>y</i>²), et les coordonnées sont des produits scalaires : <i>x</i> = <i>u</i> · <i>i</i>, <i>y</i> = <i>u</i> · <i>j</i>.</p>
<div class="ex"><i>u</i>(1 ; 2), <i>v</i>(3 ; 1) : <i>u</i> · <i>v</i> = 3 + 2 = 5 ; ‖<i>u</i>‖ = √5, ‖<i>v</i>‖ = √10 ; cos θ = 5/√50 = 1/√2 = √2/2, donc θ = π/4.</div>
<p><b>Formule d'Al-Kashi</b> : dans un triangle ABC, <b>BC² = AB² + AC² − 2 AB × AC × cos Â</b>. Démonstration : BC = AC − AB (vecteurs), donc BC² = ‖AC − AB‖² = AC² − 2 AB · AC + AB², et AB · AC = AB × AC × cos Â. Si Â est droit, on retrouve Pythagore.</p>
<p>Al-Kashi, savant de Samarcande au XV<sup>e</sup> siècle, a donné son nom à cette formule en France. Le produit scalaire moderne s'est construit au XIX<sup>e</sup> siècle, en même temps que la notion de travail d'une force en physique.</p>`},
  {t:"Niveau bac",c:"Méthodes",h:`<p><b>Choisir la méthode</b> :</p>
<ul><li>des coordonnées → <i>xx</i>′ + <i>yy</i>′ ;</li>
<li>des longueurs et un angle → ‖<i>u</i>‖‖<i>v</i>‖cos θ ;</li>
<li>un angle droit visible → projection ;</li>
<li>seulement des longueurs → formule des normes ou Al-Kashi.</li></ul>
<div class="ex">AB = 3, AC = 5, Â = π/3 : BC² = 9 + 25 − 2 × 3 × 5 × 1/2 = 19, donc BC = √19.</div>
<p><b>Transformer MA · MB</b>. Soit I le milieu de [AB]. MA = MI + IA et MB = MI + IB = MI − IA (vecteurs). Donc <b>MA · MB = MI² − IA² = MI² − AB²/4</b>.</p>
<p><b>Conséquence (à savoir démontrer)</b> : MA · MB = 0 ⇔ MI = AB/2. L'ensemble des points M tels que MA · MB = 0 est le <b>cercle de diamètre [AB]</b>. On retrouve le résultat attribué à Thalès : AMB est rectangle en M exactement quand M est sur ce cercle (M distinct de A et B).</p>
<p><b>Démontrer une orthogonalité</b> : calculer le produit scalaire et trouver 0. Avec les longueurs 3, 4, 5 : 5² = 3² + 4² − 2 × 3 × 4 × cos Â donne cos Â = 0, angle droit.</p>
<p><b>Pièges</b> : un produit scalaire est un <b>nombre</b> ; ‖<i>u</i> + <i>v</i>‖² ≠ ‖<i>u</i>‖² + ‖<i>v</i>‖² (sauf vecteurs orthogonaux) ; signe négatif si le projeté est du côté opposé ; prendre sin au lieu de cos.</p>
<p><b>À quoi ça sert ?</b> Travail d'une force en physique, calculs d'angles et de distances en navigation, éclairage en infographie (l'intensité dépend du cosinus de l'angle avec la lumière).</p>
<p>À très bientôt pour la lettre suivante.</p>`}],
 retiens:"u · v = ‖u‖‖v‖cos θ = xx′ + yy′ en base orthonormée ; u · v = 0 ⇔ u ⊥ v. ‖u + v‖² = ‖u‖² + 2u · v + ‖v‖². Al-Kashi : BC² = AB² + AC² − 2AB × AC × cos Â. MA · MB = 0 ⇔ M sur le cercle de diamètre [AB].",
 ex:[
  [1,"‖u‖ = 3, ‖v‖ = 4, angle π/3. u · v =","6",["12","6√3","7"],"3 × 4 × cos(π/3) = 12 × 1/2.",{pieges:{"6√3":"On a utilisé sin(π/3) : la formule utilise le cosinus.","12":"Oubli du cosinus de l'angle."}}],
  [1,"Pour u et v non nuls, u · v = 0 signifie :","u et v sont orthogonaux",["u et v sont colinéaires","u = v","‖u‖ = ‖v‖"],"cos θ = 0 : angle droit."],
  [1,"u · u =","‖u‖²",["0","2‖u‖","‖u‖"],"cos 0 = 1."],
  [1,"H projeté orthogonal de C sur (AB), du côté de B. AB · AC =","AB × AH",["AB × AC","AH × HC","AC × CH"],"Définition par projection.",{pieges:{"AB × AC":"Il manque le cosinus : on projette d'abord C sur (AB)."}}],
  [1,"Si l'angle entre u et v est obtus, u · v est :","négatif",["positif","nul","supérieur à ‖u‖‖v‖"],"cos θ < 0."],
  [1,"AB = 4 ; H, projeté de C sur (AB), est du côté de B avec AH = 3. AB · AC =","12",["−12","7","16"],"4 × 3."],
  [2,"u(2 ; −1), v(3 ; 4). u · v =","2",["10","−2","5"],"2 × 3 + (−1) × 4 = 6 − 4.",{pieges:{"10":"Attention au signe : (−1) × 4 = −4."}}],
  [2,"Norme de u(3 ; −4) :","5",["7","−1","25"],"√(9 + 16).",{pieges:{"25":"25 est ‖u‖² : il faut prendre la racine carrée."}}],
  [2,"u(1 ; 2) et v(4 ; k) orthogonaux pour k =","−2",["2","−8","8"],"4 + 2k = 0."],
  [2,"‖u + v‖² =","‖u‖² + 2 u · v + ‖v‖²",["‖u‖² + ‖v‖²","‖u‖² + u · v + ‖v‖²","(‖u‖ + ‖v‖)²"],"On développe par bilinéarité.",{pieges:{"‖u‖² + ‖v‖²":"Vrai seulement si u et v sont orthogonaux : il manque le double produit."}}],
  [2,"(2u) · v =","2(u · v)",["4(u · v)","u · v","2u + v"],"Bilinéarité."],
  [2,"En base orthonormée (i, j), l'abscisse de u est :","u · i",["‖u‖","u · j","i · j"],"La projection sur i donne l'abscisse."],
  [2,"‖u‖ = 2, ‖v‖ = 3, ‖u + v‖ = 4. u · v =","1,5",["3","−1,5","1"],"(16 − 4 − 9)/2."],
  [3,"AB = 3, AC = 5, Â = π/3. BC =","√19",["√34","7","√24"],"9 + 25 − 15 = 19.",{pieges:{"7":"Le terme 2AB × AC × cos Â se soustrait : 34 − 15, pas 34 + 15.","√34":"Pythagore ne vaut que si l'angle est droit : il faut le terme en cos Â."}}],
  [3,"Angle entre u(1 ; 2) et v(3 ; 1) :","π/4",["π/3","π/6","π/2"],"cos θ = 5/(√5 × √10) = √2/2."],
  [3,"Ensemble des points M tels que MA · MB = 0 :","le cercle de diamètre [AB]",["la médiatrice de [AB]","la droite (AB)","le cercle de centre A de rayon AB"],"MI² = AB²/4.",{pieges:{"la médiatrice de [AB]":"La médiatrice est l'ensemble des points tels que MA = MB, ce qui est une autre condition."}}],
  [3,"I milieu de [AB], AB = 6. MA · MB =","MI² − 9",["MI² − 36","MI² + 9","MI² − 3"],"MI² − (AB/2)² = MI² − 9.",{pieges:{"MI² − 36":"On soustrait IA² = (AB/2)² = 9, pas AB²."}}],
  [3,"Triangle de côtés 3, 4, 5. On note θ l'angle opposé au côté de longueur 5. cos θ =","0",["1/2","3/5","4/5"],"Al-Kashi : 25 = 9 + 16 − 2 × 3 × 4 × cos θ = 25 − 24 cos θ, donc cos θ = 0 : θ est droit."]],
 idees:[["Le produit scalaire mesure combien un vecteur va dans la direction de l'autre","direction|projection"],["Il vaut le produit des normes par le cosinus de l'angle","norme+cosinus"],["Il est nul exactement quand les vecteurs sont orthogonaux","nul+orthogon"],["Al-Kashi généralise Pythagore","kashi+pythagore"]]
},
{id:"ma-geometrie-reperee", dom:"Géométrie", icone:"🗺️", titre:"Géométrie repérée : normales et cercles",
 cles:["géométrie repérée","repère orthonormé","vecteur normal","équation cartésienne","ax+by+c=0","vecteur directeur","droites perpendiculaires","projeté orthogonal","distance d'un point à une droite","équation de cercle","centre","rayon","(x-a)²+(y-b)²=r²","descartes","intersection cercle droite"],
 accroche:"Sur une carte, un phare se trouve à 5 km de ton bateau. Tous les points à 5 km du phare forment un cercle, et ce cercle a une équation. Décrire une figure par une équation, c'est l'idée de Descartes.",
 etages:[
  {t:"L'essentiel",c:"Cours",h:`<p>Chère lectrice, pourquoi une droite aurait-elle besoin d'un vecteur « normal » ? Parce qu'il est souvent plus simple de dire à quoi une droite est <b>perpendiculaire</b> que dans quelle direction elle va. Dans toute cette lettre, le repère est orthonormé.</p>
<p>Un <b>vecteur normal</b> à une droite d est un vecteur non nul orthogonal à tout vecteur directeur de d.</p>
<ul><li>La droite d'équation <i>ax</i> + <i>by</i> + <i>c</i> = 0 admet <b><i>n</i>(<i>a</i> ; <i>b</i>)</b> comme vecteur normal et (−<i>b</i> ; <i>a</i>) comme vecteur directeur.</li>
<li>Droite passant par A et de vecteur normal <i>n</i> : M(<i>x</i> ; <i>y</i>) est sur la droite si et seulement si AM · <i>n</i> = 0 (vecteurs), soit <i>a</i>(<i>x</i> − <i>x</i><sub>A</sub>) + <i>b</i>(<i>y</i> − <i>y</i><sub>A</sub>) = 0.</li></ul>
<div class="ex">A(1 ; 2), <i>n</i>(3 ; 1) : 3(<i>x</i> − 1) + 1(<i>y</i> − 2) = 0, soit 3<i>x</i> + <i>y</i> − 5 = 0. Vérification : 3 + 2 − 5 = 0.</div>
<p>Deux droites sont <b>perpendiculaires</b> si et seulement si leurs vecteurs normaux sont orthogonaux (produit scalaire nul, voir la lettre sur le produit scalaire). Exemple : <i>x</i> + 2<i>y</i> = 0 et 2<i>x</i> − <i>y</i> + 3 = 0, car 1 × 2 + 2 × (−1) = 0.</p>`},
  {t:"Approfondir",c:"Cours",h:`<p><b>Équation de cercle</b>. Le cercle de centre Ω(<i>a</i> ; <i>b</i>) et de rayon <i>r</i> est l'ensemble des points M tels que ΩM = <i>r</i>, c'est-à-dire ΩM² = <i>r</i>² :</p>
<p style="text-align:center"><b>(<i>x</i> − <i>a</i>)² + (<i>y</i> − <i>b</i>)² = <i>r</i>²</b></p>
<div class="ex">Centre (2 ; −1), rayon 3 : (<i>x</i> − 2)² + (<i>y</i> + 1)² = 9.</div>
<p><b>Reconnaître un cercle</b> : on complète les carrés (voir la lettre sur le discriminant et la forme canonique).</p>
<div class="ex"><i>x</i>² + <i>y</i>² − 4<i>x</i> + 6<i>y</i> − 3 = 0. <i>x</i>² − 4<i>x</i> = (<i>x</i> − 2)² − 4 et <i>y</i>² + 6<i>y</i> = (<i>y</i> + 3)² − 9, d'où (<i>x</i> − 2)² + (<i>y</i> + 3)² = 16 : cercle de centre (2 ; −3) et de rayon 4.</div>
<div class="ex"><i>x</i>² + <i>y</i>² + 2<i>x</i> + 5 = 0 donne (<i>x</i> + 1)² + <i>y</i>² = −4 : une somme de carrés ne peut être négative, <b>aucun point</b>.</div>
<p><b>Cercle de diamètre [AB]</b> : son centre est le milieu de [AB] et son rayon AB/2. On peut aussi écrire MA · MB = 0.</p>
<p><b>Intersection avec une droite parallèle à un axe</b> : on remplace. Cercle <i>x</i>² + <i>y</i>² = 25 et droite <i>y</i> = 3 : <i>x</i>² = 16, deux points (−4 ; 3) et (4 ; 3). De même, la parabole <i>y</i> = <i>x</i>² − 1 coupe la droite <i>y</i> = 3 en (−2 ; 3) et (2 ; 3).</p>
<p>Le cercle est l'un des plus vieux objets mathématiques, mais c'est au XVII<sup>e</sup> siècle que Descartes, dans sa <i>Géométrie</i> (1637), lance la méthode des coordonnées qui permet d'en écrire l'équation.</p>`},
  {t:"Niveau bac",c:"Méthodes",h:`<p><b>Projeté orthogonal</b> H d'un point A sur une droite d : H est sur d, et AH est colinéaire à un vecteur normal <i>n</i> de d.</p>
<svg viewBox="0 0 260 270" width="100%" style="max-height:240px" role="img"><title>Droite d d'équation x + y − 2 = 0, point A(3 ; 3), son projeté orthogonal H(1 ; 1) et le vecteur normal n(1 ; 1)</title><g stroke="currentColor" fill="none"><line x1="10" y1="130" x2="130" y2="250" stroke-width="2"/><line x1="70" y1="190" x2="130" y2="130" stroke-dasharray="5 4"/><path d="M77 197 L84 190 L77 183"/></g><g stroke="currentColor" stroke-width="2.5"><line x1="70" y1="190" x2="100" y2="160"/></g><g fill="currentColor" font-size="13"><circle cx="130" cy="130" r="4"/><circle cx="70" cy="190" r="4"/><text x="136" y="126">A(3 ; 3)</text><text x="30" y="200">H(1 ; 1)</text><text x="104" y="174">n</text><text x="20" y="124">d : x + y − 2 = 0</text></g></svg>
<div class="ex">d : <i>x</i> + <i>y</i> − 2 = 0, A(3 ; 3), <i>n</i>(1 ; 1). H = (3 + <i>t</i> ; 3 + <i>t</i>) pour un réel <i>t</i>. H ∈ d : 6 + 2<i>t</i> − 2 = 0, <i>t</i> = −2, donc H(1 ; 1). La distance de A à d est AH = √(2² + 2²) = 2√2.</div>
<p><b>Droite passant par A et perpendiculaire à (BC)</b> : BC est alors un vecteur normal. A(1 ; 2), B(0 ; 0), C(2 ; 1) : BC(2 ; 1), d'où 2(<i>x</i> − 1) + (<i>y</i> − 2) = 0, soit 2<i>x</i> + <i>y</i> − 4 = 0. C'est une hauteur du triangle.</p>
<p><b>Pièges</b> :</p>
<ul><li>Confondre vecteur normal (<i>a</i> ; <i>b</i>) et vecteur directeur (−<i>b</i> ; <i>a</i>).</li>
<li>Signes du centre : (<i>x</i> + 1)² correspond à <i>a</i> = −1.</li>
<li><i>r</i>² et <i>r</i> : si le second membre vaut 16, le rayon est 4 ; pour un diamètre AB, le second membre est (AB/2)², pas AB².</li>
<li>Une équation de la forme <i>x</i>² + <i>y</i>² + … = 0 n'est pas toujours un cercle.</li></ul>
<p><b>À quoi ça sert ?</b> Le GPS repère ta position par des distances à des satellites (des sphères, version 3D des cercles) ; les logiciels de dessin et les jeux vidéo calculent sans cesse projections et distances.</p>
<p>À très bientôt pour la lettre suivante.</p>`}],
 retiens:"La droite ax + by + c = 0 a pour vecteur normal (a ; b) et pour vecteur directeur (−b ; a). Cercle de centre (a ; b) et de rayon r : (x − a)² + (y − b)² = r². Le projeté H de A sur d est sur d avec AH colinéaire au vecteur normal.",
 ex:[
  [1,"Un vecteur normal à la droite 2x − 3y + 5 = 0 :","(2 ; −3)",["(3 ; 2)","(2 ; 3)","(5 ; 2)"],"Les coefficients de x et y.",{pieges:{"(3 ; 2)":"(3 ; 2) = (−b ; a) est un vecteur directeur, pas normal."}}],
  [1,"Droite passant par A(1 ; 2), de vecteur normal (3 ; 1) :","3x + y − 5 = 0",["3x + y + 5 = 0","x − 3y + 5 = 0","3x + y − 1 = 0"],"3(x − 1) + (y − 2) = 0."],
  [1,"Un vecteur directeur de la droite ax + by + c = 0 :","(−b ; a)",["(a ; b)","(c ; a)","(b ; a)"],"Il est orthogonal à (a ; b)."],
  [1,"Un vecteur normal à d est :","orthogonal à tout vecteur directeur de d",["colinéaire à un vecteur directeur de d","toujours de norme 1","parallèle à d"],"Définition."],
  [1,"Quel point est sur la droite 2x − y + 1 = 0 ?","(1 ; 3)",["(1 ; 1)","(0 ; −1)","(3 ; 1)"],"2 − 3 + 1 = 0."],
  [1,"Les droites x + 2y = 0 et 2x − y + 3 = 0 sont :","perpendiculaires",["parallèles","confondues","sécantes non perpendiculaires"],"(1 ; 2) · (2 ; −1) = 0."],
  [2,"Cercle de centre (2 ; −1) et de rayon 3 :","(x − 2)² + (y + 1)² = 9",["(x + 2)² + (y − 1)² = 9","(x − 2)² + (y + 1)² = 3","(x − 2)² + (y − 1)² = 9"],"(x − a)² + (y − b)² = r².",{pieges:{"(x − 2)² + (y + 1)² = 3":"Le second membre est r², ici 9."}}],
  [2,"Centre et rayon du cercle (x + 1)² + (y − 4)² = 25 :","centre (−1 ; 4), rayon 5",["centre (1 ; −4), rayon 5","centre (−1 ; 4), rayon 25","centre (1 ; 4), rayon 5"],"x + 1 = x − (−1).",{pieges:{"centre (1 ; −4), rayon 5":"(x − a)² : avec x + 1, a = −1 ; avec y − 4, b = 4."}}],
  [2,"x² + y² − 4x + 6y − 3 = 0 est le cercle de :","centre (2 ; −3), rayon 4",["centre (−2 ; 3), rayon 4","centre (2 ; −3), rayon √3","centre (2 ; −3), rayon 16"],"(x − 2)² + (y + 3)² = 16.",{pieges:{"centre (2 ; −3), rayon √3":"Il faut compléter les carrés : 3 + 4 + 9 = 16 au second membre."}}],
  [2,"L'ensemble des points vérifiant x² + y² + 2x + 5 = 0 est :","vide",["un cercle de rayon 2","le cercle de centre (−1 ; 0) et de rayon √5","un seul point"],"(x + 1)² + y² = −4 est impossible."],
  [2,"Le point (3 ; 4) est sur le cercle de centre O et de rayon :","5",["7","25","1"],"√(9 + 16) = 5."],
  [2,"L'équation d'un cercle traduit :","ΩM² = r²",["ΩM = r²","x + y = r","ΩM × r = 0"],"Distance au centre égale au rayon, au carré."],
  [3,"Projeté orthogonal de A(3 ; 3) sur la droite x + y − 2 = 0 :","(1 ; 1)",["(2 ; 0)","(0 ; 2)","(3 ; −1)"],"H = (3 + t ; 3 + t), t = −2."],
  [3,"Distance de A(3 ; 3) à la droite x + y − 2 = 0 :","2√2",["4","√2","8"],"AH avec H(1 ; 1).",{pieges:{"8":"8 est AH² ; la distance est √8 = 2√2."}}],
  [3,"A(1 ; 2), B(0 ; 0), C(2 ; 1). Droite passant par A perpendiculaire à (BC) :","2x + y − 4 = 0",["x − 2y + 3 = 0","2x + y = 0","x + 2y − 5 = 0"],"BC(2 ; 1) est normal.",{pieges:{"x − 2y + 3 = 0":"Cette droite a BC comme vecteur directeur : elle est parallèle à (BC), pas perpendiculaire."}}],
  [3,"Cercle de diamètre [AB] avec A(0 ; 0) et B(4 ; 2) :","(x − 2)² + (y − 1)² = 5",["(x − 2)² + (y − 1)² = 20","(x − 4)² + (y − 2)² = 20","(x + 2)² + (y + 1)² = 5"],"Centre (2 ; 1), rayon √20/2 = √5.",{pieges:{"(x − 2)² + (y − 1)² = 20":"20 = AB² ; le rayon est AB/2, donc r² = 20/4 = 5."}}],
  [3,"Intersection du cercle x² + y² = 25 et de la droite y = 3 :","(−4 ; 3) et (4 ; 3)",["(4 ; 3) seulement","(3 ; 4) et (3 ; −4)","aucun point"],"x² = 16."],
  [3,"Intersection de la parabole y = x² − 1 et de la droite y = 3 :","(−2 ; 3) et (2 ; 3)",["(2 ; 3) seulement","(3 ; 8)","aucun point"],"x² = 4."]],
 idees:[["Le vecteur de coordonnées a, b est normal à la droite ax plus by plus c égale 0","normal+a"],["Un point M est sur la droite si AM scalaire n vaut 0","scalaire|orthogon"],["Le cercle de centre a b et de rayon r a pour équation x moins a au carré plus y moins b au carré égale r carré","cercle+rayon|carre"],["On complète les carrés pour reconnaître un cercle","complet+carre"]]
},
/* ───────────── PROBABILITÉS ET STATISTIQUES ───────────── */
{id:"ma-probas", dom:"Probabilités et statistiques", icone:"🎲", titre:"Probabilités conditionnelles et indépendance",
 cles:["probabilité conditionnelle","sachant","P_A(B)","PA(B)","P(A∩B)","intersection","arbre pondéré","tableau croisé","effectifs","formule des probabilités totales","partition","système complet","indépendance","indépendants","épreuves indépendantes","bernoulli","répétition","succès","échec","au moins un","pascal","fermat"],
 accroche:"Un test de dépistage positif signifie-t-il qu'on est malade ? Pas forcément. Toute la question est de savoir « sachant quoi » on calcule une probabilité.",
 etages:[
  {t:"L'essentiel",c:"Cours",h:`<p>Chère lectrice, pourquoi une même probabilité change-t-elle selon ce qu'on sait déjà ? Parce que l'information réduit l'univers. La <b>probabilité de B sachant A</b> (avec P(A) ≠ 0) est</p>
<p style="text-align:center"><b>P<sub>A</sub>(B) = P(A ∩ B) / P(A)</b>.</p>
<p>On se place à l'intérieur de A et on regarde la part de B.</p>
<div class="ex">Dans un lycée, 200 élèves : 120 écoutent de la musique en streaming (M), dont 30 font du sport en club (S) ; parmi les 80 autres, 40 font du sport. Au total 70 font du sport.<br>• P(M ∩ S) = 30/200 = 0,15 (M <b>et</b> S, parmi tous) ;<br>• P<sub>M</sub>(S) = 30/120 = 0,25 (parmi les M) ;<br>• P<sub>S</sub>(M) = 30/70 = 3/7 (parmi les S).</div>
<p>Trois nombres différents à ne jamais confondre : P(A ∩ B), P<sub>A</sub>(B) et P<sub>B</sub>(A). Avec un tableau croisé, le dénominateur indique la ligne ou la colonne dans laquelle on se place.</p>
<p>On en déduit la formule du produit : <b>P(A ∩ B) = P(A) × P<sub>A</sub>(B)</b>.</p>`},
  {t:"Approfondir",c:"Cours",h:`<p><b>Arbre pondéré</b>. Sur les branches du premier niveau, P(A) et P(Ā) ; sur celles du second, des probabilités conditionnelles. Règles : depuis un nœud, la somme des branches vaut 1 ; la probabilité d'un chemin est le <b>produit</b> des probabilités rencontrées.</p>
<svg viewBox="0 0 300 220" width="100%" style="max-height:230px" role="img"><title>Arbre pondéré : P(A) = 0,4, P sachant A de B = 0,7, P sachant non A de B = 0,2</title><g stroke="currentColor" fill="none"><line x1="20" y1="110" x2="110" y2="50"/><line x1="20" y1="110" x2="110" y2="170"/><line x1="125" y1="50" x2="215" y2="20"/><line x1="125" y1="50" x2="215" y2="80"/><line x1="125" y1="170" x2="215" y2="140"/><line x1="125" y1="170" x2="215" y2="200"/></g><g fill="currentColor" font-size="13"><text x="112" y="55">A</text><text x="112" y="175">Ā</text><text x="220" y="24">B</text><text x="220" y="84">B̄</text><text x="220" y="144">B</text><text x="220" y="204">B̄</text><text x="45" y="70">0,4</text><text x="45" y="160">0,6</text><text x="160" y="26">0,7</text><text x="160" y="80">0,3</text><text x="160" y="146">0,2</text><text x="160" y="200">0,8</text><text x="240" y="24">0,28</text><text x="240" y="144">0,12</text></g></svg>
<p><b>Formule des probabilités totales</b>. Si A<sub>1</sub>, …, A<sub><i>n</i></sub> forment une partition de l'univers (incompatibles deux à deux, de réunion l'univers), alors P(B) = P(A<sub>1</sub> ∩ B) + … + P(A<sub><i>n</i></sub> ∩ B). Sur l'arbre : P(B) = 0,4 × 0,7 + 0,6 × 0,2 = 0,28 + 0,12 = 0,4.</p>
<p><b>Indépendance</b>. A et B (avec P(B) ≠ 0) sont indépendants si P<sub>B</sub>(A) = P(A) : savoir que B est réalisé ne change rien pour A. C'est équivalent à <b>P(A ∩ B) = P(A) × P(B)</b>. Si A et B sont indépendants, Ā et B le sont aussi.</p>
<div class="ex">P(A) = 0,4, P(B) = 0,5, P(A ∩ B) = 0,2 = 0,4 × 0,5 : indépendants.</div>
<p>Attention : <b>indépendants</b> n'est pas <b>incompatibles</b>. Incompatibles veut dire P(A ∩ B) = 0 : si l'un arrive, l'autre est impossible, ce qui est le contraire de « ne rien changer ».</p>
<p><b>Épreuves indépendantes</b> : pour deux lancers de pièce, chaque issue du couple a pour probabilité le produit : P(pile, pile) = 1/2 × 1/2 = 1/4. On peut les représenter par un arbre ou un tableau.</p>`},
  {t:"Niveau bac",c:"Méthodes",h:`<p><b>Méthode type</b> : 1) nommer les événements ; 2) traduire chaque pourcentage de l'énoncé (« parmi les… » signale une probabilité conditionnelle) ; 3) arbre ; 4) probabilités totales ; 5) éventuellement « retourner » le conditionnement.</p>
<div class="ex">2 % d'une population est malade (M). Le test est positif (T) chez 95 % des malades et chez 10 % des non-malades. P(T) = 0,02 × 0,95 + 0,98 × 0,10 = 0,019 + 0,098 = 0,117. P<sub>T</sub>(M) = 0,019/0,117 = 19/117, environ 0,16 : un test positif ne signifie malade qu'environ une fois sur six, car les non-malades sont bien plus nombreux.</div>
<p><b>Répétition d'épreuves de Bernoulli</b> (<i>n</i> ≤ 4), indépendantes et identiques, de succès de probabilité <i>p</i> : on trace l'arbre et on compte les chemins.</p>
<ul><li>Exactement 2 piles en 3 lancers : 3 chemins de probabilité (1/2)³, total 3/8.</li>
<li>« Au moins un » : passer par le contraire. Avec <i>p</i> = 0,2 et 3 épreuves : 1 − 0,8³ = 1 − 0,512 = 0,488.</li></ul>
<p><b>Pièges</b> : additionner des probabilités conditionnelles de branches différentes ; confondre P<sub>M</sub>(T) et P<sub>T</sub>(M) ; confondre indépendants et incompatibles ; écrire 3 × 0,2 pour « au moins un succès ».</p>
<p><b>Histoire</b> : en 1654, Pascal et Fermat échangent des lettres sur le « problème des partis » : comment partager équitablement les mises d'un jeu interrompu avant la fin ? Ce dialogue est souvent considéré comme l'acte de naissance du calcul des probabilités.</p>
<p><b>À quoi ça sert ?</b> Dépistage médical, filtres anti-spam, fiabilité des machines, assurances, justice (ne pas confondre la probabilité d'un indice sachant l'innocence avec celle de l'innocence sachant l'indice).</p>
<p>À très bientôt pour la lettre suivante.</p>`}],
 retiens:"P_A(B) = P(A ∩ B)/P(A), donc P(A ∩ B) = P(A) × P_A(B). Sur un arbre : branches d'un nœud de somme 1, chemin = produit, P(B) = somme des chemins menant à B. A et B indépendants ⇔ P(A ∩ B) = P(A)P(B).",
 ex:[
  [1,"P(A) = 0,5 et P(A ∩ B) = 0,2. P<sub>A</sub>(B) =","0,4",["0,1","0,7","0,25"],"0,2/0,5.",{pieges:{"0,1":"On divise P(A ∩ B) par P(A), on ne multiplie pas."}}],
  [1,"Sur 200 élèves, 30 sont à la fois M et S. P(M ∩ S) =","0,15",["0,25","30","0,3"],"30/200.",{pieges:{"30":"Une probabilité est comprise entre 0 et 1 : on divise l'effectif par 200."}}],
  [1,"120 élèves sont M, dont 30 sont S. P<sub>M</sub>(S) =","0,25",["0,15","0,6","0,3"],"30/120 : on se place parmi les M.",{pieges:{"0,15":"0,15 = 30/200 est P(M ∩ S) ; « sachant M » impose de diviser par 120."}}],
  [1,"P<sub>A</sub>(B) se lit :","probabilité de B sachant A",["probabilité de A sachant B","probabilité de A et B","probabilité de A ou B"],"A est l'information connue."],
  [1,"70 élèves sont S, dont 30 sont M. P<sub>S</sub>(M) =","3/7",["1/4","3/20","7/3"],"30/70."],
  [1,"Sur un arbre, la somme des probabilités des branches issues d'un même nœud vaut :","1",["0","la probabilité du nœud","100"],"Elles se partagent toutes les possibilités."],
  [2,"P(A) = 0,4 et P<sub>A</sub>(B) = 0,7. P(A ∩ B) =","0,28",["1,1","0,7","0,3"],"0,4 × 0,7."],
  [2,"P(A) = 0,4, P<sub>A</sub>(B) = 0,7, P<sub>Ā</sub>(B) = 0,2. P(B) =","0,4",["0,9","0,12","0,28"],"0,28 + 0,6 × 0,2 = 0,4.",{pieges:{"0,9":"On additionne les probabilités des chemins (produits), pas les probabilités conditionnelles."}}],
  [2,"A et B indépendants, P(A) = 0,3, P(B) = 0,5. P(A ∩ B) =","0,15",["0,8","0,2","0,35"],"0,3 × 0,5."],
  [2,"A et B (P(B) ≠ 0) sont indépendants si :","P<sub>B</sub>(A) = P(A)",["P(A ∩ B) = 0","P<sub>B</sub>(A) = P<sub>A</sub>(B)","P(A) = P(B)"],"Savoir B ne change rien pour A.",{pieges:{"P(A ∩ B) = 0":"Ceci définit des événements incompatibles, pas indépendants."}}],
  [2,"P(A) = 0,4, P(B) = 0,5, P(A ∩ B) = 0,2. A et B sont :","indépendants",["incompatibles","dépendants","impossibles à comparer"],"0,4 × 0,5 = 0,2."],
  [2,"Deux lancers indépendants d'une pièce équilibrée. P(deux piles) =","1/4",["1/2","1/3","2/3"],"1/2 × 1/2."],
  [2,"Partition A<sub>1</sub>, A<sub>2</sub>, A<sub>3</sub> de probabilités 0,5 ; 0,3 ; 0,2 et P<sub>A<sub>i</sub></sub>(B) = 0,1 ; 0,2 ; 0,5. P(B) =","0,21",["0,8","0,16","0,33"],"0,05 + 0,06 + 0,10."],
  [3,"2 % de malades ; test positif chez 95 % des malades et 10 % des non-malades. P(T) =","0,117",["1,05","0,019","0,098"],"0,019 + 0,098."],
  [3,"Avec les mêmes données, P<sub>T</sub>(M) =","19/117",["0,95","0,019","0,02"],"P(M ∩ T)/P(T) = 0,019/0,117.",{pieges:{"0,95":"0,95 est P<sub>M</sub>(T) ; on demande P<sub>T</sub>(M), le conditionnement est inversé."}}],
  [3,"3 épreuves indépendantes, succès de probabilité 0,2. P(au moins un succès) =","0,488",["0,6","0,512","0,008"],"1 − 0,8³.",{pieges:{"0,6":"On n'additionne pas 3 × 0,2 : on passe par le contraire « aucun succès ».","0,512":"0,512 est la probabilité de n'avoir aucun succès ; il faut 1 − 0,512."}}],
  [3,"3 lancers d'une pièce équilibrée. P(exactement 2 piles) =","3/8",["1/8","2/3","1/2"],"3 chemins de probabilité 1/8.",{pieges:{"1/8":"Il y a 3 chemins avec exactement deux piles (PPF, PFP, FPP)."}}],
  [3,"4 épreuves de Bernoulli, p = 1/2. P(4 succès) =","1/16",["1/8","1/4","2"],"(1/2)⁴."],
  [3,"En 1654, Pascal et Fermat correspondent sur :","le partage des mises d'un jeu interrompu",["le calcul de π","l'invention du dé","les intérêts composés"],"Le problème des partis."]],
 idees:[["La probabilité de B sachant A est P de A inter B divisé par P de A","sachant+divis"],["Sur un arbre on multiplie le long d'un chemin et on additionne les chemins","multipli+chemin"],["Formule des probabilités totales","totales"],["Indépendants veut dire que P de A inter B égale P de A fois P de B, ce n'est pas incompatible","independ+produit|fois"]]
},
{id:"ma-va", dom:"Probabilités et statistiques", icone:"🎰", titre:"Variables aléatoires",
 cles:["variable aléatoire","loi de probabilité","X=a","P(X=a)","P(X≤a)","espérance","E(X)","variance","V(X)","écart type","σ","linéarité de l'espérance","E(aX+b)","König-Huygens","E(X²)","jeu équitable","gain","mise","simulation","échantillon","moyenne d'un échantillon","python","random","randint"],
 accroche:"À la fête foraine, on te propose de lancer un dé : 10 € si tu fais 6, mais tu perds 2 € sinon. Faut-il jouer ? La réponse tient en un nombre : l'espérance.",
 etages:[
  {t:"L'essentiel",c:"Cours",h:`<p>Chère lectrice, comment mettre un nombre sur le hasard ? On associe à chaque issue d'une expérience un nombre réel : un gain, un score, un temps. Cette association est une <b>variable aléatoire</b> X : formellement, une fonction définie sur l'univers, à valeurs réelles.</p>
<p>Notations : {X = <i>a</i>} est l'événement « X prend la valeur <i>a</i> », {X ≤ <i>a</i>} « X prend une valeur au plus égale à <i>a</i> ». On écrit P(X = <i>a</i>), P(X ≤ <i>a</i>).</p>
<p>La <b>loi</b> de X est le tableau des valeurs <i>x<sub>i</sub></i> et des probabilités <i>p<sub>i</sub></i> = P(X = <i>x<sub>i</sub></i>) ; la somme des <i>p<sub>i</sub></i> vaut 1.</p>
<div class="ex">Dé équilibré : on gagne 5 € avec un 6, 1 € avec un 4 ou un 5, et on perd 2 € sinon. X prend les valeurs 5, 1 et −2 avec les probabilités 1/6, 2/6 = 1/3 et 3/6 = 1/2.</div>
<p>L'<b>espérance</b> est la moyenne des valeurs pondérée par leurs probabilités : <b>E(X) = <i>x</i><sub>1</sub><i>p</i><sub>1</sub> + … + <i>x<sub>n</sub>p<sub>n</sub></i></b>. Ici E(X) = 5/6 + 2/6 − 6/6 = 1/6 ≈ 0,17 € : sur un grand nombre de parties, on gagne en moyenne environ 17 centimes par partie.</p>
<svg viewBox="0 0 300 160" width="100%" style="max-height:190px" role="img"><title>Diagramme de la loi de X : valeur −2 avec probabilité 1/2, valeur 1 avec probabilité 1/3, valeur 5 avec probabilité 1/6</title><g stroke="currentColor"><line x1="20" y1="130" x2="290" y2="130"/></g><g fill="currentColor" opacity="0.55"><rect x="40" y="40" width="40" height="90"/><rect x="130" y="70" width="40" height="60"/><rect x="230" y="100" width="40" height="30"/></g><g fill="currentColor" font-size="13" text-anchor="middle"><text x="60" y="34">1/2</text><text x="150" y="64">1/3</text><text x="250" y="94">1/6</text><text x="60" y="148">−2</text><text x="150" y="148">1</text><text x="250" y="148">5</text></g></svg>`},
  {t:"Approfondir",c:"Cours",h:`<p>L'espérance dit où se trouve le « centre » ; il faut aussi savoir si les valeurs sont serrées ou dispersées.</p>
<ul><li><b>Variance</b> : V(X) = <i>p</i><sub>1</sub>(<i>x</i><sub>1</sub> − E(X))² + … + <i>p<sub>n</sub></i>(<i>x<sub>n</sub></i> − E(X))², moyenne des carrés des écarts à l'espérance.</li>
<li><b>Écart type</b> : σ(X) = √V(X), dans la même unité que X.</li>
<li><b>Formule de König-Huygens</b> : <b>V(X) = E(X²) − (E(X))²</b>, souvent plus rapide.</li>
<li><b>Linéarité de l'espérance</b> : E(<i>a</i>X + <i>b</i>) = <i>a</i>E(X) + <i>b</i> ; plus généralement E(X + Y) = E(X) + E(Y).</li></ul>
<div class="ex">X prend 0, 1, 2 avec les probabilités 0,25 ; 0,5 ; 0,25. E(X) = 0,5 + 0,5 = 1. E(X²) = 0,5 × 1 + 0,25 × 4 = 1,5. V(X) = 1,5 − 1² = 0,5 et σ = √0,5 ≈ 0,71.</div>
<div class="ex">Si E(X) = 3, alors E(2X + 5) = 2 × 3 + 5 = 11 : doubler les gains et ajouter un bonus de 5 € fait de même avec la moyenne.</div>
<p>Lien avec les statistiques : si l'on tire au hasard une personne dans une population, la variable « taille de la personne » a pour espérance la moyenne de la population et pour écart type celui de la population. Et la variance est un carré moyen, comme le second degré : la fonction <i>x</i> ↦ E((X − <i>x</i>)²) est minimale en <i>x</i> = E(X).</p>
<p><b>Histoire</b> : Pascal, Huygens puis les Bernoulli raisonnaient déjà en espérance, aux XVII<sup>e</sup> et XVIII<sup>e</sup> siècles, à propos des jeux de hasard ; la définition actuelle, comme fonction sur un univers, ne s'impose que vers 1930.</p>`},
  {t:"Niveau bac",c:"Méthodes",h:`<p><b>Jeu équitable</b> : l'espérance du gain net est nulle. Exemple : on mise <i>m</i> euros, on lance un dé et on reçoit 12 € si l'on fait 6. Gain net : 12 − <i>m</i> avec probabilité 1/6, −<i>m</i> sinon. E = 12/6 − <i>m</i> = 2 − <i>m</i> : le jeu est équitable pour <i>m</i> = 2 €.</p>
<p><b>Simuler en Python</b> :</p>
<pre><code>from random import randint

def gain():
    d = randint(1, 6)
    if d == 6:
        return 10
    else:
        return -2

def moyenne(n):
    s = 0
    for k in range(n):
        s = s + gain()
    return s / n</code></pre>
<p><code>randint(1, 6)</code> donne un entier au hasard entre 1 et 6 inclus. Ici E = 10/6 − 2 × 5/6 = 0 : le jeu de la fête foraine est équitable. Pour <i>n</i> grand, <code>moyenne(n)</code> est en général proche de 0, l'espérance.</p>
<p>Espérance à partir de deux listes, valeurs <code>x</code> et probabilités <code>p</code> :</p>
<pre><code>def esperance(x, p):
    return sum([x[i] * p[i] for i in range(len(x))])</code></pre>
<p><b>Échantillons</b> : en simulant N échantillons de taille <i>n</i> d'une variable d'espérance μ et d'écart type σ, on observe que la moyenne <i>m</i> d'un échantillon vérifie |<i>m</i> − μ| ≤ 2σ/√<i>n</i> dans une grande majorité des cas, en général environ 95 %. Plus <i>n</i> est grand, plus <i>m</i> est proche de μ.</p>
<p><b>Pièges</b> : faire la moyenne des valeurs sans les pondérer ; oublier de retrancher (E(X))² ; oublier la racine pour l'écart type ; oublier de retirer la mise dans le gain net.</p>
<p><b>À quoi ça sert ?</b> Prix des assurances, jeux et loteries (toujours d'espérance négative pour le joueur), gestion du risque, sondages.</p>
<p>À très bientôt pour la lettre suivante.</p>`}],
 retiens:"Une variable aléatoire associe un nombre à chaque issue ; sa loi donne P(X = xᵢ). E(X) = Σ xᵢpᵢ, V(X) = E(X²) − E(X)², σ = √V. E(aX + b) = aE(X) + b. Un jeu est équitable si l'espérance du gain est nulle.",
 ex:[
  [1,"X prend trois valeurs, de probabilités 0,2 ; 0,5 et a. Alors a =","0,3",["0,7","1","0,5"],"La somme vaut 1."],
  [1,"Dé : 5 € avec un 6, 1 € avec un 4 ou un 5, −2 € sinon. P(X = 1) =","1/3",["1/6","1/2","2"],"Deux faces sur six."],
  [1,"Avec le même jeu, E(X) =","1/6",["4/3","0","1/2"],"5/6 + 2/6 − 6/6.",{pieges:{"4/3":"(5 + 1 − 2)/3 est une moyenne non pondérée : chaque valeur doit être multipliée par sa probabilité."}}],
  [1,"Avec le même jeu, l'événement {X ≤ 1} signifie :","le gain est au plus 1 €",["le gain est au moins 1 €","le gain vaut exactement 1 €","le gain dépasse 1 €"],"≤ : inférieur ou égal."],
  [1,"X prend 0, 1, 2 ; P(X = 0) = 0,25 et P(X = 1) = 0,5. P(X ≥ 1) =","0,75",["0,5","0,25","1"],"1 − 0,25.",{pieges:{"0,5":"P(X ≥ 1) compte aussi la valeur 2 : P(X = 1) + P(X = 2) = 1 − P(X = 0)."}}],
  [1,"Une variable aléatoire est :","une fonction de l'univers vers ℝ",["un nombre fixe","une probabilité","un événement"],"Elle associe un réel à chaque issue."],
  [2,"X prend 0, 1, 2 avec les probabilités 0,25 ; 0,5 ; 0,25. E(X) =","1",["0,5","1,5","3"],"0 + 0,5 + 0,5."],
  [2,"Même loi. V(X) =","0,5",["1,5","1","0,25"],"E(X²) − E(X)² = 1,5 − 1.",{pieges:{"1,5":"1,5 est E(X²) : la formule de König-Huygens retranche E(X)²."}}],
  [2,"V(X) = 4. σ(X) =","2",["16","4","8"],"√4.",{pieges:{"16":"L'écart type est la racine carrée de la variance, pas son carré."}}],
  [2,"E(X) = 3. E(2X + 5) =","11",["6","8","16"],"2 × 3 + 5.",{pieges:{"6":"Linéarité : E(aX + b) = aE(X) + b, on n'oublie pas d'ajouter b = 5."}}],
  [2,"Formule de König-Huygens :","V(X) = E(X²) − (E(X))²",["V(X) = E(X²)","V(X) = (E(X))² − E(X²)","V(X) = E(X) − (E(X))²"],"Moyenne des carrés moins carré de la moyenne."],
  [2,"E(X) = 2 et E(X²) = 7. V(X) =","3",["5","11","√3"],"7 − 4."],
  [2,"La variance mesure :","la dispersion autour de l'espérance",["la valeur moyenne","la valeur la plus probable","la plus grande probabilité"],"Moyenne des carrés des écarts."],
  [3,"Mise m, on reçoit 12 € si l'on fait 6 au dé. Mise rendant le jeu équitable :","2 €",["12 €","6 €","1 €"],"E = 2 − m = 0.",{pieges:{"12 €":"Le gain de 12 € n'arrive qu'une fois sur six : l'espérance des sommes reçues est 2 €."}}],
  [3,"gain() renvoie 10 si le dé fait 6, −2 sinon. Espérance du gain :","0",["4","8/6","−2"],"10/6 − 10/6 = 0.",{pieges:{"4":"(10 − 2)/2 ignore les probabilités : 6 n'a qu'une chance sur six."}}],
  [3,"En Python, randint(1, 6) renvoie :","un entier au hasard de 1 à 6 inclus",["un entier au hasard de 1 à 5","un réel au hasard entre 1 et 6","toujours 6"],"Les deux bornes sont incluses."],
  [3,"Pour n grand, moyenne(n), moyenne de n gains simulés, est en général proche de :","l'espérance",["la variance","l'écart type","n"],"Principe de l'estimation par échantillon."],
  [3,"On simule de nombreux échantillons de taille n. |m − μ| ≤ 2σ/√n dans environ :","95 % des cas",["50 % des cas","100 % des cas","5 % des cas"],"Ordre de grandeur observé en simulation."],
  [3,"esperance([0, 10], [0.9, 0.1]) renvoie :","1",["5","10","0,1"],"0 × 0,9 + 10 × 0,1."]],
 idees:[["Une variable aléatoire associe un nombre à chaque issue","nombre+issue"],["L'espérance est la moyenne des valeurs pondérée par les probabilités","esperance+pondere|probabilite"],["La variance mesure la dispersion et l'écart type est sa racine","variance+dispersion|racine"],["Un jeu est équitable quand l'espérance du gain est nulle","equitable+nul|zero"]]
}
];

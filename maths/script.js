/* =========================================================
   RÉVISIONS S1 — MATHS EPITA
   Chapitres : Logique & Raisonnement, Ensembles & Applications,
   Dénombrement, Probabilités, Suites, Fonctions usuelles,
   Primitives & Intégrales
========================================================= */

const CHAPTERS = [
  {key:'logique',       name:'Logique & Raisonnement', icon:'🧠', color:'var(--c-logique)'},
  {key:'ensembles',     name:'Ensembles & Applications', icon:'🔗', color:'var(--c-ensembles)'},
  {key:'denombrement',  name:'Dénombrement', icon:'🔢', color:'var(--c-denombrement)'},
  {key:'probabilites',  name:'Probabilités', icon:'🎲', color:'var(--c-probabilites)'},
  {key:'suites',        name:'Suites', icon:'📈', color:'var(--c-suites)'},
  {key:'fonctions',     name:'Fonctions usuelles', icon:'∿', color:'var(--c-fonctions)'},
  {key:'integrales',    name:'Primitives & Intégrales', icon:'∫', color:'var(--c-integrales)'},
];
const chapByKey = Object.fromEntries(CHAPTERS.map(c=>[c.key,c]));

/* ---------------------------------------------------------
   COURS : cartes par chapitre
--------------------------------------------------------- */
const COURS = {

logique: [
{type:'def', title:'Assertion', body:`Une <b>assertion</b> est une phrase soit vraie (V), soit fausse (F), jamais les deux à la fois.`},
{type:'formula', title:'Négation, implication, équivalence', body:`
Table de vérité de la négation : \\(\\text{non } P\\) est vraie quand \\(P\\) est fausse.<br><br>
\\(P\\Rightarrow Q\\) est <b>fausse seulement</b> quand \\(P\\) est vraie et \\(Q\\) fausse.<br>
\\(P\\Leftrightarrow Q\\) est vraie quand \\(P\\) et \\(Q\\) ont la même valeur de vérité.`},
{type:'formula', title:'Et / Ou', body:`\\(P\\wedge Q\\) (et) : vraie seulement si \\(P\\) et \\(Q\\) sont vraies toutes les deux.<br>
\\(P\\vee Q\\) (ou) : vraie dès que l'une au moins est vraie — <b>ou inclusif</b> en maths (pas comme "fromage ou dessert" !).`},
{type:'formula', title:'Lois de De Morgan logiques', body:`
\\[\\text{non}(P\\text{ et }Q)\\Leftrightarrow (\\text{non }P)\\text{ ou }(\\text{non }Q)\\]
\\[\\text{non}(P\\text{ ou }Q)\\Leftrightarrow (\\text{non }P)\\text{ et }(\\text{non }Q)\\]
\\[(P\\Rightarrow Q)\\Leftrightarrow(\\text{non }Q\\Rightarrow\\text{non }P)\\quad\\text{(contraposée)}\\]
\\[\\text{non}(P\\Rightarrow Q)\\Leftrightarrow P\\text{ et (non }Q)\\]`},
{type:'def', title:'Quantificateurs', body:`
\\(\\forall x\\in E,\\ P(x)\\) : "pour tout \\(x\\)" — vraie si \\(P(x)\\) est vraie pour <b>tous</b> les \\(x\\).<br>
\\(\\exists x\\in E,\\ P(x)\\) : "il existe au moins un" \\(x\\) tel que \\(P(x)\\) soit vraie.<br>
\\(\\exists! x\\in E,\\ P(x)\\) : il existe un <b>unique</b> \\(x\\) tel que \\(P(x)\\) soit vraie.`},
{type:'formula', title:'Négation des quantificateurs', body:`
\\[\\text{non}\\big(\\forall x\\in E,\\ P(x)\\big)\\Leftrightarrow \\exists x\\in E,\\ \\text{non }P(x)\\]
\\[\\text{non}\\big(\\exists x\\in E,\\ P(x)\\big)\\Leftrightarrow \\forall x\\in E,\\ \\text{non }P(x)\\]
On échange \\(\\forall\\) et \\(\\exists\\), et on nie l'assertion finale.`},
{type:'method', title:'Les 6 types de raisonnement', body:`
<ol style="margin:0;padding-left:18px;color:var(--text-dim)">
<li><b>Direct</b> : on suppose \\(P\\) vraie, on en déduit \\(Q\\).</li>
<li><b>Cas par cas</b> : on prouve \\(P(x)\\) sur une partie \\(A\\), puis sur le complémentaire.</li>
<li><b>Contraposée</b> : on montre \\(\\text{non }Q\\Rightarrow\\text{non }P\\) au lieu de \\(P\\Rightarrow Q\\).</li>
<li><b>Absurde</b> : on suppose \\(\\text{non }P\\) vraie et on aboutit à une contradiction.</li>
<li><b>Contre-exemple</b> : pour réfuter \\(\\forall x,P(x)\\), on exhibe un \\(x\\) tel que \\(P(x)\\) soit fausse.</li>
<li><b>Récurrence</b> : Initialisation \\(P(0)\\), puis Hérédité \\(P(n)\\Rightarrow P(n+1)\\), conclusion \\(\\forall n,P(n)\\).</li>
</ol>`},
{type:'remark', title:'Astuce méthode', body:`Pour une implication \\(P\\Rightarrow Q\\) : on suppose \\(P\\). Pour une équivalence \\(P\\Leftrightarrow Q\\) : on montre les deux sens séparément (\\(\\Rightarrow\\) et \\(\\Leftarrow\\)).`},
],

ensembles: [
{type:'def', title:'Inclusion, égalité', body:`
\\(E\\subset F \\Leftrightarrow \\forall x\\in E,\\ x\\in F\\).<br>
\\(E=F \\Leftrightarrow (E\\subset F\\text{ et }F\\subset E)\\) — <b>méthode classique</b> pour prouver une égalité d'ensembles : la double-inclusion.`},
{type:'formula', title:'Union, intersection, complémentaire', body:`
\\(A\\cap B=\\{x,\\ x\\in A\\text{ et }x\\in B\\}\\), \\(A\\cup B=\\{x,\\ x\\in A\\text{ ou }x\\in B\\}\\).<br>
Distributivité : \\(A\\cap(B\\cup C)=(A\\cap B)\\cup(A\\cap C)\\), et symétriquement.<br>
Complémentaire \\(\\complement_E^F=\\{x\\in E,\\ x\\notin F\\}\\).`},
{type:'formula', title:'Lois de De Morgan (ensembles)', body:`
\\[\\complement_E^{F\\cup G}=\\complement_E^F\\cap\\complement_E^G \\qquad \\complement_E^{F\\cap G}=\\complement_E^F\\cup\\complement_E^G\\]`},
{type:'def', title:'Application, image directe/réciproque', body:`
\\(f:E\\to F\\) associe à chaque \\(x\\in E\\) un unique \\(f(x)\\in F\\).<br>
Image directe de \\(A\\subset E\\) : \\(f(A)=\\{f(x),x\\in A\\}\\).<br>
Image réciproque de \\(B\\subset F\\) : \\(f^{-1}(B)=\\{x\\in E,\\ f(x)\\in B\\}\\).<br>
Antécédents de \\(y\\) : l'ensemble \\(f^{-1}(\\{y\\})\\).`},
{type:'def', title:'Injection, surjection, bijection', body:`
<b>Injective</b> : \\(f(x)=f(x')\\Rightarrow x=x'\\) — tout \\(y\\) a <b>au plus un</b> antécédent.<br>
<b>Surjective</b> : \\(\\forall y\\in F,\\exists x\\in E,\\ y=f(x)\\) — tout \\(y\\) a <b>au moins un</b> antécédent.<br>
<b>Bijective</b> : tout \\(y\\) a <b>exactement un</b> antécédent (injective + surjective).`},
{type:'formula', title:'Propriétés des bijections', body:`
\\(f\\) bijective \\(\\Leftrightarrow\\) il existe \\(g:F\\to E\\) avec \\(f\\circ g=\\mathrm{id}_F\\) et \\(g\\circ f=\\mathrm{id}_E\\). On note \\(g=f^{-1}\\).<br>
Si \\(f,g\\) bijectives alors \\(g\\circ f\\) bijective et \\((g\\circ f)^{-1}=f^{-1}\\circ g^{-1}\\).`},
{type:'formula', title:'Ensembles finis et cardinaux', body:`
Si \\(f\\) injective : \\(\\mathrm{Card}(E)\\le\\mathrm{Card}(F)\\).  Si surjective : \\(\\mathrm{Card}(E)\\ge\\mathrm{Card}(F)\\). Si bijective : égalité.<br>
Si \\(\\mathrm{Card}(E)=\\mathrm{Card}(F)\\) : injective \\(\\Leftrightarrow\\) surjective \\(\\Leftrightarrow\\) bijective.<br>
\\(\\mathrm{Card}(\\mathcal P(E))=2^n\\) si \\(\\mathrm{Card}(E)=n\\).`},
{type:'formula', title:'Binôme de Newton & Pascal', body:`
\\[(a+b)^n=\\sum_{k=0}^n\\binom{n}{k}a^{n-k}b^k\\]
Relation de Pascal : \\(\\binom{n+1}{k}=\\binom{n}{k-1}+\\binom{n}{k}\\). Symétrie : \\(\\binom{n}{k}=\\binom{n}{n-k}\\).`},
],

denombrement: [
{type:'formula', title:'Cardinal d\'une union', body:`
Si \\(A\\cap B=\\emptyset\\) : \\(\\mathrm{Card}(A\\cup B)=\\mathrm{Card}(A)+\\mathrm{Card}(B)\\).<br>
En général : \\(\\mathrm{Card}(A\\cup B)=\\mathrm{Card}(A)+\\mathrm{Card}(B)-\\mathrm{Card}(A\\cap B)\\).<br>
Complémentaire : \\(\\mathrm{Card}(\\complement_E^A)=\\mathrm{Card}(E)-\\mathrm{Card}(A)\\).`},
{type:'formula', title:'Factorielle', body:`\\(n!=n\\times(n-1)\\times\\cdots\\times 1\\), et \\(0!=1\\). Compte le nombre de façons d'ordonner \\(n\\) objets distincts (permutations).`},
{type:'method', title:'Les 4 dénombrements de référence', body:`
Soit \\(\\mathrm{Card}(E)=p\\), \\(\\mathrm{Card}(F)=n\\).
<ul style="margin:0;padding-left:18px;color:var(--text-dim)">
<li><b>Applications</b> \\(E\\to F\\) : \\(n^p\\) (tirage <b>avec</b> remise, ordonné).</li>
<li><b>Permutations</b> de \\(F\\) : \\(n!\\) (tirage de tous les éléments, sans remise, ordonné).</li>
<li><b>Injections</b> \\(E\\to F\\) (\\(p\\le n\\)) : \\(A_n^p=\\dfrac{n!}{(n-p)!}\\) (tirage <b>sans</b> remise, ordonné, \\(p\\) éléments).</li>
<li><b>Parties à \\(p\\) éléments</b> de \\(F\\) : \\(\\binom{n}{p}=\\dfrac{n!}{p!(n-p)!}\\) (tirage sans remise, <b>non ordonné</b>).</li>
</ul>`},
{type:'remark', title:'Avec/sans remise, ordonné/non', body:`
Le réflexe à avoir : <b>avec remise → puissance \\(n^p\\)</b> ; <b>sans remise + ordre compte → arrangement \\(A_n^p\\)</b> ; <b>sans remise + ordre ne compte pas → combinaison \\(\\binom{n}{p}\\)</b>.`},
{type:'formula', title:'Coefficients binomiaux', body:`
\\(\\binom{n}{0}=\\binom{n}{n}=1\\), \\(\\binom{n}{1}=n\\), \\(\\binom{n}{k}=\\binom{n}{n-k}\\).<br>
Pascal : \\(\\binom{n+1}{k}=\\binom{n}{k-1}+\\binom{n}{k}\\) → triangle de Pascal.`},
{type:'formula', title:'Formule du binôme', body:`\\[(x+y)^n=\\sum_{k=0}^n\\binom{n}{k}x^{n-k}y^k\\]`},
],

probabilites: [
{type:'def', title:'Espace probabilisé fini', body:`
\\(\\Omega\\) fini = univers des issues possibles. Une <b>probabilité</b> \\(P:\\mathcal P(\\Omega)\\to[0,1]\\) vérifie :
\\(P(\\Omega)=1\\) et si \\(A\\cap B=\\emptyset\\), \\(P(A\\sqcup B)=P(A)+P(B)\\).<br>
Le triplet \\((\\Omega,\\mathcal P(\\Omega),P)\\) est l'espace probabilisé.`},
{type:'formula', title:'Propriétés de base', body:`
\\(P(\\emptyset)=0\\). &nbsp; \\(P(A\\cup B)=P(A)+P(B)-P(A\\cap B)\\).<br>
<b>Équiprobabilité</b> : \\(P(A)=\\dfrac{\\mathrm{Card}(A)}{\\mathrm{Card}(\\Omega)}\\) (cas favorables / cas possibles).`},
{type:'def', title:'Probabilité conditionnelle, indépendance', body:`
\\(P(A\\mid B)=\\dfrac{P(A\\cap B)}{P(B)}\\) (si \\(P(B)\\ne0\\)).<br>
\\(A,B\\) indépendants \\(\\Leftrightarrow P(A\\cap B)=P(A)P(B)\\) (⚠ différent de incompatibles !).`},
{type:'formula', title:'Probabilités totales & Bayes', body:`
Si \\((B_1,\\dots,B_n)\\) partitionne \\(\\Omega\\) :
\\[P(A)=\\sum_{i=1}^n P(A\\mid B_i)P(B_i)\\]
\\[P(B_k\\mid A)=\\dfrac{P(A\\mid B_k)P(B_k)}{\\sum_i P(A\\mid B_i)P(B_i)}\\quad\\text{(Bayes)}\\]`},
{type:'def', title:'Variable aléatoire et loi', body:`
\\(X:\\Omega\\to\\mathbb R\\). Sa loi : valeurs \\(X(\\Omega)=\\{x_1,\\dots,x_n\\}\\) et probabilités \\(P(X=x_i)\\).`},
{type:'formula', title:'Espérance et variance', body:`
\\[E(X)=\\sum_i x_iP(X=x_i),\\qquad \\mathrm{Var}(X)=E\\big((X-E(X))^2\\big)=E(X^2)-E(X)^2\\]
Linéarité : \\(E(aX+b)=aE(X)+b\\), \\(\\mathrm{Var}(aX+b)=a^2\\mathrm{Var}(X)\\).<br>
Si \\(X,Y\\) indépendantes : \\(\\mathrm{Var}(X+Y)=\\mathrm{Var}(X)+\\mathrm{Var}(Y)\\).`},
{type:'formula', title:'Lois de Bernoulli et binomiale', body:`
\\(X\\rightsquigarrow\\mathcal B(p)\\) : \\(P(X=1)=p\\), \\(E(X)=p\\), \\(\\mathrm{Var}(X)=p(1-p)\\).<br>
\\(Y=X_1+\\cdots+X_n\\) (Bernoulli(p) indép.) \\(\\rightsquigarrow\\) binomiale \\(\\mathcal B(n,p)\\) :
\\[P(Y=k)=\\binom{n}{k}p^k(1-p)^{n-k},\\quad E(Y)=np,\\quad \\mathrm{Var}(Y)=np(1-p)\\]`},
],

suites: [
{type:'def', title:'Suite, monotonie, bornes', body:`
Une suite \\((u_n)\\) est <b>croissante</b> si \\(u_{n+1}\\ge u_n\\) (décroissante si \\(\\le\\)).<br>
<b>Majorée</b> : \\(\\exists M,\\forall n, u_n\\le M\\). <b>Minorée</b> : \\(\\exists m,\\forall n,u_n\\ge m\\). <b>Bornée</b> : les deux \\(\\Leftrightarrow\\exists M,\\forall n,|u_n|\\le M\\).`},
{type:'formula', title:'Limite finie (définition \\(\\varepsilon\\))', body:`
\\[u_n\\to \\ell \\Leftrightarrow \\forall\\varepsilon>0,\\exists n_\\varepsilon,\\forall n\\ge n_\\varepsilon,\\ |u_n-\\ell|<\\varepsilon\\]
La limite d'une suite convergente est <b>unique</b>. Toute suite convergente est <b>bornée</b>.`},
{type:'formula', title:'Opérations sur les limites', body:`
Sommes, produits et quotients se comportent "comme attendu", avec <b>4 formes indéterminées</b> à retenir :
\\(\\infty-\\infty\\), \\(0\\times\\infty\\), \\(\\dfrac{\\infty}{\\infty}\\), \\(\\dfrac{0}{0}\\).`},
{type:'formula', title:'Comparaison & gendarmes', body:`
Si \\(u_n\\le v_n\\) et \\(u_n\\to+\\infty\\) alors \\(v_n\\to+\\infty\\) (et symétrique en \\(-\\infty\\)).<br>
<b>Gendarmes</b> : si \\(u_n\\le v_n\\le w_n\\) et \\(u_n,w_n\\to\\ell\\), alors \\(v_n\\to\\ell\\).`},
{type:'formula', title:'Suite géométrique', body:`
\\(u_{n+1}=qu_n \\Rightarrow u_n=u_0q^n\\). Somme :
\\[\\sum_{k=0}^n u_0q^k=u_0\\frac{1-q^{n+1}}{1-q}\\ (q\\ne1),\\qquad (n+1)u_0\\ (q=1)\\]
Limite de \\(q^n\\) : \\(0\\) si \\(|q|<1\\), \\(1\\) si \\(q=1\\), \\(+\\infty\\) si \\(q>1\\), pas de limite si \\(q\\le-1\\).`},
{type:'formula', title:'Suites convergentes / monotones', body:`
Toute suite croissante <b>majorée</b> converge ; décroissante <b>minorée</b> converge.<br>
Croissante non majorée \\(\\to+\\infty\\). Critère : si \\(\\left|\\dfrac{u_{n+1}}{u_n}\\right|<\\ell<1\\) à partir d'un rang, alors \\(u_n\\to0\\).`},
{type:'def', title:'Suites adjacentes', body:`
\\((u_n)\\) croissante, \\((v_n)\\) décroissante, \\(v_n-u_n\\to0\\) \\(\\Rightarrow\\) elles convergent vers la <b>même limite</b> \\(\\ell\\), avec \\(u_n\\le\\ell\\le v_n\\) pour tout \\(n\\).`},
{type:'def', title:'Suite extraite & Bolzano-Weierstrass', body:`
\\((u_{\\varphi(n)})\\) avec \\(\\varphi\\) strictement croissante \\(\\mathbb N\\to\\mathbb N\\). Si \\(u_n\\to\\ell\\), toute suite extraite tend vers \\(\\ell\\).<br>
<b>Bolzano-Weierstrass</b> : de toute suite bornée, on peut extraire une sous-suite convergente.`},
{type:'formula', title:'Comparaisons asymptotiques', body:`
\\(u_n=o(v_n)\\Leftrightarrow \\dfrac{u_n}{v_n}\\to0\\). &nbsp; \\(u_n=O(v_n)\\Leftrightarrow \\dfrac{u_n}{v_n}\\) bornée. &nbsp; \\(u_n\\sim v_n\\Leftrightarrow \\dfrac{u_n}{v_n}\\to1\\).<br>
Si \\(u_n\\sim v_n\\) alors même limite, et équivalents se multiplient/divisent entre eux (jamais ne s'additionnent !).`},
],

fonctions: [
{type:'diagram', title:'Valeur absolue', fn:'abs', domain:[-3,3], body:`\\(f(x)=|x|\\) sur \\(\\mathbb R\\). Paire : \\(|-a|=|a|\\). Inégalité triangulaire : \\(|a+b|\\le|a|+|b|\\) (⚠ pas d'égalité en général).`},
{type:'diagram', title:'Carrée', fn:'square', domain:[-2.2,2.2], body:`\\(f(x)=x^2\\) sur \\(\\mathbb R\\). Paire. ⚠ \\((a+b)^2\\ne a^2+b^2\\) en général.`},
{type:'diagram', title:'Racine carrée', fn:'sqrt', domain:[0,4.5], body:`\\(f(x)=\\sqrt x\\) sur \\(\\mathbb R^+\\). \\(\\sqrt{ab}=\\sqrt a\\sqrt b\\) (si \\(a,b\\ge0\\)). ⚠ \\(\\sqrt{a+b}\\ne\\sqrt a+\\sqrt b\\).`},
{type:'diagram', title:'Inverse', fn:'inv', domain:[-3,3], body:`\\(f(x)=1/x\\) sur \\(\\mathbb R^*\\). \\(\\lim_{x\\to0^+}\\frac1x=+\\infty\\), \\(\\lim_{x\\to\\pm\\infty}\\frac1x=0\\).`},
{type:'diagram', title:'Exponentielle', fn:'exp', domain:[-2.2,1.8], body:`\\(f(x)=e^x\\), dérivable sur \\(\\mathbb R\\), égale à sa dérivée, \\(e^0=1\\). \\(e^{a+b}=e^ae^b\\), jamais nulle.`},
{type:'diagram', title:'Logarithme népérien', fn:'ln', domain:[0.05,6], body:`\\(f(x)=\\ln x\\) sur \\(]0,+\\infty[\\), réciproque de l'exponentielle. \\(\\ln(ab)=\\ln a+\\ln b\\), \\(\\ln(1)=0\\).`},
{type:'diagram', title:'Cosinus & Sinus', fn:'cossin', domain:[-6.5,6.5], body:`Valeurs usuelles à \\(0,\\pi/6,\\pi/4,\\pi/3,\\pi/2\\) : \\(\\cos\\) décroît de \\(1\\) à \\(0\\), \\(\\sin\\) croît de \\(0\\) à \\(1\\).`},
{type:'diagram', title:'Tangente', fn:'tan', domain:[-4.6,4.6], body:`\\(\\tan x=\\dfrac{\\sin x}{\\cos x}\\), définie sur \\(\\mathbb R\\setminus\\{\\pi/2+k\\pi\\}\\), asymptotes verticales.`},
],

integrales: [
{type:'def', title:'Primitive', body:`
\\(F\\) est une primitive de \\(f\\) sur \\(I\\) si \\(F'=f\\) sur \\(I\\). Deux primitives diffèrent d'une <b>constante</b>. Pour \\(a\\in I\\) et \\(b\\in\\mathbb R\\) fixés, il existe une unique primitive \\(G\\) avec \\(G(a)=b\\).`},
{type:'formula', title:'Primitives usuelles', body:`
\\(x^n\\to\\dfrac{x^{n+1}}{n+1}\\), &nbsp; \\(\\dfrac1x\\to\\ln|x|\\), &nbsp; \\(e^x\\to e^x\\), &nbsp; \\(\\cos x\\to\\sin x\\), &nbsp; \\(\\sin x\\to-\\cos x\\), &nbsp; \\(\\dfrac{1}{\\sqrt x}\\to2\\sqrt x\\).`},
{type:'formula', title:'Primitives composées (en \\(u\\))', body:`
\\(u'u^n\\to\\dfrac{u^{n+1}}{n+1}\\), &nbsp; \\(\\dfrac{u'}{u}\\to\\ln|u|\\), &nbsp; \\(\\dfrac{u'}{\\sqrt u}\\to2\\sqrt u\\), &nbsp; \\(u'e^u\\to e^u\\), &nbsp; \\(\\dfrac{u'}{1+u^2}\\to\\arctan u\\).`},
{type:'formula', title:'Relation primitive-intégrale', body:`
Si \\(f\\) continue sur \\([a,b]\\), \\(F(x)=\\int_a^x f(t)\\,dt\\) est une primitive de \\(f\\), et
\\[\\int_a^b f(t)\\,dt=F(b)-F(a)\\]`},
{type:'method', title:'Intégration par parties (IPP)', body:`
\\[\\int_a^b f(x)g'(x)\\,dx=\\big[f(x)g(x)\\big]_a^b-\\int_a^b f'(x)g(x)\\,dx\\]
Utile quand un facteur se simplifie en dérivant (ex : \\(\\ln x\\), \\(x^n\\) avec \\(e^x\\)).`},
{type:'method', title:'Changement de variable', body:`
Avec \\(\\varphi\\) bijective de classe \\(C^1\\) :
\\[\\int_{\\varphi(a)}^{\\varphi(b)} f(x)\\,dx=\\int_a^b f(\\varphi(t))\\varphi'(t)\\,dt\\]
On remplace \\(x=\\varphi(t)\\), \\(dx=\\varphi'(t)dt\\), et on change les bornes.`},
],
};

/* ---------------------------------------------------------
   FICHE MÉMO (condensé par chapitre)
--------------------------------------------------------- */
const MEMO = {
logique: [`\\((P\\Rightarrow Q)\\Leftrightarrow(\\text{non }Q\\Rightarrow\\text{non }P)\\)`,
  `\\(\\text{non}(\\forall x,P(x))\\Leftrightarrow\\exists x,\\text{non }P(x)\\)`,
  `6 raisonnements : direct, cas par cas, contraposée, absurde, contre-exemple, récurrence`],
ensembles: [`\\(E=F\\Leftrightarrow E\\subset F\\text{ et }F\\subset E\\)`,
  `Injective: au plus 1 antécédent · Surjective: au moins 1 · Bijective: exactement 1`,
  `\\((a+b)^n=\\sum_{k=0}^n\\binom{n}{k}a^{n-k}b^k\\)`,
  `\\(\\mathrm{Card}(\\mathcal P(E))=2^n\\)`],
denombrement: [`Applications \\(E\\to F\\): \\(n^p\\) · Injections: \\(A_n^p=\\frac{n!}{(n-p)!}\\) · Parties à \\(p\\): \\(\\binom{n}{p}\\)`,
  `\\(\\mathrm{Card}(A\\cup B)=\\mathrm{Card}(A)+\\mathrm{Card}(B)-\\mathrm{Card}(A\\cap B)\\)`,
  `\\(\\binom{n+1}{k}=\\binom{n}{k-1}+\\binom{n}{k}\\) (Pascal)`],
probabilites: [`\\(P(A)=\\frac{\\mathrm{Card}(A)}{\\mathrm{Card}(\\Omega)}\\) si équiprobabilité`,
  `\\(P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)}\\)`,
  `Bayes: \\(P(B_k\\mid A)=\\frac{P(A\\mid B_k)P(B_k)}{\\sum_i P(A\\mid B_i)P(B_i)}\\)`,
  `Binomiale \\(\\mathcal B(n,p)\\): \\(E=np\\), \\(\\mathrm{Var}=np(1-p)\\)`],
suites: [`Gendarmes: \\(u_n\\le v_n\\le w_n\\), \\(u_n,w_n\\to\\ell \\Rightarrow v_n\\to\\ell\\)`,
  `Géométrique: \\(u_n=u_0q^n\\), somme \\(=u_0\\frac{1-q^{n+1}}{1-q}\\)`,
  `Croissante majorée ⇒ converge · Adjacentes ⇒ même limite`,
  `\\(u_n\\sim v_n \\Leftrightarrow u_n/v_n\\to1\\) (jamais s'additionner !)`],
fonctions: [`\\(e^{a+b}=e^ae^b\\) · \\(\\ln(ab)=\\ln a+\\ln b\\) · \\(e^{\\ln x}=x\\)`,
  `\\(\\cos^2x+\\sin^2x=1\\) · \\(\\tan x=\\sin x/\\cos x\\)`],
integrales: [`\\(\\int_a^b f=F(b)-F(a)\\) si \\(F'=f\\)`,
  `IPP: \\(\\int fg'=[fg]-\\int f'g\\)`,
  `Chgt var: \\(x=\\varphi(t)\\), \\(dx=\\varphi'(t)dt\\)`,
  `\\(u'/u\\to\\ln|u|\\) · \\(u'e^u\\to e^u\\) · \\(u'u^n\\to u^{n+1}/(n+1)\\)`],
};

/* ---------------------------------------------------------
   FLASHCARDS
--------------------------------------------------------- */
const FLASHCARDS = [
 // logique
 {chapter:'logique', front:`Quand l'implication \\(P\\Rightarrow Q\\) est-elle fausse ?`, back:`Uniquement quand \\(P\\) est vraie et \\(Q\\) fausse. Dans tous les autres cas elle est vraie.`},
 {chapter:'logique', front:`Donner la contraposée de \\(P\\Rightarrow Q\\).`, back:`\\(\\text{non }Q\\Rightarrow\\text{non }P\\) — logiquement équivalente à l'implication de départ.`},
 {chapter:'logique', front:`Nier \\(\\forall x\\in E,\\ P(x)\\).`, back:`\\(\\exists x\\in E,\\ \\text{non }P(x)\\)`},
 {chapter:'logique', front:`Nier \\(\\exists x\\in E,\\ P(x)\\).`, back:`\\(\\forall x\\in E,\\ \\text{non }P(x)\\)`},
 {chapter:'logique', front:`Nier \\(P\\Rightarrow Q\\).`, back:`\\(P\\) et (non \\(Q\\)) — l'implication est fausse ssi l'hypothèse est vraie et la conclusion fausse.`},
 {chapter:'logique', front:`Les 3 étapes d'une récurrence simple.`, back:`1) Initialisation : \\(P(0)\\) vraie. 2) Hérédité : \\(P(n)\\Rightarrow P(n+1)\\). 3) Conclusion : vrai pour tout \\(n\\).`},
 {chapter:'logique', front:`Comment réfuter \\(\\forall x\\in E, P(x)\\) ?`, back:`Par contre-exemple : trouver un \\(x_0\\in E\\) tel que \\(P(x_0)\\) soit fausse.`},
 {chapter:'logique', front:`Le "ou" mathématique est-il exclusif ?`, back:`Non ! \\(P\\vee Q\\) est vraie si \\(P\\), ou \\(Q\\), ou les deux sont vrais.`},

 // ensembles
 {chapter:'ensembles', front:`Méthode standard pour montrer \\(E=F\\) ?`, back:`Double inclusion : montrer \\(E\\subset F\\) puis \\(F\\subset E\\).`},
 {chapter:'ensembles', front:`\\(f\\) est injective ssi...`, back:`\\(\\forall x,x',\\ f(x)=f(x')\\Rightarrow x=x'\\). Chaque \\(y\\) a au plus un antécédent.`},
 {chapter:'ensembles', front:`\\(f\\) est surjective ssi...`, back:`\\(\\forall y\\in F,\\exists x\\in E,\\ y=f(x)\\). Chaque \\(y\\) a au moins un antécédent.`},
 {chapter:'ensembles', front:`Si \\(E,F\\) finis de même cardinal et \\(f:E\\to F\\), que dire si \\(f\\) est injective ?`, back:`Alors \\(f\\) est automatiquement surjective, donc bijective (équivalence des trois notions).`},
 {chapter:'ensembles', front:`Formule des lois de De Morgan (ensembles).`, back:`\\(\\complement(F\\cup G)=\\complement F\\cap\\complement G\\), et \\(\\complement(F\\cap G)=\\complement F\\cup\\complement G\\).`},
 {chapter:'ensembles', front:`Cardinal de \\(\\mathcal P(E)\\) si \\(\\mathrm{Card}(E)=n\\) ?`, back:`\\(2^n\\)`},
 {chapter:'ensembles', front:`\\((gof)^{-1}=\\ ?\\) pour \\(f,g\\) bijectives.`, back:`\\(f^{-1}\\circ g^{-1}\\) (on inverse dans l'ordre inverse).`},
 {chapter:'ensembles', front:`Formule du binôme de Newton.`, back:`\\((a+b)^n=\\sum_{k=0}^n\\binom{n}{k}a^{n-k}b^k\\)`},

 // denombrement
 {chapter:'denombrement', front:`Nombre d'applications d'un ensemble à \\(p\\) éléments vers un ensemble à \\(n\\) éléments ?`, back:`\\(n^p\\)`},
 {chapter:'denombrement', front:`Nombre de permutations d'un ensemble à \\(n\\) éléments ?`, back:`\\(n!\\)`},
 {chapter:'denombrement', front:`Nombre d'injections d'un ensemble à \\(p\\) éléments (\\(p\\le n\\)) vers un ensemble à \\(n\\) éléments ?`, back:`\\(A_n^p=\\dfrac{n!}{(n-p)!}=n(n-1)\\cdots(n-p+1)\\)`},
 {chapter:'denombrement', front:`Nombre de parties à \\(p\\) éléments d'un ensemble à \\(n\\) éléments ?`, back:`\\(\\binom{n}{p}=\\dfrac{n!}{p!(n-p)!}\\)`},
 {chapter:'denombrement', front:`Tirage avec remise → quelle formule ?`, back:`Une puissance \\(n^p\\) (répétitions possibles, ordre compte).`},
 {chapter:'denombrement', front:`Tirage simultané (sans remise, ordre indifférent) → quelle formule ?`, back:`Combinaison \\(\\binom{n}{p}\\).`},
 {chapter:'denombrement', front:`Relation de Pascal.`, back:`\\(\\binom{n+1}{k}=\\binom{n}{k-1}+\\binom{n}{k}\\)`},
 {chapter:'denombrement', front:`\\(\\mathrm{Card}(A\\cup B\\cup C)\\) ?`, back:`\\(\\sum\\mathrm{Card}(A_i)-\\sum\\mathrm{Card}(A_i\\cap A_j)+\\mathrm{Card}(A\\cap B\\cap C)\\) (formule du crible à l'ordre 3).`},

 // probabilites
 {chapter:'probabilites', front:`Formule de l'équiprobabilité.`, back:`\\(P(A)=\\dfrac{\\mathrm{Card}(A)}{\\mathrm{Card}(\\Omega)}\\) (cas favorables / cas possibles).`},
 {chapter:'probabilites', front:`Définition de \\(P(A\\mid B)\\).`, back:`\\(P(A\\mid B)=\\dfrac{P(A\\cap B)}{P(B)}\\), défini si \\(P(B)\\ne0\\).`},
 {chapter:'probabilites', front:`\\(A,B\\) indépendants ssi ?`, back:`\\(P(A\\cap B)=P(A)\\cdot P(B)\\). ⚠ incompatible ≠ indépendant.`},
 {chapter:'probabilites', front:`Formule des probabilités totales.`, back:`Si \\((B_i)\\) partitionne \\(\\Omega\\) : \\(P(A)=\\sum_i P(A\\mid B_i)P(B_i)\\).`},
 {chapter:'probabilites', front:`Formule de Bayes.`, back:`\\(P(B\\mid A)=\\dfrac{P(A\\mid B)P(B)}{P(A)}\\)`},
 {chapter:'probabilites', front:`\\(\\mathrm{Var}(X)\\) en fonction de \\(E(X^2)\\) ?`, back:`\\(\\mathrm{Var}(X)=E(X^2)-E(X)^2\\)`},
 {chapter:'probabilites', front:`Loi, espérance, variance d'une binomiale \\(\\mathcal B(n,p)\\).`, back:`\\(P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k}\\), \\(E(X)=np\\), \\(\\mathrm{Var}(X)=np(1-p)\\).`},
 {chapter:'probabilites', front:`\\(\\mathrm{Var}(aX+b)=\\ ?\\)`, back:`\\(a^2\\mathrm{Var}(X)\\) (le "+b" ne change pas la dispersion).`},

 // suites
 {chapter:'suites', front:`Définition \\(\\varepsilon\\)-\\(n_\\varepsilon\\) de \\(u_n\\to\\ell\\).`, back:`\\(\\forall\\varepsilon>0,\\exists n_\\varepsilon,\\forall n\\ge n_\\varepsilon,\\ |u_n-\\ell|<\\varepsilon\\)`},
 {chapter:'suites', front:`Théorème des gendarmes.`, back:`\\(u_n\\le v_n\\le w_n\\) et \\(u_n,w_n\\to\\ell\\) \\(\\Rightarrow\\) \\(v_n\\to\\ell\\).`},
 {chapter:'suites', front:`Toute suite croissante majorée est...`, back:`Convergente (vers sa borne supérieure).`},
 {chapter:'suites', front:`Définition de suites adjacentes.`, back:`\\((u_n)\\) croissante, \\((v_n)\\) décroissante, \\(v_n-u_n\\to0\\). Alors même limite.`},
 {chapter:'suites', front:`Théorème de Bolzano-Weierstrass.`, back:`De toute suite bornée, on peut extraire une sous-suite convergente.`},
 {chapter:'suites', front:`Limite de \\(q^n\\) selon \\(q\\).`, back:`\\(0\\) si \\(|q|<1\\) ; \\(1\\) si \\(q=1\\) ; \\(+\\infty\\) si \\(q>1\\) ; pas de limite si \\(q\\le-1\\).`},
 {chapter:'suites', front:`\\(u_n\\sim v_n\\) signifie...`, back:`\\(\\dfrac{u_n}{v_n}\\to1\\). Implique même limite ; se multiplie/divise mais ne s'additionne pas.`},
 {chapter:'suites', front:`Critère \\(|u_{n+1}/u_n|<\\ell<1\\) implique...`, back:`\\(u_n\\to0\\).`},
 {chapter:'suites', front:`Les 4 formes indéterminées des limites.`, back:`\\(\\infty-\\infty\\), \\(0\\times\\infty\\), \\(\\infty/\\infty\\), \\(0/0\\).`},

 // fonctions
 {chapter:'fonctions', front:`Domaine de définition de \\(\\ln\\) ?`, back:`\\(]0,+\\infty[\\)`},
 {chapter:'fonctions', front:`\\(e^{a+b}=\\ ?\\)`, back:`\\(e^a\\times e^b\\)`},
 {chapter:'fonctions', front:`\\(\\ln(ab)=\\ ?\\) pour \\(a,b>0\\)`, back:`\\(\\ln a+\\ln b\\)`},
 {chapter:'fonctions', front:`Valeurs de \\(\\cos\\) et \\(\\sin\\) en \\(\\pi/4\\) ?`, back:`\\(\\cos(\\pi/4)=\\sin(\\pi/4)=\\dfrac{\\sqrt2}{2}\\)`},
 {chapter:'fonctions', front:`Où \\(\\tan\\) n'est-elle pas définie ?`, back:`En \\(\\pi/2+k\\pi\\), \\(k\\in\\mathbb Z\\) (là où \\(\\cos\\) s'annule).`},
 {chapter:'fonctions', front:`Limite de \\(1/x\\) en \\(0^+\\) et \\(0^-\\) ?`, back:`\\(+\\infty\\) en \\(0^+\\), \\(-\\infty\\) en \\(0^-\\).`},
 {chapter:'fonctions', front:`\\(\\sqrt{a^2}=\\ ?\\)`, back:`\\(|a|\\) (pas \\(a\\) !)`},

 // integrales
 {chapter:'integrales', front:`Primitive de \\(1/x\\) ?`, back:`\\(\\ln|x|+C\\)`},
 {chapter:'integrales', front:`Primitive de \\(u'e^u\\) ?`, back:`\\(e^u+C\\)`},
 {chapter:'integrales', front:`Primitive de \\(u'/u\\) ?`, back:`\\(\\ln|u|+C\\)`},
 {chapter:'integrales', front:`Formule de l'intégration par parties.`, back:`\\(\\int_a^b fg'=[fg]_a^b-\\int_a^b f'g\\)`},
 {chapter:'integrales', front:`Formule du changement de variable.`, back:`\\(\\int_{\\varphi(a)}^{\\varphi(b)}f(x)dx=\\int_a^b f(\\varphi(t))\\varphi'(t)dt\\)`},
 {chapter:'integrales', front:`Relation entre \\(\\int_a^b f\\) et une primitive \\(F\\) ?`, back:`\\(\\int_a^b f(t)dt=F(b)-F(a)\\)`},
 {chapter:'integrales', front:`Primitive de \\(u'u^n\\) (\\(n\\ne-1\\)) ?`, back:`\\(\\dfrac{u^{n+1}}{n+1}+C\\)`},
];

/* ---------------------------------------------------------
   QUIZ
--------------------------------------------------------- */
const QUIZ = [
 {chapter:'logique', q:`\\(P\\Rightarrow Q\\) est fausse exactement quand :`, opts:[`\\(P\\) vraie, \\(Q\\) fausse`,`\\(P\\) fausse, \\(Q\\) vraie`,`\\(P\\) et \\(Q\\) fausses`,`\\(P\\) et \\(Q\\) vraies`], correct:0, exp:`Une implication n'est fausse que si l'hypothèse est vraie et la conclusion fausse.`},
 {chapter:'logique', q:`La négation de \\(\\exists x\\in E, P(x)\\) est :`, opts:[`\\(\\exists x\\in E,\\text{non }P(x)\\)`,`\\(\\forall x\\in E,\\text{non }P(x)\\)`,`\\(\\forall x\\in E, P(x)\\)`,`\\(\\text{non }\\exists x, P(x)\\)`], correct:1, exp:`On échange \\(\\exists\\) en \\(\\forall\\) et on nie l'assertion.`},
 {chapter:'logique', q:`La contraposée de "s'il pleut, je prends un parapluie" est :`, opts:[`S'il ne pleut pas, je ne prends pas de parapluie`,`Si je prends un parapluie, il pleut`,`Si je ne prends pas de parapluie, il ne pleut pas`,`Si je ne prends pas de parapluie, il pleut`], correct:2, exp:`Contraposée de \\(P\\Rightarrow Q\\) : \\(\\text{non }Q\\Rightarrow\\text{non }P\\).`},
 {chapter:'logique', q:`Pour montrer qu'une propriété \\(\\forall n, P(n)\\) est fausse, on utilise :`, opts:[`La récurrence`,`La contraposée`,`Un contre-exemple`,`L'absurde uniquement`], correct:2, exp:`Il suffit d'exhiber un \\(n_0\\) pour lequel \\(P(n_0)\\) est fausse.`},
 {chapter:'logique', q:`Dans une récurrence, l'étape d'hérédité consiste à montrer :`, opts:[`\\(P(0)\\) vraie`,`\\(P(n)\\) vraie pour un \\(n\\) fixé`,`\\(P(n)\\Rightarrow P(n+1)\\)`,`\\(P(n)\\) fausse`], correct:2, exp:`On suppose \\(P(n)\\) vraie (hypothèse de récurrence) et on en déduit \\(P(n+1)\\).`},
 {chapter:'logique', q:`"non(P et Q)" est équivalent à :`, opts:[`(non P) et (non Q)`,`(non P) ou (non Q)`,`P ou Q`,`non P et Q`], correct:1, exp:`Loi de De Morgan logique.`},

 {chapter:'ensembles', q:`\\(f:E\\to F\\) est surjective si :`, opts:[`Tout \\(y\\in F\\) a au plus un antécédent`,`Tout \\(y\\in F\\) a au moins un antécédent`,`Tout \\(x\\in E\\) a une image unique`,`\\(E=F\\)`], correct:1, exp:`Définition de la surjectivité.`},
 {chapter:'ensembles', q:`Si \\(E\\) a \\(n\\) éléments, \\(\\mathrm{Card}(\\mathcal P(E))=\\ ?\\)`, opts:[`\\(n^2\\)`,`\\(n!\\)`,`\\(2^n\\)`,`\\(2n\\)`], correct:2, exp:`Chaque élément est soit dans la partie, soit non : \\(2^n\\) choix.`},
 {chapter:'ensembles', q:`Si \\(E,F\\) finis de même cardinal, injective équivaut à :`, opts:[`Rien de particulier`,`Surjective`,`\\(E=F\\)`,`Non bijective`], correct:1, exp:`À cardinaux égaux, injective ⇔ surjective ⇔ bijective.`},
 {chapter:'ensembles', q:`\\(\\complement_E^{F\\cup G}=\\ ?\\)`, opts:[`\\(\\complement_E^F\\cup\\complement_E^G\\)`,`\\(\\complement_E^F\\cap\\complement_E^G\\)`,`\\(F\\cap G\\)`,`\\(\\complement_E^F\\)`], correct:1, exp:`Loi de De Morgan : le complémentaire d'une union est l'intersection des complémentaires.`},
 {chapter:'ensembles', q:`Le coefficient \\(\\binom{n}{0}\\) vaut :`, opts:[`0`,`n`,`1`,`n!`], correct:2, exp:`Il y a une seule façon de choisir 0 élément : l'ensemble vide.`},
 {chapter:'ensembles', q:`Pour montrer \\(E=F\\), la méthode standard est :`, opts:[`Montrer \\(\\mathrm{Card}(E)=\\mathrm{Card}(F)\\)`,`La double inclusion`,`Trouver un élément commun`,`Montrer \\(E\\subset F\\) seulement`], correct:1, exp:`\\(E=F \\Leftrightarrow E\\subset F \\text{ et } F\\subset E\\).`},

 {chapter:'denombrement', q:`Le nombre de mots de 5 lettres parmi 6 possibles (répétitions autorisées) est :`, opts:[`\\(6\\times5\\times4\\times3\\times2\\)`,`\\(6^5\\)`,`\\(\\binom{6}{5}\\)`,`\\(5^6\\)`], correct:1, exp:`Tirage avec remise, ordonné : \\(n^p=6^5\\).`},
 {chapter:'denombrement', q:`Le nombre de façons de choisir 3 livres parmi 10 (sans ordre) est :`, opts:[`\\(10^3\\)`,`\\(A_{10}^3\\)`,`\\(\\binom{10}{3}\\)`,`\\(10!\\)`], correct:2, exp:`Tirage simultané, non ordonné : combinaison.`},
 {chapter:'denombrement', q:`\\(\\binom{n}{k}=\\ ?\\)`, opts:[`\\(\\dfrac{n!}{k!(n-k)!}\\)`,`\\(\\dfrac{n!}{k!}\\)`,`\\(\\dfrac{(n-k)!}{n!}\\)`,`\\(n^k\\)`], correct:0, exp:`Formule du coefficient binomial.`},
 {chapter:'denombrement', q:`Le nombre de permutations de 4 éléments distincts est :`, opts:[`4`,`16`,`24`,`256`], correct:2, exp:`\\(4!=24\\).`},
 {chapter:'denombrement', q:`Relation de Pascal :`, opts:[`\\(\\binom{n+1}{k}=\\binom{n}{k-1}+\\binom{n}{k}\\)`,`\\(\\binom{n+1}{k}=\\binom{n}{k}+\\binom{n}{k+1}\\)`,`\\(\\binom{n}{k}=\\binom{n}{k-1}\\times\\binom{n}{k}\\)`,`\\(\\binom{n+1}{k}=n\\binom{n}{k}\\)`], correct:0, exp:`C'est la relation qui construit le triangle de Pascal.`},
 {chapter:'denombrement', q:`Nombre d'anagrammes du mot "ANA" (3 lettres, A répétée 2 fois) :`, opts:[`6`,`3`,`2`,`1`], correct:1, exp:`\\(3!/2!=3\\) (on divise par les répétitions).`},

 {chapter:'probabilites', q:`Dans un tirage équiprobable, \\(P(A)\\) vaut :`, opts:[`\\(\\mathrm{Card}(A)\\)`,`\\(\\mathrm{Card}(A)/\\mathrm{Card}(\\Omega)\\)`,`\\(\\mathrm{Card}(\\Omega)/\\mathrm{Card}(A)\\)`,`\\(1-\\mathrm{Card}(A)\\)`], correct:1, exp:`Cas favorables sur cas possibles.`},
 {chapter:'probabilites', q:`\\(A\\) et \\(B\\) sont indépendants si :`, opts:[`\\(A\\cap B=\\emptyset\\)`,`\\(P(A\\cap B)=P(A)P(B)\\)`,`\\(P(A\\mid B)=1\\)`,`\\(A\\cup B=\\Omega\\)`], correct:1, exp:`Définition de l'indépendance (différente de l'incompatibilité !).`},
 {chapter:'probabilites', q:`Pour une binomiale \\(\\mathcal B(n,p)\\), \\(E(X)=\\ ?\\)`, opts:[`\\(p\\)`,`\\(np\\)`,`\\(np(1-p)\\)`,`\\(n\\)`], correct:1, exp:`Espérance de la binomiale.`},
 {chapter:'probabilites', q:`\\(\\mathrm{Var}(X)=\\ ?\\)`, opts:[`\\(E(X)^2\\)`,`\\(E(X^2)-E(X)^2\\)`,`\\(E(X^2)+E(X)^2\\)`,`\\(E(X)-E(X^2)\\)`], correct:1, exp:`Formule de König-Huygens (version discrète).`},
 {chapter:'probabilites', q:`Si \\((B_1,\\dots,B_n)\\) partitionne \\(\\Omega\\), \\(P(A)=\\ ?\\)`, opts:[`\\(\\sum_i P(A\\cap B_i)\\)`,`\\(\\sum_i P(B_i)\\)`,`\\(\\max_i P(A\\mid B_i)\\)`,`\\(P(A)/n\\)`], correct:0, exp:`Formule des probabilités totales (équivalent à \\(\\sum P(A|B_i)P(B_i)\\)).`},
 {chapter:'probabilites', q:`\\(\\mathrm{Var}(3X+2)\\) en fonction de \\(\\mathrm{Var}(X)\\) :`, opts:[`\\(3\\mathrm{Var}(X)+2\\)`,`\\(9\\mathrm{Var}(X)\\)`,`\\(3\\mathrm{Var}(X)\\)`,`\\(\\mathrm{Var}(X)+2\\)`], correct:1, exp:`\\(\\mathrm{Var}(aX+b)=a^2\\mathrm{Var}(X)=9\\mathrm{Var}(X)\\).`},

 {chapter:'suites', q:`Si \\(u_n\\le v_n\\le w_n\\) et \\(u_n,w_n\\to\\ell\\), alors :`, opts:[`\\(v_n\\) diverge`,`\\(v_n\\to\\ell\\)`,`\\(v_n\\) est bornée seulement`,`On ne peut rien dire`], correct:1, exp:`Théorème des gendarmes.`},
 {chapter:'suites', q:`Une suite croissante et majorée est :`, opts:[`Divergente`,`Convergente`,`Bornée mais pas forcément convergente`,`Constante`], correct:1, exp:`Théorème de convergence monotone.`},
 {chapter:'suites', q:`\\(u_n\\sim v_n\\) signifie :`, opts:[`\\(u_n-v_n\\to0\\)`,`\\(u_n/v_n\\to1\\)`,`\\(u_n=v_n\\)`,`\\(u_n/v_n\\) bornée`], correct:1, exp:`Définition de l'équivalence asymptotique.`},
 {chapter:'suites', q:`Limite de \\(q^n\\) quand \\(0<q<1\\) :`, opts:[`\\(+\\infty\\)`,`1`,`0`,`q`], correct:2, exp:`Une raison strictement entre 0 et 1 donne une suite géométrique qui tend vers 0.`},
 {chapter:'suites', q:`Deux suites adjacentes :`, opts:[`Divergent toujours`,`Convergent vers la même limite`,`Sont toutes deux croissantes`,`N'ont aucun rapport entre elles`], correct:1, exp:`Définition + théorème des suites adjacentes.`},
 {chapter:'suites', q:`Le théorème de Bolzano-Weierstrass affirme que :`, opts:[`Toute suite converge`,`Toute suite bornée admet une sous-suite convergente`,`Toute suite monotone est bornée`,`Toute suite admet une limite infinie`], correct:1, exp:`C'est l'énoncé exact du théorème.`},

 {chapter:'fonctions', q:`Le domaine de définition de \\(\\sqrt x\\) est :`, opts:[`\\(\\mathbb R\\)`,`\\(\\mathbb R^+\\)`,`\\(\\mathbb R^*\\)`,`\\(]0,1[\\)`], correct:1, exp:`La racine carrée n'est définie que pour les réels positifs ou nuls.`},
 {chapter:'fonctions', q:`\\(\\ln(e^x)=\\ ?\\)`, opts:[`\\(x\\)`,`\\(e^x\\)`,`1`,`\\(e\\)`], correct:0, exp:`\\(\\ln\\) et \\(\\exp\\) sont réciproques l'une de l'autre.`},
 {chapter:'fonctions', q:`\\(\\cos(\\pi/3)=\\ ?\\)`, opts:[`\\(\\sqrt3/2\\)`,`\\(1/2\\)`,`\\(\\sqrt2/2\\)`,`0`], correct:1, exp:`Valeur usuelle à connaître par cœur.`},
 {chapter:'fonctions', q:`La fonction \\(\\tan\\) n'est pas définie en :`, opts:[`\\(0\\)`,`\\(\\pi\\)`,`\\(\\pi/2\\)`,`\\(2\\pi\\)`], correct:2, exp:`\\(\\cos(\\pi/2)=0\\), donc \\(\\tan\\) y explose.`},
 {chapter:'fonctions', q:`\\(e^{a}\\times e^{b}=\\ ?\\)`, opts:[`\\(e^{a+b}\\)`,`\\(e^{ab}\\)`,`\\(e^{a-b}\\)`,`\\(e^a+e^b\\)`], correct:0, exp:`Propriété fondamentale de l'exponentielle.`},
 {chapter:'fonctions', q:`\\(\\sqrt{a^2}=\\ ?\\) pour \\(a\\in\\mathbb R\\) :`, opts:[`\\(a\\)`,`\\(-a\\)`,`\\(|a|\\)`,`\\(a^2\\)`], correct:2, exp:`La racine d'un carré redonne la valeur absolue, pas \\(a\\) lui-même.`},

 {chapter:'integrales', q:`Une primitive de \\(1/x\\) sur \\(]0,+\\infty[\\) est :`, opts:[`\\(x^2/2\\)`,`\\(\\ln x\\)`,`\\(1/x^2\\)`,`\\(e^x\\)`], correct:1, exp:`Primitive usuelle de \\(1/x\\).`},
 {chapter:'integrales', q:`L'intégration par parties s'écrit :`, opts:[`\\(\\int fg'=[fg]-\\int f'g\\)`,`\\(\\int fg'=\\int fg\\)`,`\\(\\int fg'=f'g'\\)`,`\\(\\int fg'=[f'g']-\\int fg\\)`], correct:0, exp:`Formule de l'IPP.`},
 {chapter:'integrales', q:`Une primitive de \\(u'e^u\\) est :`, opts:[`\\(e^u\\)`,`\\(u e^u\\)`,`\\(\\ln(e^u)\\)`,`\\(u'^2e^u/2\\)`], correct:0, exp:`Formule de primitive composée.`},
 {chapter:'integrales', q:`Si \\(F'=f\\) sur \\([a,b]\\), \\(\\int_a^b f(t)dt=\\ ?\\)`, opts:[`\\(F(a)-F(b)\\)`,`\\(F(b)-F(a)\\)`,`\\(F(a)+F(b)\\)`,`\\(F'(b)-F'(a)\\)`], correct:1, exp:`Relation primitive-intégrale (théorème fondamental de l'analyse).`},
 {chapter:'integrales', q:`Pour un changement de variable \\(x=\\varphi(t)\\), on remplace \\(dx\\) par :`, opts:[`\\(dt\\)`,`\\(\\varphi(t)dt\\)`,`\\(\\varphi'(t)dt\\)`,`\\(\\varphi^{-1}(t)dt\\)`], correct:2, exp:`\\(dx=\\varphi'(t)\\,dt\\).`},
 {chapter:'integrales', q:`Primitive de \\(u'/u\\) (avec \\(u\\ne0\\)) :`, opts:[`\\(u^2/2\\)`,`\\(\\ln|u|\\)`,`\\(1/u\\)`,`\\(u\\ln u\\)`], correct:1, exp:`Formule de primitive composée pour \\(u'/u\\).`},
];

/* ---------------------------------------------------------
   EXERCICES (issus des TD, solutions rédigées synthétiquement)
--------------------------------------------------------- */
const EXERCISES = [
{chapter:'logique', diff:2, title:`Récurrence : somme des \\(n\\) premiers entiers`,
 statement:`Montrer par récurrence que pour tout \\(n\\in\\mathbb N\\), \\(\\displaystyle\\sum_{k=0}^n k=\\frac{n(n+1)}{2}\\).`,
 solution:`<b>Initialisation</b> : pour \\(n=0\\), la somme vaut \\(0\\) et \\(\\frac{0\\times1}{2}=0\\). OK.<br>
<b>Hérédité</b> : supposons \\(\\sum_{k=0}^n k=\\frac{n(n+1)}{2}\\) pour un \\(n\\) fixé. Alors
\\[\\sum_{k=0}^{n+1}k=\\sum_{k=0}^n k+(n+1)=\\frac{n(n+1)}{2}+(n+1)=\\frac{(n+1)(n+2)}{2}\\]
ce qui est la formule au rang \\(n+1\\).<br>
<b>Conclusion</b> : par principe de récurrence, la formule est vraie pour tout \\(n\\in\\mathbb N\\).`},

{chapter:'logique', diff:1, title:`Raisonnement par l'absurde : irrationalité de \\(\\sqrt2\\)`,
 statement:`Montrer que \\(\\sqrt2\\) n'est pas un nombre rationnel.`,
 solution:`On suppose par l'absurde que \\(\\sqrt2=\\frac{p}{q}\\) avec \\(p,q\\) entiers, \\(q\\ne0\\), fraction irréductible.<br>
Alors \\(2q^2=p^2\\), donc \\(p^2\\) est pair, donc \\(p\\) est pair : \\(p=2p'\\). On obtient \\(2q^2=4p'^2\\), soit \\(q^2=2p'^2\\), donc \\(q\\) est pair aussi.<br>
Mais alors \\(p\\) et \\(q\\) sont tous deux pairs : contradiction avec "fraction irréductible". Donc \\(\\sqrt2\\) est irrationnel.`},

{chapter:'ensembles', diff:1, title:`Cardinaux et injections/surjections`,
 statement:`Soient \\(E,F\\) de cardinaux finis \\(n\\) et \\(p\\). On suppose qu'il existe une injection de \\(E\\) vers \\(F\\), puis (séparément) une surjection, puis une bijection. Que peut-on en déduire sur \\(n\\) et \\(p\\) dans chaque cas ?`,
 solution:`<b>Injection</b> : chaque élément de \\(E\\) a une image distincte dans \\(F\\), donc \\(F\\) doit "contenir" au moins autant d'éléments : \\(n\\le p\\).<br>
<b>Surjection</b> : tout élément de \\(F\\) est atteint, donc \\(E\\) doit avoir au moins autant d'éléments que \\(F\\) : \\(n\\ge p\\).<br>
<b>Bijection</b> : les deux inégalités, donc \\(n=p\\).`},

{chapter:'ensembles', diff:2, title:`Cardinal de l'ensemble des parties`,
 statement:`Soit \\(E\\) un ensemble fini de cardinal \\(n\\). Proposer une méthode pour déterminer \\(\\mathrm{Card}(\\mathcal P(E))\\).`,
 solution:`Une partie \\(A\\subset E\\) est entièrement déterminée par le choix, pour chacun des \\(n\\) éléments de \\(E\\), de le mettre ou non dans \\(A\\) : 2 choix indépendants par élément.<br>
Il y a donc \\(\\underbrace{2\\times2\\times\\cdots\\times2}_{n}=2^n\\) parties possibles. On peut aussi le voir comme le nombre d'applications de \\(E\\) vers \\(\\{0,1\\}\\) (indicatrice d'appartenance), ce qui redonne \\(2^n\\).`},

{chapter:'denombrement', diff:2, title:`QCM à 5 questions, 6 réponses (extrait examen 2025)`,
 statement:`Un QCM comporte 5 questions, chacune avec 6 réponses possibles (A à F), une seule correcte par question. Un candidat répond en écrivant un mot de 5 lettres parmi A–F (répétitions autorisées).
 <ol><li>Combien de mots réponses possibles ?</li><li>Combien n'ont que des lettres distinctes ?</li><li>Combien ne contiennent qu'une seule réponse correcte ?</li></ol>`,
 solution:`<b>1)</b> Chaque lettre est choisie librement parmi 6, indépendamment pour les 5 positions : \\(6^5=7776\\) mots.<br>
<b>2)</b> Lettres toutes distinctes : c'est un arrangement de 5 lettres parmi 6 (ordre compte, sans répétition) : \\(A_6^5=6\\times5\\times4\\times3\\times2=720\\).<br>
<b>3)</b> On choisit quelle question (parmi 5) a la bonne réponse : 5 choix. Pour cette question, 1 seule lettre possible (la bonne). Pour les 4 autres, il faut une réponse <i>fausse</i> : 5 choix chacune (les 6 lettres moins la bonne). Total : \\(5\\times1\\times5^4=5\\times625=3125\\).`},

{chapter:'denombrement', diff:1, title:`Relation de Pascal par un tirage`,
 statement:`Dans une urne de \\(n\\) boules numérotées, on tire simultanément \\(k\\) boules. En distinguant les tirages qui contiennent la boule n°1 de ceux qui ne la contiennent pas, retrouver la relation \\(\\binom{n}{k}=\\binom{n-1}{k}+\\binom{n-1}{k-1}\\).`,
 solution:`Le nombre total de tirages de \\(k\\) boules parmi \\(n\\) est \\(\\binom{n}{k}\\).<br>
On partitionne ces tirages en deux catégories disjointes : ceux qui <b>ne contiennent pas</b> la boule n°1 (on choisit alors les \\(k\\) boules parmi les \\(n-1\\) restantes : \\(\\binom{n-1}{k}\\> tirages), et ceux qui <b>contiennent</b> la boule n°1 (il reste à choisir les \\(k-1\\) autres parmi les \\(n-1\\) restantes : \\(\\binom{n-1}{k-1}\\) tirages).<br>
Par somme des deux cas disjoints : \\(\\binom{n}{k}=\\binom{n-1}{k}+\\binom{n-1}{k-1}\\).`},

{chapter:'probabilites', diff:2, title:`Main de cartes (jeu de 32)`,
 statement:`Dans un jeu de 32 cartes (dont 4 as), on tire une main de 5 cartes. Déterminer la probabilité que la main contienne exactement un as, puis au moins un as.`,
 solution:`Nombre de mains possibles : \\(\\binom{32}{5}\\).<br>
<b>Exactement un as</b> : choisir 1 as parmi 4, et 4 cartes non-as parmi 28 : \\(\\binom{4}{1}\\binom{28}{4}\\). Probabilité \\(=\\dfrac{\\binom{4}{1}\\binom{28}{4}}{\\binom{32}{5}}\\).<br>
<b>Au moins un as</b> : on passe par l'événement contraire "aucun as" : \\(\\binom{28}{5}\\) mains sans as. Donc
\\[P(\\text{au moins un as})=1-\\dfrac{\\binom{28}{5}}{\\binom{32}{5}}\\]`},

{chapter:'probabilites', diff:2, title:`Le paradoxe de Poincaré (deux dés)`,
 statement:`Au jet de deux dés indiscernables, on peut calculer la probabilité d'obtenir au moins un 6 de deux façons : \\(11/36\\) ou \\(6/21\\). Expliquer les deux calculs et dire lequel est juste.`,
 solution:`<b>Calcul \\(11/36\\)</b> : on modélise l'univers par les 36 couples ordonnés \\((d_1,d_2)\\in\\{1,\\dots,6\\}^2\\), <b>équiprobables</b>. Les couples avec au moins un 6 : les 6 couples \\((6,i)\\), les 6 couples \\((i,6)\\), moins le doublon \\((6,6)\\) compté deux fois : \\(6+6-1=11\\). Probabilité \\(11/36\\).<br>
<b>Calcul \\(6/21\\)</b> : on modélise par les 21 paires <b>non ordonnées</b> \\(\\{i,j\\}\\) (avec répétition), en supposant à tort l'équiprobabilité ; parmi elles 6 contiennent un 6. Mais ces 21 issues ne sont <b>pas équiprobables</b> (un doublon comme \\(\\{6,6\\}\\) a moins de "façons" d'arriver qu'une paire \\(\\{1,6\\}\\)).<br>
Le calcul correct est donc \\(11/36\\) : il faut toujours vérifier que le modèle choisi est bien équiprobable.`},

{chapter:'suites', diff:2, title:`Suite arithmético-géométrique`,
 statement:`Soit \\((u_n)\\) définie par \\(u_0\\in\\mathbb R\\) et \\(u_{n+1}=\\dfrac{u_n+4}{5}\\). Trouver \\(\\ell\\) tel que la suite constante égale à \\(\\ell\\) soit solution, montrer que \\(v_n=u_n-\\ell\\) est géométrique, puis exprimer \\(u_n\\) avec \\(u_0=5\\).`,
 solution:`<b>Point fixe</b> : on résout \\(\\ell=\\dfrac{\\ell+4}{5}\\Rightarrow 5\\ell=\\ell+4\\Rightarrow \\ell=1\\).<br>
<b>Suite \\(v_n=u_n-1\\)</b> : \\(v_{n+1}=u_{n+1}-1=\\dfrac{u_n+4}{5}-1=\\dfrac{u_n-1}{5}=\\dfrac{v_n}{5}\\). Donc \\((v_n)\\) est géométrique de raison \\(1/5\\).<br>
<b>Avec \\(u_0=5\\)</b> : \\(v_0=4\\), donc \\(v_n=4\\times(1/5)^n\\), et \\(u_n=1+4\\times(1/5)^n\\). On a bien \\(u_n\\to1\\) quand \\(n\\to+\\infty\\).`},

{chapter:'suites', diff:3, title:`Série \\(\\sum 1/k!\\) : monotonie et majoration`,
 statement:`Soit \\(u_n=\\displaystyle\\sum_{k=0}^n\\frac1{k!}\\). Étudier sa monotonie, montrer que \\(k!\\ge2^{k-1}\\) pour \\(k\\ge1\\), puis en déduire que \\((u_n)\\) est majorée par 3 et convergente.`,
 solution:`<b>Monotonie</b> : \\(u_{n+1}-u_n=\\dfrac1{(n+1)!}>0\\), donc \\((u_n)\\) est strictement croissante.<br>
<b>Récurrence \\(k!\\ge2^{k-1}\\)</b> : vrai pour \\(k=1\\) (\\(1\\ge1\\)). Si \\(k!\\ge2^{k-1}\\), alors \\((k+1)!=(k+1)k!\\ge2\\times2^{k-1}=2^k\\) car \\(k+1\\ge2\\). Hérédité validée.<br>
<b>Majoration</b> : \\(u_n=1+\\sum_{k=1}^n\\frac1{k!}\\le1+\\sum_{k=1}^n\\frac1{2^{k-1}}=1+2\\left(1-\\frac1{2^n}\\right)<3\\) (somme géométrique de raison \\(1/2\\)).<br>
<b>Conclusion</b> : \\((u_n)\\) est croissante et majorée par 3, donc elle converge, et sa limite \\(\\ell\\) vérifie \\(\\ell\\le3\\) (c'est en fait \\(\\ell=e\\)).`},

{chapter:'integrales', diff:2, title:`Intégration par parties`,
 statement:`Calculer \\(I=\\displaystyle\\int_0^1(2x+3)e^{3x}\\,dx\\) à l'aide d'une IPP.`,
 solution:`On pose \\(f(x)=2x+3\\) (donc \\(f'(x)=2\\)) et \\(g'(x)=e^{3x}\\) (donc \\(g(x)=\\frac13e^{3x}\\)).
\\[I=\\Big[(2x+3)\\tfrac13e^{3x}\\Big]_0^1-\\int_0^1 2\\times\\tfrac13e^{3x}\\,dx
=\\tfrac{5e^3}{3}-1-\\tfrac23\\Big[\\tfrac13e^{3x}\\Big]_0^1\\]
\\[=\\tfrac{5e^3}{3}-1-\\tfrac29(e^3-1)=\\tfrac{15e^3-2e^3}{9}-1+\\tfrac29=\\tfrac{13e^3}{9}-\\tfrac79\\]`},

{chapter:'integrales', diff:1, title:`Primitive de \\(\\ln\\) par IPP`,
 statement:`Calculer \\(K=\\displaystyle\\int_1^e\\ln(x)\\,dx\\).`,
 solution:`On écrit \\(\\ln(x)=1\\times\\ln(x)\\), et on pose \\(f(x)=\\ln x\\) (\\(f'(x)=1/x\\)), \\(g'(x)=1\\) (\\(g(x)=x\\)).
\\[K=\\big[x\\ln x\\big]_1^e-\\int_1^e x\\times\\tfrac1x\\,dx=\\big(e\\times1-1\\times0\\big)-\\int_1^e 1\\,dx=e-(e-1)=1\\]`},

{chapter:'integrales', diff:2, title:`Changement de variable`,
 statement:`Calculer \\(I=\\displaystyle\\int_0^{1/2}\\dfrac{4x^2}{(2x+1)^2}\\,dx\\) en posant \\(t=2x+1\\).`,
 solution:`On a \\(t=2x+1\\Rightarrow x=\\dfrac{t-1}2\\), \\(dx=\\dfrac{dt}2\\). Bornes : \\(x=0\\Rightarrow t=1\\), \\(x=\\frac12\\Rightarrow t=2\\).
\\[I=\\int_1^2\\frac{4\\left(\\frac{t-1}2\\right)^2}{t^2}\\cdot\\frac{dt}2=\\int_1^2\\frac{(t-1)^2}{t^2}\\,dt=\\int_1^2\\left(1-\\frac2t+\\frac1{t^2}\\right)dt\\]
\\[=\\Big[t-2\\ln t-\\tfrac1t\\Big]_1^2=(2-2\\ln2-\\tfrac12)-(1-0-1)=\\tfrac32-2\\ln2\\]`},

{chapter:'fonctions', diff:1, title:`Domaines et composées`,
 statement:`Déterminer le domaine de définition de \\(h(x)=\\ln\\big(\\cos^2(\\sqrt{2x^4+1})\\big)\\) (on admet que l'argument du logarithme peut s'annuler, à exclure du domaine).`,
 solution:`\\(\\sqrt{2x^4+1}\\) est définie pour tout \\(x\\in\\mathbb R\\) car \\(2x^4+1>0\\) toujours.<br>
\\(\\cos^2(u)\\ge0\\) toujours, mais \\(\\ln\\) exige un argument <b>strictement positif</b> : il faut exclure les \\(x\\) tels que \\(\\cos(\\sqrt{2x^4+1})=0\\), c'est-à-dire \\(\\sqrt{2x^4+1}=\\frac\\pi2+k\\pi\\) pour un entier \\(k\\ge0\\).<br>
Le domaine est donc \\(\\mathbb R\\) privé de ces valeurs isolées de \\(x\\).`},

{chapter:'fonctions', diff:1, title:`Dérivée de arctan via tan`,
 statement:`Calculer la dérivée de \\(\\tan\\) sur son domaine, puis en déduire que \\(\\arctan'(y)=\\dfrac1{1+y^2}\\).`,
 solution:`\\(\\tan=\\sin/\\cos\\) donc \\(\\tan'(x)=\\dfrac{\\cos^2x+\\sin^2x}{\\cos^2x}=\\dfrac1{\\cos^2x}=1+\\tan^2x\\).<br>
\\(\\arctan\\) est la réciproque de \\(\\tan\\) : si \\(y=\\tan(x)\\) alors \\(x=\\arctan(y)\\), et par dérivation de la réciproque,
\\[\\arctan'(y)=\\frac1{\\tan'(x)}=\\frac1{1+\\tan^2x}=\\frac1{1+y^2}\\]`},
];

/* ---------------------------------------------------------
   STATE
--------------------------------------------------------- */
const state = {
  view: 'accueil',
  xp: 0,
  flash: {chapter:'all', idx:0, flipped:false, order:[]},
  quiz: {chapter:'all', idx:0, score:0, order:[], answered:false},
  memoTarget:null,
};

function loadXP(){
  try{ const v = localStorage.getItem('epita_xp'); state.xp = v? parseInt(v,10):0; }catch(e){ state.xp = 0; }
}
function saveXP(){
  try{ localStorage.setItem('epita_xp', String(state.xp)); }catch(e){}
  document.getElementById('xp-count').textContent = state.xp;
}
function addXP(n){
  if(n<=0) return;
  state.xp += n; saveXP();
  const badge = document.querySelector('.nav-xp');
  if(badge){ badge.classList.remove('pop'); void badge.offsetWidth; badge.classList.add('pop'); }
}

/* ---------------------------------------------------------
   ROUTER
--------------------------------------------------------- */
function goTo(view, param){
  state.view = view;
  if(view==='memo' && param) state.memoTarget = param;
  if(view==='cours' && param) state.courseTarget = param;
  document.querySelectorAll('.nav-btn').forEach(b=>b.classList.toggle('active', b.dataset.view===view));
  render();
  window.scrollTo({top:0,behavior:'smooth'});
}

function render(){
  const root = document.getElementById('view-root');
  root.classList.remove('fade-in'); void root.offsetWidth; root.classList.add('fade-in');
  switch(state.view){
    case 'accueil': root.innerHTML = renderAccueil(); break;
    case 'cours': root.innerHTML = renderCours(); break;
    case 'memo': root.innerHTML = renderMemo(); break;
    case 'flashcards': root.innerHTML = renderFlashcards(); attachFlashcardEvents(); break;
    case 'quiz': root.innerHTML = renderQuiz(); break;
    case 'exercices': root.innerHTML = renderExercices(); break;
  }
  renderMath(root);
}

function renderMath(root){
  if(window.renderMathInElement){
    renderMathInElement(root, {
      delimiters:[
        {left:'\\[', right:'\\]', display:true},
        {left:'\\(', right:'\\)', display:false},
      ],
      throwOnError:false,
    });
  }
}

/* ---------------------------------------------------------
   ACCUEIL
--------------------------------------------------------- */
function renderAccueil(){
  const totalCards = Object.values(COURS).reduce((s,a)=>s+a.length,0);
  return `
  <div class="hero">
    <h1>📐 Révisions S1 — Mathématiques EPITA</h1>
    <p class="subtitle">Logique, Ensembles, Dénombrement, Probabilités, Suites, Fonctions usuelles, Primitives &amp; Intégrales</p>
    <div class="stat-row">
      <div class="stat-tile"><div class="num">${CHAPTERS.length}</div><div class="lbl">Chapitres</div></div>
      <div class="stat-tile"><div class="num">${totalCards}</div><div class="lbl">Fiches de cours</div></div>
      <div class="stat-tile"><div class="num">${FLASHCARDS.length}</div><div class="lbl">Flashcards</div></div>
      <div class="stat-tile"><div class="num">${QUIZ.length}</div><div class="lbl">Questions quiz</div></div>
      <div class="stat-tile"><div class="num">${EXERCISES.length}</div><div class="lbl">Exercices corrigés</div></div>
    </div>
  </div>
  <div class="tile-grid">
    <div class="tile" onclick="goTo('cours')" style="border-left-color:var(--c-logique)"><div class="tile-icon">📘</div><h3>Cours</h3><p>Toutes les notions, par chapitre, avec exemples et schémas.</p></div>
    <div class="tile" onclick="goTo('memo')" style="border-left-color:var(--c-denombrement)"><div class="tile-icon">📝</div><h3>Fiche mémo</h3><p>Le condensé ultra-rapide à relire juste avant l'examen.</p></div>
    <div class="tile" onclick="goTo('flashcards')" style="border-left-color:var(--c-probabilites)"><div class="tile-icon">🃏</div><h3>Flashcards</h3><p>Teste ta mémoire, carte par carte, avec un suivi de progression.</p></div>
    <div class="tile" onclick="goTo('quiz')" style="border-left-color:var(--c-suites)"><div class="tile-icon">❓</div><h3>Quiz</h3><p>QCM chronométrables mentalement, note finale sur 20.</p></div>
    <div class="tile" onclick="goTo('exercices')" style="border-left-color:var(--c-integrales)"><div class="tile-icon">✏️</div><h3>Exercices</h3><p>Vrais exercices de TD, avec correction détaillée à révéler.</p></div>
  </div>
  <footer>Bon courage pour le concours Advance et pour vos examens S1 💪</footer>
  `;
}

/* ---------------------------------------------------------
   COURS
--------------------------------------------------------- */
function renderCours(){
  const target = state.courseTarget || CHAPTERS[0].key;
  let html = `<h1>📘 Cours</h1><p class="subtitle">Sélectionnez un chapitre.</p>`;
  html += `<div class="chip-row">`;
  CHAPTERS.forEach(c=>{
    html += `<div class="chip ${c.key===target?'active':''}" style="--chip-color:${c.color}" onclick="state.courseTarget='${c.key}';render()">${c.icon} ${c.name}</div>`;
  });
  html += `</div>`;
  const cards = COURS[target] || [];
  cards.forEach(card=>{
    if(card.type==='diagram'){
      html += `<div class="card type-def"><span class="tag">schéma</span><h3>${card.title}</h3>
      <div class="diagram-box">${buildCurveSVG(card.fn, card.domain)}</div>
      <p>${card.body}</p></div>`;
    } else {
      html += `<div class="card type-${card.type}"><span class="tag">${labelType(card.type)}</span><h3>${card.title}</h3><p>${card.body}</p></div>`;
    }
  });
  return html;
}
function labelType(t){
  return {def:'définition', formula:'formule', method:'méthode', remark:'remarque'}[t]||t;
}

/* ---------------------------------------------------------
   MEMO
--------------------------------------------------------- */
function renderMemo(){
  let html = `<h1>📝 Fiche mémo</h1><p class="subtitle">Le condensé, chapitre par chapitre — à relire juste avant l'épreuve.</p>`;
  CHAPTERS.forEach(c=>{
    html += `<div class="memo-group">
      <h2 style="border-left:4px solid ${c.color};padding-left:10px">${c.icon} ${c.name}
        <span class="memo-link" onclick="goTo('cours','${c.key}')">voir le cours →</span>
      </h2>
      <div class="memo-list">`;
    (MEMO[c.key]||[]).forEach(item=>{
      html += `<div class="memo-item">${item}</div>`;
    });
    html += `</div></div>`;
  });
  return html;
}

/* ---------------------------------------------------------
   FLASHCARDS
--------------------------------------------------------- */
function setFlashChapter(ch){
  state.flash.chapter = ch;
  const pool = FLASHCARDS.map((_,i)=>i).filter(i=> ch==='all' || FLASHCARDS[i].chapter===ch);
  state.flash.order = pool;
  state.flash.idx = 0;
  state.flash.flipped = false;
  render();
}
function renderFlashcards(){
  if(state.flash.order.length===0){ setFlashChapter('all'); }
  const order = state.flash.order;
  const i = order[state.flash.idx];
  const card = FLASHCARDS[i];
  const ch = chapByKey[card.chapter];
  let html = `<h1>🃏 Flashcards</h1><p class="subtitle">Clique sur la carte pour la retourner.</p>`;
  html += `<div class="flash-controls">
    <select id="flash-chapter-select" onchange="setFlashChapter(this.value)">
      <option value="all" ${state.flash.chapter==='all'?'selected':''}>Tous les chapitres</option>
      ${CHAPTERS.map(c=>`<option value="${c.key}" ${state.flash.chapter===c.key?'selected':''}>${c.icon} ${c.name}</option>`).join('')}
    </select>
    <button class="btn" onclick="shuffleFlash()">🔀 Mélanger</button>
    <span style="color:var(--text-dim)">${state.flash.idx+1} / ${order.length}</span>
  </div>`;
  html += `<div class="flash-stage">
    <div class="flashcard ${state.flash.flipped?'flipped':''}" id="flashcard" onclick="flipFlash()">
      <div class="flashcard-inner">
        <div class="flashcard-face front" style="border-left:4px solid ${ch.color}"><span class="face-icon">❓ question</span>${card.front}</div>
        <div class="flashcard-face back" style="border-left:4px solid ${ch.color}"><span class="face-icon">💡 réponse</span>${card.back}</div>
      </div>
    </div>
  </div>`;
  html += `<div class="flash-nav">
    <button class="btn" onclick="prevFlash()">← Précédent</button>
    <button class="btn bad" onclick="markFlash(false)">😕 Je ne savais pas</button>
    <button class="btn good" onclick="markFlash(true)">😄 Je savais !</button>
    <button class="btn" onclick="nextFlash()">Suivant →</button>
  </div>`;
  return html;
}
function attachFlashcardEvents(){}
function flipFlash(){
  // Toggle the class directly on the existing element so the CSS 3D
  // flip transition actually animates (a full re-render would recreate
  // the node already in its final state, skipping the animation).
  state.flash.flipped = !state.flash.flipped;
  const el = document.getElementById('flashcard');
  if(el){ el.classList.toggle('flipped', state.flash.flipped); }
  else { render(); }
}
function nextFlash(){
  state.flash.idx = (state.flash.idx+1) % state.flash.order.length;
  state.flash.flipped = false; render();
}
function prevFlash(){
  state.flash.idx = (state.flash.idx-1+state.flash.order.length) % state.flash.order.length;
  state.flash.flipped = false; render();
}
function markFlash(knew){
  addXP(knew?3:1);
  nextFlash();
}
function shuffleFlash(){
  for(let a=state.flash.order.length-1;a>0;a--){
    const b = Math.floor(Math.random()*(a+1));
    [state.flash.order[a],state.flash.order[b]]=[state.flash.order[b],state.flash.order[a]];
  }
  state.flash.idx=0; state.flash.flipped=false; render();
}

/* ---------------------------------------------------------
   QUIZ
--------------------------------------------------------- */
function setQuizChapter(ch){
  state.quiz.chapter = ch;
  const pool = QUIZ.map((_,i)=>i).filter(i=> ch==='all' || QUIZ[i].chapter===ch);
  for(let a=pool.length-1;a>0;a--){ const b=Math.floor(Math.random()*(a+1)); [pool[a],pool[b]]=[pool[b],pool[a]]; }
  state.quiz.order = pool;
  state.quiz.idx = 0;
  state.quiz.score = 0;
  state.quiz.answered = false;
  render();
}
function renderQuiz(){
  if(state.quiz.order.length===0){ setQuizChapter('all'); }
  const order = state.quiz.order;
  if(state.quiz.idx >= order.length){
    const pct = order.length? state.quiz.score/order.length : 0;
    const grade = (pct*20).toFixed(1);
    addXP(0); // just refresh display
    return `<h1>❓ Quiz</h1>
    <div class="quiz-score">
      <p>Résultat sur ${order.length} questions :</p>
      <div class="grade">${grade} / 20</div>
      <p>${state.quiz.score} bonne(s) réponse(s)</p>
      <button class="btn primary" onclick="setQuizChapter(state.quiz.chapter)">🔁 Recommencer</button>
      <button class="btn" onclick="goTo('quiz')" style="margin-left:8px">Changer de chapitre</button>
    </div>`;
  }
  const qidx = order[state.quiz.idx];
  const Q = QUIZ[qidx];
  const ch = chapByKey[Q.chapter];
  let html = `<h1>❓ Quiz</h1>`;
  if(state.quiz.idx===0 && !state.quiz.answered){
    html += `<div class="flash-controls">
    <select id="quiz-chapter-select" onchange="setQuizChapter(this.value)">
      <option value="all" ${state.quiz.chapter==='all'?'selected':''}>Tous les chapitres</option>
      ${CHAPTERS.map(c=>`<option value="${c.key}" ${state.quiz.chapter===c.key?'selected':''}>${c.icon} ${c.name}</option>`).join('')}
    </select></div>`;
  }
  html += `<div class="quiz-box">
    <div class="quiz-progress">Question ${state.quiz.idx+1} / ${order.length} · Score: ${state.quiz.score} · <span style="color:${ch.color}">${ch.icon} ${ch.name}</span></div>
    <div class="quiz-question">${Q.q}</div>
    <div class="quiz-options" id="quiz-options">`;
  Q.opts.forEach((opt,i)=>{
    html += `<div class="quiz-opt" data-i="${i}" onclick="answerQuiz(${i})">${opt}</div>`;
  });
  html += `</div>`;
  if(state.quiz.answered){
    html += `<div class="quiz-explain">${state.quiz.lastCorrect? '✅ Bonne réponse !':'❌ Pas tout à fait.'} ${Q.exp}</div>
    <div style="margin-top:16px;text-align:center"><button class="btn primary" onclick="nextQuiz()">Question suivante →</button></div>`;
  }
  html += `</div>`;
  return html;
}
function answerQuiz(i){
  if(state.quiz.answered) return;
  const qidx = state.quiz.order[state.quiz.idx];
  const Q = QUIZ[qidx];
  state.quiz.answered = true;
  state.quiz.lastCorrect = (i===Q.correct);
  if(state.quiz.lastCorrect){ state.quiz.score++; addXP(2); } else { addXP(0); }
  render();
  document.querySelectorAll('.quiz-opt').forEach(el=>{
    const idx = parseInt(el.dataset.i,10);
    if(idx===Q.correct) el.classList.add('correct');
    else if(idx===i) el.classList.add('incorrect');
  });
}
function nextQuiz(){
  state.quiz.idx++;
  state.quiz.answered = false;
  render();
}

/* ---------------------------------------------------------
   EXERCICES
--------------------------------------------------------- */
function renderExercices(){
  const target = state.exoTarget || 'all';
  let html = `<h1>✏️ Exercices</h1><p class="subtitle">Exercices tirés des TD, avec correction à révéler.</p>`;
  html += `<div class="chip-row">
    <div class="chip ${target==='all'?'active':''}" onclick="state.exoTarget='all';render()">Tous</div>`;
  CHAPTERS.forEach(c=>{
    html += `<div class="chip ${target===c.key?'active':''}" style="--chip-color:${c.color}" onclick="state.exoTarget='${c.key}';render()">${c.icon} ${c.name}</div>`;
  });
  html += `</div>`;
  const diffLabel = {1:'Facile',2:'Moyen',3:'Difficile'};
  EXERCISES.filter(e=> target==='all' || e.chapter===target).forEach((ex,i)=>{
    const ch = chapByKey[ex.chapter];
    const uid = `exo-${ex.chapter}-${i}`;
    html += `<div class="exo-card" style="border-left:4px solid ${ch.color}">
      <div class="exo-head">
        <h3 style="margin:0">${ex.title}</h3>
        <span class="diff diff-${ex.diff}">${diffLabel[ex.diff]}</span>
      </div>
      <p style="color:var(--text)">${ex.statement}</p>
      <div class="exo-toggle"><button class="btn" onclick="toggleSolution('${uid}')">Afficher la correction</button></div>
      <div class="exo-solution" id="${uid}">${ex.solution}</div>
    </div>`;
  });
  return html;
}
function toggleSolution(id){
  const el = document.getElementById(id);
  const shown = el.classList.toggle('show');
  if(shown){ addXP(2); renderMath(el); }
}

/* ---------------------------------------------------------
   SVG CURVE GENERATION (fonctions usuelles)
--------------------------------------------------------- */
function arrowDefs(prefix, color){
  return `<defs><marker id="${prefix}-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
    <path d="M0,0 L6,3 L0,6 Z" fill="${color}"/></marker></defs>`;
}
function sampleCurve(f, xMin, xMax, box, n=240){
  const {w,h,pad} = box;
  const xScale = (w-2*pad)/(xMax-xMin);
  let pts=[];
  for(let i=0;i<=n;i++){
    const x = xMin + (xMax-xMin)*i/n;
    const y = f(x);
    pts.push([x,y]);
  }
  // find y range among finite values
  const finite = pts.filter(p=>isFinite(p[1]) && Math.abs(p[1])<1e4);
  let yMin = Math.min(...finite.map(p=>p[1]));
  let yMax = Math.max(...finite.map(p=>p[1]));
  if(yMin===yMax){ yMin-=1; yMax+=1; }
  const yPad = (yMax-yMin)*0.12;
  yMin-=yPad; yMax+=yPad;
  const yScale = (h-2*pad)/(yMax-yMin);
  const toPx = (x,y)=>[pad+(x-xMin)*xScale, h-pad-(y-yMin)*yScale];
  return {pts, toPx, xMin, xMax, yMin, yMax};
}
function axesSVG(box, toPx, xMin, xMax, yMin, yMax, color='#555b6e'){
  const {w,h} = box;
  let s = '';
  if(yMin<0 && yMax>0){
    const [x0,y0] = toPx(xMin,0); const [x1,y1]=toPx(xMax,0);
    s += `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="${color}" stroke-width="1"/>`;
  }
  if(xMin<0 && xMax>0){
    const [x0,y0] = toPx(0,yMin); const [x1,y1]=toPx(0,yMax);
    s += `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="${color}" stroke-width="1"/>`;
  }
  return s;
}
function pathFromPoints(ptsPx, breakOnJump=60){
  let d = '';
  let started=false;
  for(let i=0;i<ptsPx.length;i++){
    const [x,y] = ptsPx[i];
    if(!isFinite(x) || !isFinite(y)){ started=false; continue; }
    if(i>0 && started){
      const prev = ptsPx[i-1];
      if(Math.abs(y-prev[1])>breakOnJump){ started=false; }
    }
    if(!started){ d += `M${x.toFixed(1)},${y.toFixed(1)} `; started=true; }
    else { d += `L${x.toFixed(1)},${y.toFixed(1)} `; }
  }
  return d;
}

const CURVE_DEFS = {
  abs:   {f: x=>Math.abs(x), color:'var(--c-fonctions)'},
  square:{f: x=>x*x, color:'var(--c-fonctions)'},
  sqrt:  {f: x=> x<0? NaN: Math.sqrt(x), color:'var(--c-fonctions)'},
  inv:   {f: x=> Math.abs(x)<0.12? NaN: 1/x, color:'var(--c-fonctions)'},
  exp:   {f: x=> Math.exp(x), color:'var(--c-fonctions)'},
  ln:    {f: x=> x<=0? NaN: Math.log(x), color:'var(--c-fonctions)'},
  tan:   {f: x=> Math.abs(Math.cos(x))<0.05? NaN: Math.tan(x), color:'var(--c-fonctions)'},
};

function buildCurveSVG(key, domain){
  const box = {w:420,h:260,pad:30};
  if(key==='cossin'){
    return buildCosSinSVG(domain, box);
  }
  const def = CURVE_DEFS[key];
  const {pts, toPx, xMin, xMax, yMin, yMax} = sampleCurve(def.f, domain[0], domain[1], box, 300);
  const ptsPx = pts.map(([x,y])=> isFinite(y)&&Math.abs(y)<1e4 ? toPx(x,y) : [NaN,NaN]);
  const d = pathFromPoints(ptsPx, box.h*0.9);
  const axes = axesSVG(box, toPx, xMin, xMax, yMin, yMax);
  return `<svg viewBox="0 0 ${box.w} ${box.h}" xmlns="http://www.w3.org/2000/svg">
    ${axes}
    <path d="${d}" fill="none" stroke="${def.color}" stroke-width="2.5"/>
  </svg>`;
}

function buildCosSinSVG(domain, box){
  const {pts:ptsC, toPx, xMin, xMax, yMin, yMax} = sampleCurve(Math.cos, domain[0], domain[1], box, 300);
  const ptsS = ptsC.map(([x])=>[x, Math.sin(x)]);
  const dC = pathFromPoints(ptsC.map(([x,y])=>toPx(x,y)));
  const dS = pathFromPoints(ptsS.map(([x,y])=>toPx(x,y)));
  const axes = axesSVG(box, toPx, xMin, xMax, yMin, yMax);
  return `<svg viewBox="0 0 ${box.w} ${box.h}" xmlns="http://www.w3.org/2000/svg">
    ${axes}
    <path d="${dC}" fill="none" stroke="var(--c-fonctions)" stroke-width="2.5"/>
    <path d="${dS}" fill="none" stroke="var(--c-integrales)" stroke-width="2.5" stroke-dasharray="0"/>
    <text x="${box.w-70}" y="20" fill="var(--c-fonctions)" font-size="13">cos(x)</text>
    <text x="${box.w-70}" y="38" fill="var(--c-integrales)" font-size="13">sin(x)</text>
  </svg>`;
}

/* ---------------------------------------------------------
   INIT
--------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', ()=>{
  loadXP(); saveXP();
  goTo('accueil');
});

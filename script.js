
const data = [
  ["Trigonométrie", "Identités : cos²x + sin²x = 1 ; tan x = sin x/cos x ; 1+tan²x=1/cos²x.\nAddition : cos(a+b)=cos a cos b−sin a sin b ; sin(a+b)=sin a cos b+cos a sin b.\nDuplication : cos 2x=cos²x−sin²x ; sin 2x=2 sin x cos x.\nÉquations : cos u=cos v ⇔ u=±v+2kπ ; sin u=sin v ⇔ u=v+2kπ ou u=π−v+2kπ ; tan u=tan v ⇔ u=v+kπ."],

  ["Nombres complexes", "Formes : z=a+ib ; z=r(cos θ+i sin θ)=re^(iθ).\nConjugué : z̄=a−ib ; module : |z|=√(a²+b²) ; zz̄=|z|².\nEuler : e^(iθ)=cos θ+i sin θ.\nMoivre : (cos θ+i sin θ)^n=cos(nθ)+i sin(nθ).\nÉquation az²+bz+c=0 : Δ=b²−4ac."],

  ["Calcul de limites", "Formes indéterminées : ∞−∞ ; 0×∞ ; ∞/∞ ; 0/0.\nlim(x→0) sin x/x=1 ; lim(x→0) tan x/x=1 ; lim(x→0)(1−cos x)/x²=1/2.\nÉtudier les termes dominants des polynômes et fractions rationnelles.\nAsymptotes : verticale, horizontale et oblique."],

  ["Continuité et bijection", "Continuité en x₀ : lim(x→x₀)f(x)=f(x₀).\nToute fonction dérivable en un point y est continue en ce point.\nUne fonction continue et strictement monotone sur I réalise une bijection de I sur f(I).\nSous ces conditions, f(x)=k admet une unique solution si k appartient à f(I)."],

  ["Dérivation", "f′(x₀)=lim(h→0)[f(x₀+h)−f(x₀)]/h.\n(xⁿ)′=nxⁿ⁻¹ ; (1/x)′=−1/x² ; (√x)′=1/(2√x).\n(sin x)′=cos x ; (cos x)′=−sin x ; (ln x)′=1/x ; (eˣ)′=eˣ.\n(uv)′=u′v+uv′ ; (u/v)′=(u′v−uv′)/v².\nLe signe de f′ donne le sens de variation."],

  ["Primitives", "F est une primitive de f si F′=f.\n∫xⁿdx=xⁿ⁺¹/(n+1)+C (n≠−1).\n∫1/x dx=ln|x|+C ; ∫cos x dx=sin x+C ; ∫sin x dx=−cos x+C ; ∫eˣdx=eˣ+C.\n∫u′/u dx=ln|u|+C ; ∫u′eᵘdx=eᵘ+C."],

  ["Fonction logarithme népérien", "Domaine : x>0 ; ln(1)=0 ; ln(e)=1.\nln(ab)=ln a+ln b ; ln(a/b)=ln a−ln b ; ln(aʳ)=r ln a.\nln(eˣ)=x ; e^(ln x)=x.\n(ln x)′=1/x ; (ln u)′=u′/u lorsque u>0.\nlim(x→0⁺)ln x=−∞ ; lim(x→+∞)ln x=+∞."],

  ["Fonction exponentielle", "e⁰=1 ; e¹=e ; eˣ>0.\ne^(a+b)=eᵃeᵇ ; e^(a−b)=eᵃ/eᵇ ; e^(−a)=1/eᵃ.\n(eˣ)′=eˣ ; (eᵘ)′=u′eᵘ.\nlim(x→−∞)eˣ=0 ; lim(x→+∞)eˣ=+∞."],

  ["Calcul intégral", "Si F′=f, alors ∫ₐᵇf(x)dx=F(b)−F(a).\nSi g(x)=∫ₐˣf(t)dt, alors g′(x)=f(x).\nChasles : ∫ₐᵇf=∫ₐᶜf+∫ᶜᵇf.\nIntégration par parties : ∫ₐᵇu′v=[uv]ₐᵇ−∫ₐᵇuv′.\nVolume de révolution : V=π∫ₐᵇ[f(x)]²dx."],

  ["Équations différentielles", "Au programme : y′=ay, solutions y=ke^(ax).\nAu programme : y″+ω²y=0, solutions y=A cos(ωx)+B sin(ωx).\nLe document classe ay″+by′+cy=0 dans la partie « hors programme »."],

  ["Suites numériques", "Croissante si uₙ₊₁≥uₙ ; décroissante si uₙ₊₁≤uₙ.\nArithmétique : uₙ=u₀+nr ; somme = (nombre de termes)(premier+dernier)/2.\nGéométrique : uₙ=u₀qⁿ ; 1+q+…+qⁿ=(1−qⁿ⁺¹)/(1−q), q≠1.\nRécurrence : initialisation, hérédité, conclusion.\nToute suite croissante majorée ou décroissante minorée converge."],

  ["Courbes paramétrées du plan", "x(t)=f(t), y(t)=g(t).\nÉliminer t si possible pour obtenir une équation cartésienne.\nÉtudier périodicité, symétries, x′(t), y′(t) et tableau conjoint.\nTangente si x′(t₀)≠0 : y=[y′(t₀)/x′(t₀)](x−x(t₀))+y(t₀).\nSi x′=0 et y′≠0 : tangente verticale ; si y′=0 et x′≠0 : horizontale."],

  ["Dénombrement", "p-listes (ordre et répétition) : nᵖ.\np-arrangements (ordre, sans répétition) : Aₙᵖ=n!/(n−p)!.\np-combinaisons (sans ordre ni répétition) : Cₙᵖ=n!/[p!(n−p)!].\nTirage successif avec remise : liste ; sans remise : arrangement ; simultané : combinaison.\nMultiplier pour « et », additionner pour « ou »."],

  ["Probabilités", "0≤P(A)≤1 ; P(Ω)=1 ; P(∅)=0 ; P(Ā)=1−P(A).\nÉquiprobabilité : P(A)=Card(A)/Card(Ω).\nP_A(B)=P(A∩B)/P(A), si P(A)>0.\nIndépendance : P(A∩B)=P(A)P(B).\nE(X)=Σxᵢpᵢ ; V(X)=E(X²)−[E(X)]² ; σ(X)=√V(X).\nBinomiale : P(X=k)=Cₙᵏpᵏ(1−p)ⁿ⁻ᵏ ; E=np ; V=np(1−p)."],

  ["Statistiques à deux variables", "Série double : couples (xᵢ;yᵢ).\nPoint moyen G(x̄;ȳ), où x̄=Σxᵢ/n et ȳ=Σyᵢ/n.\nAjustement affine : y=mx+p.\nMéthode de Mayer : deux sous-nuages, deux points moyens, droite qui les relie.\nInterpolation et extrapolation utilisent l’équation d’ajustement."],

  ["Géométrie dans l’espace", "Relation de Chasles : AB⃗+BC⃗=AC⃗.\nColinéarité : v⃗=k u⃗. Trois points non alignés définissent un plan.\nProduit scalaire : u⃗·v⃗=‖u⃗‖‖v⃗‖cos(u⃗,v⃗) ; orthogonalité ⇔ produit scalaire nul.\nDistance AB=√[(xB−xA)²+(yB−yA)²+(zB−zA)²].\nProduit vectoriel : v⃗∧u⃗=−u⃗∧v⃗. Aire du triangle = ‖AB⃗∧AC⃗‖/2.\nLe document donne aussi les formules de distances et de volumes."]
];

// Emojis des 16 chapitres
const emojis = [
  "📐", "🔢", "♾️", "🔗",
  "📈", "∫", "🧮", "⚡",
  "∫", "✏️", "🔁", "🎨",
  "🎲", "🎯", "📊", "🧊"
];

// Éléments de la page
const grid = document.getElementById('chapitres');
const home = document.getElementById('accueil');
const page = document.getElementById('page');
const content = document.getElementById('contenu');
const title = document.getElementById('titre');
const search = document.getElementById('recherche');

// Création des cartes de chapitres
function card(i) {
  const b = document.createElement('button');
  b.className = 'carte';

  const emoji = document.createElement('span');
  emoji.className = 'num';
  emoji.textContent = emojis[i];

  const nom = document.createElement('span');
  nom.textContent = data[i][0];

  b.append(emoji, nom);
  b.onclick = () => openChapter(i);

  return b;
}

// Ouverture d'un chapitre
function openChapter(i) {
  title.textContent = emojis[i] + ' ' + data[i][0];

  content.innerHTML = '';

  const a = document.createElement('article');
  a.className = 'formule';

  const h = document.createElement('h3');
  h.textContent = emojis[i] + ' ' + data[i][0];

  const p = document.createElement('p');
  p.textContent = data[i][1];

  a.append(h, p);
  content.append(a);

  home.hidden = true;
  page.hidden = false;
  search.value = '';

  window.scrollTo(0, 0);
}

// Affichage des 16 chapitres
data.forEach((x, i) => {
  grid.append(card(i));
});

// Bouton retour
document.getElementById('retour').onclick = () => {
  page.hidden = true;
  home.hidden = false;
  search.value = '';

  window.scrollTo(0, 0);
};

// Recherche de notions et formules
search.addEventListener('input', () => {
  const q = search.value.trim().toLocaleLowerCase('fr');

  grid.innerHTML = '';

  if (!q) {
    data.forEach((x, i) => grid.append(card(i)));
    return;
  }

  data.forEach((x, i) => {
    if ((x[0] + ' ' + x[1]).toLocaleLowerCase('fr').includes(q)) {
      grid.append(card(i));
    }
  });

  home.hidden = false;
  page.hidden = true;
});

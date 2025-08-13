// Funções para fator de atrito Darcy–Weisbach

// Laminar: f = 64/Re
export function fLaminar(Re) {
  return 64 / Re;
}

// Swamee–Jain (turbulento): 1/sqrt(f) = -4 log10( (eps/D)/3.7 + 5.74/Re^0.9 )
export function fSwameeJain(epsOverD, Re) {
  const term = (epsOverD / 3.7) + (5.74 / Math.pow(Re, 0.9));
  const invSqrtF = -4.0 * Math.log10(term);
  const f = 1 / (invSqrtF * invSqrtF);
  return f;
}

// Haaland (alternativa): 1/sqrt(f) = -1.8 log10( (eps/D/3.7)^1.11 + 6.9/Re )
export function fHaaland(epsOverD, Re) {
  const term = Math.pow(epsOverD / 3.7, 1.11) + (6.9 / Re);
  const invSqrtF = -1.8 * Math.log10(term);
  const f = 1 / (invSqrtF * invSqrtF);
  return f;
}

// Escolha automática (laminar vs turbulento/transição)
export function frictionFactor(epsOverD, Re, method = 'sj') {
  if (Re <= 0) return 0;
  if (Re < 2300) return fLaminar(Re);
  return method === 'haaland' ? fHaaland(epsOverD, Re) : fSwameeJain(epsOverD, Re);
}

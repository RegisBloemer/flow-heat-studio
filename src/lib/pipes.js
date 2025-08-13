import { frictionFactor } from './friction.js';
import { WATER_20C } from './fluids.js';

export function area(D) {
  return Math.PI * (D*D) / 4;
}

export function velocity(Q, D) {
  const A = area(D);
  return Q / A;
}

export function reynolds(Q, D, rho = WATER_20C.rho, mu = WATER_20C.mu) {
  const V = velocity(Q, D);
  return (rho * V * D) / mu;
}

// Head loss Darcy–Weisbach + perdas menores K (K * V^2/2g)
export function headLoss(Q, L, D, eps, Kminor = 0, fluid = WATER_20C, method='sj') {
  const { rho, mu, g } = fluid;
  const A = area(D);
  const V = Math.abs(Q) / A; // magnitude
  const Re = (rho * V * D) / mu;
  const epsOverD = eps / D;

  let f = frictionFactor(epsOverD, Math.max(Re, 1), method);
  // termo cinético
  const V2_2g = (V*V) / (2*g);
  const hf_major = f * (L / D) * V2_2g;
  const hf_minor = Kminor * V2_2g;
  return hf_major + hf_minor; // em metros de coluna de fluido
}

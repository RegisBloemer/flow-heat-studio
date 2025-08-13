import { headLoss, reynolds } from './pipes.js';
import { WATER_20C } from './fluids.js';

// Bomba: H(Q) = a - b * Q^2   (Q em m^3/s, H em m)
export function pumpHead(Q, a, b) {
  return a - b * Q * Q;
}

// Curva do sistema: H_sys(Q) = H_static + h_f(Q)
export function systemHead(Q, params, fluid=WATER_20C) {
  const { L, D, eps, Kminor, Hstatic, method } = params;
  const hf = headLoss(Q, L, D, eps, Kminor, fluid, method);
  return Hstatic + hf;
}

// Encontrar ponto de operação: pumpHead(Q)=systemHead(Q)
export function findOperatingPoint(params) {
  const { a, b, L, D, eps, Kminor, Hstatic, method='sj', fluid=WATER_20C } = params;

  // bracketing simples [0, Qmax] — estima Qmax pela bomba sem perdas (H=0 => Q=sqrt(a/b))
  let Qlo = 0;
  let Qhi = Math.max(1e-5, Math.sqrt(Math.max(a,0) / Math.max(b,1e-12))); // m^3/s bruto

  // função diferença
  const F = (Q) => pumpHead(Q, a, b) - systemHead(Q, {L,D,eps,Kminor,Hstatic,method}, fluid);

  // verificação de existência de raiz
  let Flo = F(Qlo), Fhi = F(Qhi);
  // se ambos com mesmo sinal, tente expandir Qhi
  let expand = 0;
  while (Flo * Fhi > 0 && expand < 20) {
    Qhi *= 1.5;
    Fhi = F(Qhi);
    expand++;
  }
  if (Flo * Fhi > 0) {
    return { ok:false, reason:'Sem interseção entre bomba e sistema para os parâmetros atuais.' };
  }

  // bisseção
  for (let it=0; it<80; it++) {
    const mid = 0.5*(Qlo+Qhi);
    const Fmid = F(mid);
    if (Math.abs(Fmid) < 1e-6 || Math.abs(Qhi-Qlo) < 1e-9) {
      const H = pumpHead(mid, a, b);
      const Re = reynolds(mid, D, fluid.rho, fluid.mu);
      return { ok:true, Q:mid, H, Re };
    }
    if (Flo * Fmid <= 0) {
      Qhi = mid; Fhi = Fmid;
    } else {
      Qlo = mid; Flo = Fmid;
    }
  }
  const Q = 0.5*(Qlo+Qhi);
  const H = pumpHead(Q, a, b);
  const Re = reynolds(Q, D, fluid.rho, fluid.mu);
  return { ok:true, Q, H, Re };
}

// Gera pontos para as curvas para gráfico
export function makeCurves(params, n=80) {
  const { a,b, L,D,eps,Kminor,Hstatic, method='sj', fluid=WATER_20C } = params;
  const Qmax = Math.max(0.0001, Math.sqrt(Math.max(a,0)/Math.max(b,1e-9)) * 1.2);
  const points = [];
  for (let i=0;i<=n;i++){
    const Q = (Qmax*i)/n;
    points.push({
      Q, // m3/s
      pump: pumpHead(Q,a,b),
      system: systemHead(Q,{L,D,eps,Kminor,Hstatic,method},fluid),
    });
  }
  return points;
}

// Linha de energia/piezométrica ao longo do tubo no ponto de operação
export function energyLine(params, Qop, n=25) {
  const { L, D, eps, Kminor=0, Hstatic=0, fluid=WATER_20C, method='sj' } = params;
  const g = fluid.g;

  const A = Math.PI*D*D/4;
  const V = Qop / A;
  const alpha = 1.0; // coef. de Coriolis ~1 em escoamento totalmente desenvolvido

  // Repartição de hf ao longo de L (perda menor joga no final)
  const hf_total = headLoss(Qop, L, D, eps, 0, fluid, method);
  const dz = Hstatic; // diferença geométrica total (z2 - z1)

  const out = [];
  for (let i=0;i<=n;i++){
    const x = (L*i)/n;
    const hf_x = hf_total * (x/L);
    const H_elev_x = (dz) * (x/L); // supondo z cresce linearmente (opção didática)
    const V2_2g = (V*V)/(2*g);

    const EGL = (H_elev_x) + V2_2g + (hf_total - hf_x); // “linha de energia” hipotética
    const HGL = (H_elev_x) + (hf_total - hf_x);         // piezométrica (sem V^2/2g)

    out.push({ x, EGL, HGL });
  }

  // adiciona perda menor no fim (queda na saída)
  if (Kminor>0 && out.length>0){
    const dropMinor = Kminor * (V*V)/(2*g);
    const last = out[out.length-1];
    out[out.length-1] = { ...last, EGL: last.EGL - dropMinor, HGL: last.HGL - dropMinor };
  }
  return out;
}

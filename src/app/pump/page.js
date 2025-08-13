'use client';

import { useMemo, useState } from 'react';
import { WATER_20C } from '../../lib/fluids.js';
import { frictionFactor } from '../../lib/friction.js';
import { findOperatingPoint, makeCurves } from '../../lib/solver.js';
import SystemPumpChart from '../../components/SystemPumpChart.js';

export default function PumpPage() {
  // parâmetros padrão didáticos
  const [L, setL] = useState(100);         // m
  const [D, setD] = useState(0.1);         // m
  const [eps, setEps] = useState(0.00015); // m (aço comercial ≈ 0.15 mm)
  const [Kminor, setKminor] = useState(2.0);
  const [Hstatic, setHstatic] = useState(5.0);  // m (diferença geométrica)
  const [method, setMethod] = useState('sj');   // 'sj' | 'haaland'

  // Bomba H(Q)=a-bQ^2
  const [a, setA] = useState(30);           // m (shutoff head)
  const [b, setB] = useState(8000);         // m / (m^6/s^2) ~ ajustável (maior b => cai mais com Q)

  const params = useMemo(()=>({
    L: +L, D:+D, eps:+eps, Kminor:+Kminor, Hstatic:+Hstatic,
    a:+a, b:+b, method
  }), [L,D,eps,Kminor,Hstatic,a,b,method]);

  const op = useMemo(()=> findOperatingPoint(params), [params]);
  const curves = useMemo(()=> makeCurves(params), [params]);

  const fPoint = useMemo(()=>{
    if (!op.ok) return null;
    const epsOverD = (+eps)/(+D);
    return frictionFactor(epsOverD, op.Re, method);
  }, [op, eps, D, method]);

  return (
    <main>
      <h2>Bomba × Sistema</h2>

      <div className="grid3">
        <fieldset>
          <legend>Tubo</legend>
          <label>Comprimento L (m)</label>
          <input type="number" step="1" value={L} onChange={e=>setL(e.target.value)} />
          <label>Diâmetro D (m)</label>
          <input type="number" step="0.005" value={D} onChange={e=>setD(e.target.value)} />
          <label>Rugosidade ε (m)</label>
          <input type="number" step="0.00001" value={eps} onChange={e=>setEps(e.target.value)} />
          <label>Perdas menores K</label>
          <input type="number" step="0.1" value={Kminor} onChange={e=>setKminor(e.target.value)} />
          <label>Método f</label>
          <select value={method} onChange={e=>setMethod(e.target.value)}>
            <option value="sj">Swamee–Jain</option>
            <option value="haaland">Haaland</option>
          </select>
        </fieldset>

        <fieldset>
          <legend>Sistema</legend>
          <label>H estático (m)</label>
          <input type="number" step="0.5" value={Hstatic} onChange={e=>setHstatic(e.target.value)} />
          <p className="note">H estático = z<sub>out</sub> - z<sub>in</sub>.</p>
          <div className="card" style={{marginTop:8}}>
            <b>Fluido:</b> água 20&nbsp;°C<br/>
            ρ = {WATER_20C.rho} kg/m³, μ = {WATER_20C.mu} Pa·s
          </div>
        </fieldset>

        <fieldset>
          <legend>Bomba (H = a − b·Q²)</legend>
          <label>a (m)</label>
          <input type="number" step="1" value={a} onChange={e=>setA(e.target.value)} />
          <label>b</label>
          <input type="number" step="100" value={b} onChange={e=>setB(e.target.value)} />
          <p className="note">Ajuste b para controlar a “inclinação” da curva.</p>
        </fieldset>
      </div>

      <hr/>

      <SystemPumpChart data={curves} Qstar={op.ok?op.Q:null} Hstar={op.ok?op.H:null} />

      <div className="card">
        <h3>Resultados</h3>
        {op.ok ? (
          <ul>
            <li>Q* = <b>{(op.Q*1000).toFixed(2)}</b> L/s ({op.Q.toExponential(3)} m³/s)</li>
            <li>H* = <b>{op.H.toFixed(2)}</b> m</li>
            <li>Re = <b>{op.Re.toFixed(0)}</b></li>
            <li>ε/D = {(eps/D).toExponential(2)}, f = {fPoint?.toFixed(4)}</li>
          </ul>
        ) : (
          <p style={{ color: 'crimson' }}><b>Sem interseção:</b> verifique se a bomba vence o H estático e as perdas.</p>
        )}
      </div>

      <p className="note">
        Dica: mude D, ε, L, K e observe a migração do ponto de operação. Teste também Swamee–Jain × Haaland.
      </p>
    </main>
  );
}

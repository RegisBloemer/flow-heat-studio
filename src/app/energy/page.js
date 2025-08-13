'use client';

import { useMemo, useState } from 'react';
import EnergyLineChart from '../../components/EnergyLineChart.js';
import { findOperatingPoint, energyLine } from '../../lib/solver.js';

export default function EnergyPage(){
  // parâmetros iguais aos defaults da página /pump para consistência
  const [L, setL] = useState(100);
  const [D, setD] = useState(0.1);
  const [eps, setEps] = useState(0.00015);
  const [Kminor, setKminor] = useState(2.0);
  const [Hstatic, setHstatic] = useState(5.0);
  const [method, setMethod] = useState('sj');
  const [a, setA] = useState(30);
  const [b, setB] = useState(8000);

  const params = useMemo(()=>({ L:+L,D:+D,eps:+eps,Kminor:+Kminor,Hstatic:+Hstatic,a:+a,b:+b,method }),[L,D,eps,Kminor,Hstatic,a,b,method]);
  const op = useMemo(()=> findOperatingPoint(params), [params]);
  const line = useMemo(()=>{
    if (!op.ok) return [];
    return energyLine(params, op.Q, 40);
  }, [op, params]);

  return (
    <main>
      <h2>Linha de energia / piezométrica</h2>
      <div className="grid3">
        <fieldset>
          <legend>Parâmetros</legend>
          <label>L (m)</label>
          <input type="number" step="1" value={L} onChange={e=>setL(e.target.value)} />
          <label>D (m)</label>
          <input type="number" step="0.005" value={D} onChange={e=>setD(e.target.value)} />
          <label>ε (m)</label>
          <input type="number" step="0.00001" value={eps} onChange={e=>setEps(e.target.value)} />
          <label>K (perdas menores)</label>
          <input type="number" step="0.1" value={Kminor} onChange={e=>setKminor(e.target.value)} />
          <label>H estático (m)</label>
          <input type="number" step="0.5" value={Hstatic} onChange={e=>setHstatic(e.target.value)} />
          <label>Método f</label>
          <select value={method} onChange={e=>setMethod(e.target.value)}>
            <option value="sj">Swamee–Jain</option>
            <option value="haaland">Haaland</option>
          </select>
        </fieldset>
        <fieldset>
          <legend>Bomba</legend>
          <label>a (m)</label>
          <input type="number" step="1" value={a} onChange={e=>setA(e.target.value)} />
          <label>b</label>
          <input type="number" step="100" value={b} onChange={e=>setB(e.target.value)} />
          {op.ok ? (
            <p style={{marginTop:8}}>
              <b>Q* = {(op.Q*1000).toFixed(2)} L/s</b><br/>
              <b>H* = {op.H.toFixed(2)} m</b>
            </p>
          ) : <p style={{color:'crimson'}}>Sem ponto de operação.</p>}
        </fieldset>
      </div>

      <EnergyLineChart data={line} />
      <p className="note">A EGL inclui V²/2g; a HGL não. Assumimos variação geométrica linear ao longo do trecho (didático).</p>
    </main>
  );
}

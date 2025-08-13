'use client';

import { useState, useMemo } from 'react';
import MoodyChart from '../../components/MoodyChart.js';
import { frictionFactor } from '../../lib/friction.js';

export default function MoodyPage(){
  const [epsOverD, setEpsOverD] = useState(0.00015/0.1); // default compatível com /pump
  const [Re, setRe] = useState(1e5);
  const [method, setMethod] = useState('sj');

  const f = useMemo(()=> frictionFactor(+epsOverD, +Re, method), [epsOverD, Re, method]);

  return (
    <main>
      <h2>Moody (aproximado por fórmulas fechadas)</h2>
      <div className="grid3">
        <fieldset>
          <legend>Parâmetros</legend>
          <label>ε/D</label>
          <input type="number" step="0.00001" value={epsOverD} onChange={e=>setEpsOverD(e.target.value)} />
          <label>Re</label>
          <input type="number" step="100" value={Re} onChange={e=>setRe(e.target.value)} />
          <label>Método</label>
          <select value={method} onChange={e=>setMethod(e.target.value)}>
            <option value="sj">Swamee–Jain</option>
            <option value="haaland">Haaland</option>
          </select>
        </fieldset>
        <div className="card">
          <h3>Seu ponto</h3>
          <p>f = <b>{f.toFixed(4)}</b></p>
          <p>Re = {Number(Re).toLocaleString('pt-BR')}</p>
          <p>ε/D = {Number(epsOverD).toExponential(3)}</p>
        </div>
      </div>

      <MoodyChart epsOverD={+epsOverD} RePoint={+Re} fPoint={f} method={method} />
    </main>
  );
}

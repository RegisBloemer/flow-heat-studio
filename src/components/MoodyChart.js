'use client';
import dynamic from 'next/dynamic';
import { fSwameeJain, fHaaland } from '../lib/friction.js';

const Line = dynamic(() => import('recharts').then(m => m.Line), { ssr: false });
const XAxis = dynamic(() => import('recharts').then(m => m.XAxis), { ssr: false });
const YAxis = dynamic(() => import('recharts').then(m => m.YAxis), { ssr: false });
const Tooltip = dynamic(() => import('recharts').then(m => m.Tooltip), { ssr: false });
const Legend = dynamic(() => import('recharts').then(m => m.Legend), { ssr: false });
const ResponsiveContainer = dynamic(() => import('recharts').then(m => m.ResponsiveContainer), { ssr: false });
const CartesianGrid = dynamic(() => import('recharts').then(m => m.CartesianGrid), { ssr: false });
const Scatter = dynamic(() => import('recharts').then(m => m.Scatter), { ssr: false });
const ScatterChart = dynamic(() => import('recharts').then(m => m.ScatterChart), { ssr: false });

function makeMoodySeries(epsOverD = 0.0001, method = 'sj') {
  const arr = [];
  const fFn = (Re) => (method === 'haaland' ? fHaaland(epsOverD, Re) : fSwameeJain(epsOverD, Re));
  const N = 100;
  const ReMin = 2000,
    ReMax = 1e8;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const Re = ReMin * Math.pow(ReMax / ReMin, t);
    const f = fFn(Re);
    arr.push({ Re, f });
  }
  const lam = [];
  for (let i = 500; i <= 2300; i += 100) {
    lam.push({ Re: i, f: 64 / i });
  }
  return { lam, tur: arr };
}

export default function MoodyChart({ epsOverD, RePoint, fPoint, method = 'sj' }) {
  const { lam, tur } = makeMoodySeries(epsOverD, method);

  return (
    <div className="card">
      <h3>“Moody” (aprox.) — f × Re para ε/D = {epsOverD}</h3>
      <div style={{ width: '100%', height: 320 }}>
        <ResponsiveContainer>
          <ScatterChart>
            <CartesianGrid />
            <XAxis type="number" dataKey="Re" name="Re" scale="log" domain={[500, 1e8]} />
            <YAxis type="number" dataKey="f" name="f" scale="log" domain={[0.005, 1]} />
            <Tooltip />
            <Legend />
            <Line data={lam} dataKey="f" name="Laminar (64/Re)" dot={false} />
            <Line data={tur} dataKey="f" name={method === 'haaland' ? 'Haaland' : 'Swamee–Jain'} dot={false} />
            {RePoint && fPoint && <Scatter name="Seu ponto" data={[{ Re: RePoint, f: fPoint }]} />}
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      <p className="note">Este gráfico usa fórmulas fechadas (Haaland/Swamee–Jain) como proxy do Moody.</p>
    </div>
  );
}

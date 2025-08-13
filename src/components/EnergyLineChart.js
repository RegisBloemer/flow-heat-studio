'use client';
import dynamic from 'next/dynamic';

const LineChart = dynamic(() => import('recharts').then(m => m.LineChart), { ssr: false });
const Line = dynamic(() => import('recharts').then(m => m.Line), { ssr: false });
const XAxis = dynamic(() => import('recharts').then(m => m.XAxis), { ssr: false });
const YAxis = dynamic(() => import('recharts').then(m => m.YAxis), { ssr: false });
const Tooltip = dynamic(() => import('recharts').then(m => m.Tooltip), { ssr: false });
const Legend = dynamic(() => import('recharts').then(m => m.Legend), { ssr: false });
const ResponsiveContainer = dynamic(() => import('recharts').then(m => m.ResponsiveContainer), { ssr: false });
const CartesianGrid = dynamic(() => import('recharts').then(m => m.CartesianGrid), { ssr: false });

export default function EnergyLineChart({ data }) {
  const plot = data.map(d => ({ x: d.x, EGL: d.EGL, HGL: d.HGL }));

  return (
    <div className="card">
      <h3>Linha de energia (EGL) e piezométrica (HGL)</h3>
      <div style={{ width: '100%', height: 320 }}>
        <ResponsiveContainer>
          <LineChart data={plot}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="x" label={{ value: 'x (m)', position: 'insideBottomRight', offset: -5 }} />
            <YAxis label={{ value: 'Cabeça (m)', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="EGL" name="EGL" dot={false} />
            <Line type="monotone" dataKey="HGL" name="HGL" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

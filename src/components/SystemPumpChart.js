'use client';
import dynamic from 'next/dynamic';

// importe cada peça do Recharts dinamicamente (ssr desativado)
const LineChart = dynamic(() => import('recharts').then(m => m.LineChart), { ssr: false });
const Line = dynamic(() => import('recharts').then(m => m.Line), { ssr: false });
const XAxis = dynamic(() => import('recharts').then(m => m.XAxis), { ssr: false });
const YAxis = dynamic(() => import('recharts').then(m => m.YAxis), { ssr: false });
const Tooltip = dynamic(() => import('recharts').then(m => m.Tooltip), { ssr: false });
const Legend = dynamic(() => import('recharts').then(m => m.Legend), { ssr: false });
const ResponsiveContainer = dynamic(() => import('recharts').then(m => m.ResponsiveContainer), { ssr: false });
const CartesianGrid = dynamic(() => import('recharts').then(m => m.CartesianGrid), { ssr: false });

export default function SystemPumpChart({ data, Qstar, Hstar }) {
  const plot = data.map(d => ({ Qls: d.Q * 1000, pump: d.pump, system: d.system }));

  return (
    <div className="card">
      <h3>Curva da Bomba × Sistema</h3>
      <div style={{ width: '100%', height: 320 }}>
        <ResponsiveContainer>
          <LineChart data={plot}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="Qls" label={{ value: 'Q (L/s)', position: 'insideBottomRight', offset: -5 }} />
            <YAxis label={{ value: 'Cabeça (m)', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="pump" name="Bomba" dot={false} />
            <Line type="monotone" dataKey="system" name="Sistema" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      {Qstar != null && Hstar != null && (
        <p>
          <b>Ponto de operação:</b> Q = {(Qstar * 1000).toFixed(2)} L/s, H = {Hstar.toFixed(2)} m
        </p>
      )}
    </div>
  );
}

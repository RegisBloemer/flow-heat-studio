export default function Home() {
  return (
    <main>
      <h2>Escolha um módulo</h2>
      <ul>
        <li><a href="/pump">Bomba × Sistema (ponto de operação)</a></li>
        <li><a href="/moody">Diagrama de Moody (f × Re, ε/D)</a></li>
        <li><a href="/energy">Linha de energia / piezométrica</a></li>
      </ul>
      <p className="note">
        Unidades internas SI: m, kg, s, Pa. Na UI mostramos vazão em L/s para leitura fácil.
      </p>
    </main>
  );
}

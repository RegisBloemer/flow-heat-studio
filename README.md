Segue um **Markdown** completo documentando todo o código que construímos para o Flow & Heat Studio, explicando o que cada parte faz.

---

# Flow & Heat Studio – Documentação do Código

## 📌 Visão Geral

O **Flow & Heat Studio** é uma aplicação web feita com **Next.js** (JavaScript) que simula fenômenos de Mecânica dos Fluidos, permitindo:

* Calcular e visualizar **curvas de bomba e sistema**, encontrar **ponto de operação**;
* Mostrar o **Diagrama de Moody** aproximado;
* Plotar **linhas de energia (EGL)** e **piezométrica (HGL)**.

A estrutura é modular, com:

* **Biblioteca de cálculos (`lib/`)**
* **Componentes de interface (`components/`)**
* **Páginas da aplicação (`app/`)**

---

## 📂 Estrutura de Pastas

```
app/
  layout.js           # Layout principal e navegação
  globals.css         # Estilos globais
  page.js             # Página inicial
  pump/page.js        # Página Bomba × Sistema
  moody/page.js       # Página Diagrama de Moody
  energy/page.js      # Página Linha de Energia

lib/
  fluids.js           # Propriedades físicas dos fluidos
  friction.js         # Fórmulas de fator de atrito
  pipes.js            # Funções de escoamento em tubulações
  solver.js           # Solvers e geração de curvas

components/
  SystemPumpChart.js  # Gráfico bomba × sistema
  MoodyChart.js       # Diagrama de Moody
  EnergyLineChart.js  # Gráfico EGL e HGL
```

---

## 📜 Código e Explicação

### 1. **Layout e Estilo Global**

**`app/layout.js`**

* Define o cabeçalho, rodapé e navegação entre módulos.
* `metadata` define título e descrição para SEO.
* Usa HTML simples para estrutura.

**`app/globals.css`**

* Estilos básicos para inputs, botões, grid e cartões (`.card`).

---

### 2. **Biblioteca de Cálculo (`lib/`)**

#### **`fluids.js`**

```js
export const WATER_20C = {
  rho: 998.0,    // densidade (kg/m³)
  mu: 1.002e-3,  // viscosidade dinâmica (Pa·s)
  g: 9.80665,    // aceleração da gravidade (m/s²)
};
```

* Contém propriedades do fluido padrão (água a 20°C).

---

#### **`friction.js`**

* Fórmulas para cálculo do **fator de atrito de Darcy–Weisbach**:

  * **`fLaminar`**: regime laminar (64/Re);
  * **`fSwameeJain`**: turbulento (Swamee–Jain);
  * **`fHaaland`**: turbulento (Haaland);
  * **`frictionFactor`**: seleciona fórmula automaticamente pelo regime.

---

#### **`pipes.js`**

* Funções para geometria e hidráulica:

  * **`area(D)`**: área da seção;
  * **`velocity(Q,D)`**: velocidade no tubo;
  * **`reynolds(Q,D,rho,mu)`**: número de Reynolds;
  * **`headLoss(...)`**: perda de carga total (maior + menor).

---

#### **`solver.js`**

* **`pumpHead(Q,a,b)`**: curva de bomba $H(Q) = a - bQ^2$.
* **`systemHead(Q,params)`**: curva do sistema (altura estática + perdas).
* **`findOperatingPoint(params)`**:

  * Usa **bisseção** para encontrar $Q^*$ onde bomba = sistema.
* **`makeCurves(params)`**:

  * Gera arrays de pontos para gráfico bomba × sistema.
* **`energyLine(params,Qop)`**:

  * Calcula EGL e HGL ao longo do tubo para o ponto de operação.

---

### 3. **Componentes de Interface (`components/`)**

#### **`SystemPumpChart.js`**

* Gráfico **bomba × sistema** usando `recharts`.
* Recebe `data` (curvas) e destaca o **ponto de operação**.

---

#### **`MoodyChart.js`**

* Plota curva **f × Re** para um valor fixo de ε/D.
* Inclui ponto calculado do usuário.
* Usa fórmulas de Swamee–Jain ou Haaland para simular Moody.

---

#### **`EnergyLineChart.js`**

* Plota **linha de energia (EGL)** e **linha piezométrica (HGL)**.
* Permite visualizar como a energia se distribui ao longo do tubo.

---

### 4. **Páginas da Aplicação (`app/`)**

#### **`page.js`**

* Página inicial com links para cada módulo.

---

#### **`pump/page.js`**

* Formulário para parâmetros da bomba, tubo e sistema.
* Chama `findOperatingPoint` e `makeCurves`.
* Passa dados para `SystemPumpChart`.
* Mostra $Q^*, H^*, Re, f, \epsilon/D$.

---

#### **`moody/page.js`**

* Entrada para ε/D, Re e método.
* Mostra f calculado e gráfico `MoodyChart`.

---

#### **`energy/page.js`**

* Usa mesmo solver do módulo bomba para calcular $Q^*$.
* Chama `energyLine` e plota `EnergyLineChart`.

---

## 📚 Conteúdos da Disciplina Abordados

* **Definições básicas**: ρ, μ, ν, Re;
* **Manometria** e pressão estática/dinâmica;
* **Equação de Bernoulli**;
* **Perdas de carga** (Darcy–Weisbach e perdas menores);
* **Fator de atrito** (Swamee–Jain, Haaland);
* **Curva de bomba e sistema**, ponto de operação;
* **Diagrama de Moody**;
* **Linhas de energia** e **piezométricas**.

---

## ⚙️ Tecnologias Usadas

* **Next.js** (React);
* **Recharts** (gráficos);
* **JavaScript puro** para cálculos;
* **CSS básico** para UI.

---

## 📈 Fluxo de Funcionamento

1. **Usuário insere parâmetros** → (bomba, tubo, sistema);
2. **Solver calcula** curvas e ponto de operação;
3. **Componentes gráficos** mostram resultado interativo;
4. Usuário pode **alterar parâmetros** e observar impacto visual.

---

Se quiser, posso transformar este **Markdown** em um **PDF bem formatado** com os blocos de código e explicações prontas para impressão e entrega. Quer que eu já faça isso?

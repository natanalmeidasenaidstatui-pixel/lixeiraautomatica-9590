import { useState } from "react";
import { PageHero, Marquee } from "../components/layout";
import { Check, Copy } from "lucide-react";

const CODIGO_PRINCIPAL = `#include <Servo.h>

// ── Pinos ─────────────────────────────
const int PINO_TRIG  = 9;
const int PINO_ECHO  = 10;
const int PINO_SERVO = 6;

// ── Ajustes ───────────────────────────
const int DISTANCIA_LIMITE = 20;   // cm para abrir
const int ANGULO_FECHADO   = 0;
const int ANGULO_ABERTO    = 90;
const unsigned long TEMPO_ABERTA = 3000; // ms

Servo tampa;
bool aberta = false;
unsigned long abriuEm = 0;

void setup() {
  Serial.begin(9600);
  pinMode(PINO_TRIG, OUTPUT);
  pinMode(PINO_ECHO, INPUT);
  tampa.attach(PINO_SERVO);
  tampa.write(ANGULO_FECHADO);
}

long lerDistancia() {
  digitalWrite(PINO_TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(PINO_TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(PINO_TRIG, LOW);

  long duracao = pulseIn(PINO_ECHO, HIGH, 30000);
  if (duracao == 0) return 999;        // nada detectado
  return duracao * 0.0343 / 2;         // cm
}

void loop() {
  long distancia = lerDistancia();
  Serial.print("Distancia: ");
  Serial.println(distancia);

  if (distancia > 0 && distancia <= DISTANCIA_LIMITE) {
    if (!aberta) {
      tampa.write(ANGULO_ABERTO);
      aberta = true;
    }
    abriuEm = millis();               // reinicia a contagem
  }

  if (aberta && millis() - abriuEm > TEMPO_ABERTA) {
    tampa.write(ANGULO_FECHADO);
    aberta = false;
  }

  delay(60);
}`;

const CODIGO_TESTE_SENSOR = `// Teste rápido: só o sensor HC-SR04
const int TRIG = 9;
const int ECHO = 10;

void setup() {
  Serial.begin(9600);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
}

void loop() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);

  long duracao = pulseIn(ECHO, HIGH);
  long cm = duracao * 0.0343 / 2;

  Serial.print(cm);
  Serial.println(" cm");
  delay(300);
}`;

const CODIGO_TESTE_SERVO = `// Teste rápido: só o servo motor
#include <Servo.h>

Servo tampa;

void setup() {
  tampa.attach(6);
}

void loop() {
  tampa.write(0);    // fechada
  delay(1500);
  tampa.write(90);   // aberta
  delay(1500);
}`;

const CODIGO_SUAVE = `// Abertura suave: o servo sobe grau a grau
void moverSuave(Servo &s, int de, int para, int passoMs) {
  if (de < para) {
    for (int a = de; a <= para; a++) { s.write(a); delay(passoMs); }
  } else {
    for (int a = de; a >= para; a--) { s.write(a); delay(passoMs); }
  }
}

// uso:
// moverSuave(tampa, ANGULO_FECHADO, ANGULO_ABERTO, 8);`;

function CodeBlock({
  titulo,
  descricao,
  codigo,
}: {
  titulo: string;
  descricao: string;
  codigo: string;
}) {
  const [copiado, setCopiado] = useState(false);

  const copiar = async () => {
    await navigator.clipboard.writeText(codigo);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 1800);
  };

  return (
    <article className="border-ink hard-shadow overflow-hidden rounded-[24px] border-2">
      <header className="bg-yellow border-ink flex items-start justify-between gap-4 border-b-2 px-6 py-4">
        <div>
          <h3 className="font-display text-3xl uppercase">{titulo}</h3>
          <p className="text-brown mt-1 text-sm">{descricao}</p>
        </div>
        <button
          onClick={copiar}
          className="bg-ink text-cream border-ink shrink-0 rounded-full border-2 px-4 py-2 text-xs font-semibold"
        >
          {copiado ? (
            <span className="flex items-center gap-1">
              <Check size={14} /> Copiado
            </span>
          ) : (
            <span className="flex items-center gap-1">
              <Copy size={14} /> Copiar
            </span>
          )}
        </button>
      </header>
      <pre
        className="bg-ink text-cream overflow-x-auto px-6 py-5 text-[13px] leading-relaxed"
        style={{ fontFamily: "var(--font-mono2)" }}
      >
        <code>{codigo}</code>
      </pre>
    </article>
  );
}

export default function Codigos() {
  return (
    <>
      <PageHero
        kicker="Códigos"
        title="Sketches Arduino"
        subtitle="Código principal completo, mais testes isolados para conferir sensor e servo antes de montar tudo."
      />

      <section className="mx-auto max-w-4xl space-y-10 px-5 py-20">
        <CodeBlock
          titulo="Código principal"
          descricao="Sketch completo da lixeira automática — sensor, decisão e servo."
          codigo={CODIGO_PRINCIPAL}
        />
        <CodeBlock
          titulo="Teste do sensor"
          descricao="Só o HC-SR04, imprimindo a distância no Monitor Serial."
          codigo={CODIGO_TESTE_SENSOR}
        />
        <CodeBlock
          titulo="Teste do servo"
          descricao="Faz o servo ir e voltar para achar os ângulos certos."
          codigo={CODIGO_TESTE_SERVO}
        />
        <CodeBlock
          titulo="Bônus: movimento suave"
          descricao="Função opcional para a tampa abrir devagar em vez de dar um tranco."
          codigo={CODIGO_SUAVE}
        />
      </section>

      <Marquee text="COPIE · COLE · AJUSTE · TESTE" />

      <section className="mx-auto max-w-4xl px-5 py-20">
        <h2 className="font-display text-5xl uppercase">Dicas de ajuste</h2>
        <ul className="text-brown mt-6 space-y-4">
          {[
            "Se a tampa abrir sozinha do nada, aumente o DISTANCIA_LIMITE ou reposicione o sensor — reflexos na parede confundem o ultrassom.",
            "Servo tremendo ou reiniciando o Arduino? Alimente o servo por uma fonte externa de 5V com GND em comum.",
            "Ajuste ANGULO_ABERTO em incrementos de 5° até a tampa levantar sem forçar a dobradiça.",
            "Use o Monitor Serial a 9600 baud para ver a distância em tempo real enquanto calibra.",
          ].map((d) => (
            <li
              key={d}
              className="border-ink hard-shadow-sm rounded-[18px] border-2 bg-white p-5 text-sm"
            >
              {d}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

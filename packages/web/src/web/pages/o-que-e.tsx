import { PageHero, Marquee } from "../components/layout";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

const MATERIAIS = [
  ["Arduino Uno (ou Nano)", "1x"],
  ["Sensor ultrassônico HC-SR04", "1x"],
  ["Servo motor SG90 / MG996R", "1x"],
  ["Protoboard + jumpers", "1 kit"],
  ["Fonte 5V ou bateria 9V", "1x"],
  ["Lixeira com tampa basculante", "1x"],
  ["Cola quente / parafusos / suporte", "à vontade"],
];

const LIGACOES = [
  ["HC-SR04 VCC", "5V"],
  ["HC-SR04 GND", "GND"],
  ["HC-SR04 TRIG", "pino 9"],
  ["HC-SR04 ECHO", "pino 10"],
  ["Servo vermelho", "5V"],
  ["Servo marrom/preto", "GND"],
  ["Servo laranja (sinal)", "pino 6"],
];

const MONTAGEM = [
  {
    n: "01",
    t: "Preparar a lixeira",
    d: "Escolha uma lixeira com tampa que gire em uma dobradiça. Marque onde o sensor vai ficar — de frente para quem se aproxima.",
  },
  {
    n: "02",
    t: "Fixar o sensor",
    d: "Faça dois furos para os 'olhinhos' do HC-SR04 na frente da lixeira e cole o sensor por dentro, bem alinhado.",
  },
  {
    n: "03",
    t: "Instalar o servo",
    d: "Fixe o servo na parte de trás, perto da dobradiça. O braço do servo empurra a tampa para cima quando gira.",
  },
  {
    n: "04",
    t: "Ligar tudo",
    d: "Conecte sensor e servo ao Arduino seguindo a tabela de ligações. Use uma fonte externa se o servo for grande.",
  },
  {
    n: "05",
    t: "Enviar o código",
    d: "Suba o sketch pela Arduino IDE e ajuste os ângulos de abrir/fechar até a tampa se mover certinho.",
  },
  {
    n: "06",
    t: "Testar e ajustar",
    d: "Teste a distância de disparo e o tempo que a tampa fica aberta. Calibre até ficar natural de usar.",
  },
];

export default function OQueE() {
  return (
    <>
      <PageHero
        kicker="O que é?"
        title="Como funciona"
        subtitle="Ultrassom mede distância, o Arduino decide, o servo levanta a tampa. Aqui está cada parte do processo."
      />

      {/* EXPLICAÇÃO */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="bg-cream-2 border-ink hard-shadow rounded-[24px] border-2 p-7">
            <h2 className="font-display text-4xl uppercase">
              O sensor ultrassônico
            </h2>
            <p className="text-brown mt-3">
              O HC-SR04 emite um pulso de som em frequência que a gente não
              escuta e mede quanto tempo o eco leva para voltar. Com a
              velocidade do som (≈ 343 m/s), o Arduino converte esse tempo em
              centímetros.
            </p>
            <div className="bg-ink text-cream mt-5 rounded-[16px] p-4 text-sm">
              <code style={{ fontFamily: "var(--font-mono2)" }}>
                distancia_cm = (tempo_us * 0.0343) / 2
              </code>
            </div>
          </div>

          <div className="bg-cream-2 border-ink hard-shadow rounded-[24px] border-2 p-7">
            <h2 className="font-display text-4xl uppercase">O servo motor</h2>
            <p className="text-brown mt-3">
              O servo recebe um ângulo (de 0° a 180°) e gira até lá, segurando a
              posição. É esse movimento que empurra a tampa. Um SG90 dá conta de
              tampas leves; para lixeiras maiores, use um MG996R.
            </p>
            <div className="bg-ink text-cream mt-5 rounded-[16px] p-4 text-sm">
              <code style={{ fontFamily: "var(--font-mono2)" }}>
                servo.write(90); // tampa aberta
              </code>
            </div>
          </div>
        </div>
      </section>

      <Marquee text="MEDIR · DECIDIR · ABRIR · FECHAR" fast />

      {/* MATERIAIS + LIGAÇÕES */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-5xl uppercase">Materiais</h2>
            <ul className="mt-6 space-y-2">
              {MATERIAIS.map(([m, q]) => (
                <li
                  key={m}
                  className="border-ink hard-shadow-sm flex items-center justify-between rounded-full border-2 bg-white px-5 py-3"
                >
                  <span className="font-medium">{m}</span>
                  <span className="bg-yellow border-ink rounded-full border-2 px-3 py-0.5 text-xs font-bold">
                    {q}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-5xl uppercase">Ligações</h2>
            <div className="border-ink hard-shadow mt-6 overflow-hidden rounded-[24px] border-2">
              <table className="w-full text-sm">
                <thead className="bg-red text-cream">
                  <tr>
                    <th className="px-5 py-3 text-left font-semibold">
                      Componente
                    </th>
                    <th className="px-5 py-3 text-left font-semibold">
                      Arduino
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {LIGACOES.map(([a, b]) => (
                    <tr key={a} className="border-ink/10 border-t">
                      <td className="px-5 py-3">{a}</td>
                      <td
                        className="px-5 py-3 font-semibold"
                        style={{ fontFamily: "var(--font-mono2)" }}
                      >
                        {b}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-brown mt-4 text-sm">
              Os pinos são sugestões — se mudar, atualize as constantes no
              código.
            </p>
          </div>
        </div>
      </section>

      {/* MONTAGEM */}
      <section className="bg-red border-ink border-y-2 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-cream text-5xl uppercase md:text-7xl">
            Passo a passo
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {MONTAGEM.map((m, i) => (
              <div
                key={m.n}
                className="bg-cream border-ink hard-shadow reveal rounded-[24px] border-2 p-6"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <span className="bg-yellow border-ink font-display flex h-12 w-12 items-center justify-center rounded-full border-2 text-2xl">
                  {m.n}
                </span>
                <h3 className="font-display mt-4 text-2xl uppercase">{m.t}</h3>
                <p className="text-brown mt-2 text-sm">{m.d}</p>
              </div>
            ))}
          </div>

          <Link
            to="/codigos"
            className="bg-ink text-cream border-cream hard-shadow mt-12 inline-flex items-center gap-2 rounded-full border-2 px-6 py-3 font-semibold"
          >
            Agora o código <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}

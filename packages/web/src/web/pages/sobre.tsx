import { PageHero, Marquee, VIDEO_URL } from "../components/layout";
import { Youtube, Target, GraduationCap, Recycle } from "lucide-react";

const OBJETIVOS = [
  {
    icon: Target,
    t: "Higiene",
    d: "Ninguém encosta na tampa. Menos contato, menos germes na cozinha ou no laboratório.",
  },
  {
    icon: GraduationCap,
    t: "Aprendizado",
    d: "Um projeto completo de eletrônica + programação: entrada (sensor), lógica e saída (atuador).",
  },
  {
    icon: Recycle,
    t: "Reaproveitamento",
    d: "Usa uma lixeira comum que você já tem em casa. Nada de comprar produto pronto.",
  },
];

const FICHA = [
  ["Vídeo", "Arduino - Lixeira Automática"],
  ["Canal", "Bit a Bit"],
  ["Duração", "15:17"],
  ["Nível", "Iniciante / Intermediário"],
  ["Custo estimado", "R$ 80 – R$ 150"],
  ["Tempo de montagem", "1 a 3 horas"],
];

export default function Sobre() {
  return (
    <>
      <PageHero
        kicker="Sobre"
        title="A ideia por trás"
        subtitle="Pegar uma lixeira qualquer e dar a ela um par de olhos e um braço. Simples assim."
      />

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="font-display text-5xl uppercase md:text-6xl">
              O projeto
            </h2>
            <div className="text-brown mt-5 space-y-4 text-lg">
              <p>
                No vídeo, o canal <strong className="text-ink">Bit a Bit</strong>{" "}
                mostra como transformar uma lixeira comum em uma lixeira que
                abre e fecha automaticamente. A proposta é usar componentes
                baratos e fáceis de achar: um Arduino, um sensor ultrassônico e
                um servo motor.
              </p>
              <p>
                Quando alguém aproxima a mão, o sensor percebe a mudança de
                distância e o Arduino manda o servo levantar a tampa. Depois de
                alguns segundos sem detectar nada, tudo volta ao normal.
              </p>
              <p>
                É um daqueles projetos que ensinam de verdade: você lida com
                leitura de sensor, tratamento de valores, controle de atuador,
                alimentação elétrica e ainda tem que resolver a parte mecânica —
                onde fixar o servo, como transmitir o movimento para a tampa.
              </p>
            </div>

            <a
              href={VIDEO_URL}
              target="_blank"
              rel="noreferrer"
              className="bg-red text-cream border-ink hard-shadow mt-8 inline-flex items-center gap-2 rounded-full border-2 px-6 py-3 font-semibold"
            >
              <Youtube size={18} /> Assistir no YouTube
            </a>
          </div>

          <aside className="bg-cream-2 border-ink hard-shadow h-fit rounded-[24px] border-2 p-6">
            <h3 className="font-display text-3xl uppercase">Ficha técnica</h3>
            <dl className="mt-4 space-y-3">
              {FICHA.map(([k, v]) => (
                <div
                  key={k}
                  className="border-ink/15 flex justify-between gap-4 border-b pb-2 text-sm"
                >
                  <dt className="text-brown">{k}</dt>
                  <dd className="text-right font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <Marquee text="FAÇA VOCÊ MESMO" />

      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-center text-5xl uppercase md:text-6xl">
          Por que fazer?
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {OBJETIVOS.map((o, i) => {
            const Icon = o.icon;
            return (
              <div
                key={o.t}
                className="border-ink hard-shadow reveal rounded-[24px] border-2 bg-white p-7"
                style={{ animationDelay: `${i * 90}ms` }}
              >
                <span className="bg-yellow border-ink flex h-12 w-12 items-center justify-center rounded-full border-2">
                  <Icon size={20} />
                </span>
                <h3 className="font-display mt-4 text-3xl uppercase">{o.t}</h3>
                <p className="text-brown mt-2 text-sm">{o.d}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-ink text-cream border-ink border-t-2 py-20">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <p className="font-display text-yellow text-4xl uppercase md:text-6xl">
            "Transformar uma lixeira comum em uma que abre e fecha sozinha."
          </p>
          <p className="text-cream/60 mt-5 text-sm tracking-widest uppercase">
            Bit a Bit · Arduino - Lixeira Automática
          </p>
        </div>
      </section>
    </>
  );
}

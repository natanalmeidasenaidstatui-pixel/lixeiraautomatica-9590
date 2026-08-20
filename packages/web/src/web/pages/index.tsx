import { Link } from "wouter";
import { Marquee, VIDEO_URL } from "../components/layout";
import { Cpu, Radar, RotateCw, Youtube, ArrowRight, Zap } from "lucide-react";

const PECAS = [
  {
    nome: "Arduino Uno",
    img: "/images/arduino.jpg",
    desc: "O cérebro do projeto. Lê o sensor e comanda o servo.",
    icon: Cpu,
  },
  {
    nome: "Sensor HC-SR04",
    img: "/images/sensor.jpg",
    desc: "Mede a distância por ultrassom e detecta a mão chegando.",
    icon: Radar,
  },
  {
    nome: "Servo SG90",
    img: "/images/servo.jpg",
    desc: "Gira e levanta a tampa da lixeira, depois volta sozinho.",
    icon: RotateCw,
  },
];

const ETAPAS = [
  {
    n: "01",
    t: "Detectar",
    d: "O sensor dispara pulsos ultrassônicos a cada instante e calcula a distância pelo tempo do eco.",
  },
  {
    n: "02",
    t: "Decidir",
    d: "Se a distância for menor que ~20 cm, o Arduino entende que alguém quer jogar lixo.",
  },
  {
    n: "03",
    t: "Abrir",
    d: "O servo motor gira até o ângulo de abertura e mantém a tampa levantada.",
  },
  {
    n: "04",
    t: "Fechar",
    d: "Passado o tempo de espera e sem nada por perto, o servo volta à posição inicial.",
  },
];

function Index() {
  return (
    <>
      {/* HERO */}
      <section className="dotted-bg border-ink relative overflow-hidden border-b-2">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-20">
          <div>
            <span className="bg-yellow border-ink hard-shadow-sm reveal inline-block rounded-full border-2 px-4 py-1 text-xs font-bold tracking-widest uppercase">
              Projeto Arduino · Bit a Bit
            </span>
            <h1
              className="font-display reveal mt-5 text-7xl uppercase md:text-9xl"
              style={{ animationDelay: "80ms" }}
            >
              Lixeira que
              <br />
              <span className="text-red">abre sozinha</span>
            </h1>
            <p
              className="text-brown reveal mt-5 max-w-lg text-lg"
              style={{ animationDelay: "160ms" }}
            >
              Um sensor ultrassônico enxerga sua mão, o servo motor levanta a
              tampa e tudo fecha de novo em segundos. Sem tocar, sem sujeira.
            </p>
            <div
              className="reveal mt-8 flex flex-wrap gap-3"
              style={{ animationDelay: "240ms" }}
            >
              <Link
                to="/o-que-e"
                className="bg-red text-cream border-ink hard-shadow inline-flex items-center gap-2 rounded-full border-2 px-6 py-3 font-semibold transition-transform hover:translate-x-[2px] hover:translate-y-[2px]"
              >
                Como funciona <ArrowRight size={18} />
              </Link>
              <a
                href={VIDEO_URL}
                target="_blank"
                rel="noreferrer"
                className="bg-yellow text-ink border-ink hard-shadow inline-flex items-center gap-2 rounded-full border-2 px-6 py-3 font-semibold transition-transform hover:translate-x-[2px] hover:translate-y-[2px]"
              >
                <Youtube size={18} /> Assistir o vídeo
              </a>
            </div>
          </div>

          <div
            className="reveal relative"
            style={{ animationDelay: "200ms" }}
          >
            <div className="border-ink hard-shadow overflow-hidden rounded-[28px] border-2">
              <img
                src="/images/lixeira-hero.jpg"
                alt="Lixeira automática com Arduino"
                className="h-[380px] w-full object-cover"
              />
            </div>
            <div className="bg-yellow border-ink hard-shadow-sm absolute -bottom-5 -left-5 flex items-center gap-2 rounded-full border-2 px-5 py-2 font-semibold">
              <Zap size={16} /> 15 min de vídeo
            </div>
          </div>
        </div>
      </section>

      <Marquee text="SEM TOCAR · SEM SUJEIRA · 100% ARDUINO" />

      {/* PEÇAS */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-center text-5xl uppercase md:text-7xl">
          O que você <span className="text-red">precisa</span>
        </h2>
        <p className="text-brown mx-auto mt-3 max-w-xl text-center">
          Três peças fazem o trabalho pesado. O resto é fio, cola quente e
          paciência.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PECAS.map((p, i) => {
            const Icon = p.icon;
            return (
              <article
                key={p.nome}
                className="bg-cream-2 border-ink hard-shadow reveal overflow-hidden rounded-[24px] border-2"
                style={{ animationDelay: `${i * 90}ms` }}
              >
                <div className="border-ink border-b-2 bg-white">
                  <img
                    src={p.img}
                    alt={p.nome}
                    className="h-48 w-full object-contain p-4"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2">
                    <span className="bg-red text-cream flex h-8 w-8 items-center justify-center rounded-full">
                      <Icon size={16} />
                    </span>
                    <h3 className="font-display text-3xl uppercase">
                      {p.nome}
                    </h3>
                  </div>
                  <p className="text-brown mt-3 text-sm">{p.desc}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="bg-red border-ink border-y-2 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-cream text-center text-5xl uppercase md:text-7xl">
            O ciclo, em <span className="text-yellow">4 passos</span>
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {ETAPAS.map((e, i) => (
              <div
                key={e.n}
                className="bg-cream border-ink hard-shadow reveal rounded-[24px] border-2 p-6"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <span className="bg-yellow border-ink font-display flex h-12 w-12 items-center justify-center rounded-full border-2 text-2xl">
                  {e.n}
                </span>
                <h3 className="font-display mt-4 text-3xl uppercase">{e.t}</h3>
                <p className="text-brown mt-2 text-sm">{e.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VÍDEO */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-5xl uppercase md:text-6xl">
              Veja a montagem
              <br />
              <span className="text-red">do começo ao fim</span>
            </h2>
            <p className="text-brown mt-4">
              O canal Bit a Bit mostra passo a passo como transformar uma
              lixeira comum em uma lixeira automática: corte da tampa,
              posicionamento do sensor, fixação do servo e o código completo.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/codigos"
                className="bg-ink text-cream border-ink hard-shadow inline-flex items-center gap-2 rounded-full border-2 px-6 py-3 font-semibold"
              >
                Ver os códigos <ArrowRight size={18} />
              </Link>
              <Link
                to="/sobre"
                className="border-ink hard-shadow inline-flex items-center gap-2 rounded-full border-2 bg-white px-6 py-3 font-semibold"
              >
                Sobre o projeto
              </Link>
            </div>
          </div>
          <div className="border-ink hard-shadow overflow-hidden rounded-[28px] border-2 bg-black">
            <div className="aspect-video">
              <iframe
                className="h-full w-full"
                src="https://www.youtube.com/embed/mzpwtzM8ZMs"
                title="Arduino - Lixeira Automática"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      <Marquee text="ARDUINO · SERVO · ULTRASSOM · DIY" />

      {/* GALERIA */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-5xl uppercase md:text-6xl">
          Projetos parecidos
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {["/images/lixeira-2.jpg", "/images/lixeira-3.jpg"].map((src, i) => (
            <div
              key={src}
              className="border-ink hard-shadow reveal overflow-hidden rounded-[24px] border-2"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <img
                src={src}
                alt="Lixeira automática"
                className="h-72 w-full object-cover"
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Index;

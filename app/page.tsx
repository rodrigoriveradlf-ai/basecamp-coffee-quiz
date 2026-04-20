"use client";

import { useState } from "react";

type Personality = "bold" | "owl" | "artisan" | "pragmatist";

const personalities: Record<
  Personality,
  { name: string; coffee: string; tagline: string; emoji: string; color: string }
> = {
  bold: {
    name: "Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "You live for intensity",
    emoji: "⚡",
    color: "#ff4444",
  },
  owl: {
    name: "Night Owl",
    coffee: "Red Eye (café + espresso)",
    tagline: "Sleep is optional",
    emoji: "🌙",
    color: "#6644ff",
  },
  artisan: {
    name: "Artisan Snob",
    coffee: "Pour-Over, Single Origin",
    tagline: "You know what you like",
    emoji: "🫖",
    color: "#44aaff",
  },
  pragmatist: {
    name: "Practical Pragmatist",
    coffee: "Large Drip, Whatever's Fresh",
    tagline: "Just make it work",
    emoji: "⚙️",
    color: "#ffaa00",
  },
};

const questions = [
  {
    question: "¿Cómo es tu mañana de fin de semana ideal?",
    options: [
      { emoji: "🏔️", text: "Despierto antes del amanecer para una aventura", personality: "bold" as Personality },
      { emoji: "🌙", text: "Me quedo despierto hasta tarde y duermo hasta tarde", personality: "owl" as Personality },
      { emoji: "☕", text: "Ritual lento: moler los granos, preparar con cuidado, saborear", personality: "artisan" as Personality },
      { emoji: "✅", text: "Terminar la lista de pendientes antes del mediodía", personality: "pragmatist" as Personality },
    ],
  },
  {
    question: "¿Cómo eliges un restaurante nuevo?",
    options: [
      { emoji: "🗺️", text: "El más remoto o difícil de encontrar", personality: "bold" as Personality },
      { emoji: "📱", text: "Reseñas de madrugada, cuando todos están dormidos", personality: "owl" as Personality },
      { emoji: "🔍", text: "Investigo el chef, el origen de los ingredientes, todo", personality: "artisan" as Personality },
      { emoji: "⭐", text: "El mejor rating en Google Maps, sin complicaciones", personality: "pragmatist" as Personality },
    ],
  },
  {
    question: "¿Qué tipo de viajero eres?",
    options: [
      { emoji: "🧗", text: "Aventura extrema, sin itinerario fijo", personality: "bold" as Personality },
      { emoji: "🌃", text: "Ciudades de noche — la vida nocturna y la cultura", personality: "owl" as Personality },
      { emoji: "🏛️", text: "Museos, historia, experiencias auténticas locales", personality: "artisan" as Personality },
      { emoji: "✈️", text: "Todo planeado con anticipación, sin sorpresas", personality: "pragmatist" as Personality },
    ],
  },
  {
    question: "¿Cómo describes tu relación con el trabajo?",
    options: [
      { emoji: "🔥", text: "Vivo para los retos que me sacan de mi zona de confort", personality: "bold" as Personality },
      { emoji: "🦉", text: "Soy más productivo después de las 10pm", personality: "owl" as Personality },
      { emoji: "🎯", text: "Hago las cosas bien o no las hago", personality: "artisan" as Personality },
      { emoji: "⚡", text: "Eficiencia ante todo — hacer más en menos tiempo", personality: "pragmatist" as Personality },
    ],
  },
  {
    question: "¿Qué pones en tu playlist un lunes por la mañana?",
    options: [
      { emoji: "🎸", text: "Rock o música que me dé energía brutal", personality: "bold" as Personality },
      { emoji: "🎵", text: "Lo que estaba escuchando cuando me dormí a las 2am", personality: "owl" as Personality },
      { emoji: "🎷", text: "Jazz, vinyl, algo con historia y carácter", personality: "artisan" as Personality },
      { emoji: "🎧", text: "El mismo playlist de siempre que ya sé que funciona", personality: "pragmatist" as Personality },
    ],
  },
];

function getResult(answers: Personality[]): Personality {
  const counts: Record<Personality, number> = { bold: 0, owl: 0, artisan: 0, pragmatist: 0 };
  for (const a of answers) counts[a]++;
  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0] as Personality;
}

type Screen = "intro" | "quiz" | "result";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("intro");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Personality[]>([]);
  const [selected, setSelected] = useState<Personality | null>(null);
  const [result, setResult] = useState<Personality | null>(null);

  function startQuiz() {
    setScreen("quiz");
    setCurrentQ(0);
    setAnswers([]);
    setSelected(null);
  }

  function selectOption(p: Personality) {
    setSelected(p);
    const newAnswers = [...answers, p];
    setTimeout(() => {
      if (currentQ + 1 >= questions.length) {
        setResult(getResult(newAnswers));
        setScreen("result");
      } else {
        setAnswers(newAnswers);
        setCurrentQ(currentQ + 1);
        setSelected(null);
      }
    }, 350);
  }

  function reset() {
    setScreen("intro");
    setCurrentQ(0);
    setAnswers([]);
    setSelected(null);
    setResult(null);
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#0a0a0a",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      {screen === "intro" && <IntroScreen onStart={startQuiz} />}
      {screen === "quiz" && (
        <QuizScreen
          question={questions[currentQ]}
          questionIndex={currentQ}
          total={questions.length}
          selected={selected}
          onSelect={selectOption}
        />
      )}
      {screen === "result" && result && (
        <ResultScreen personality={personalities[result]} onReset={startQuiz} onConfirm={() => {}} />
      )}
    </main>
  );
}

function IntroScreen({ onStart }: { onStart: () => void }) {
  return (
    <div style={{ textAlign: "center", maxWidth: "520px" }}>
      <div style={{ fontSize: "64px", marginBottom: "24px" }}>☕</div>
      <p style={{ color: "#c8ff00", fontSize: "12px", fontWeight: 700, letterSpacing: "3px", textTransform: "uppercase", marginBottom: "16px" }}>
        Basecamp Coffee
      </p>
      <h1
        style={{
          fontSize: "clamp(28px, 5vw, 42px)",
          fontWeight: 700,
          color: "#ffffff",
          marginBottom: "16px",
          lineHeight: 1.2,
          letterSpacing: "-0.5px",
        }}
      >
        ¿Cuál es tu personalidad cafetera?
      </h1>
      <p style={{ color: "#888", fontSize: "16px", marginBottom: "40px", lineHeight: 1.6 }}>
        Descubre qué café eres en 5 preguntas
      </p>
      <button
        onClick={onStart}
        style={{
          background: "#c8ff00",
          color: "#0a0a0a",
          border: "none",
          borderRadius: "8px",
          padding: "16px 40px",
          fontSize: "16px",
          fontWeight: 700,
          cursor: "pointer",
          letterSpacing: "0.5px",
        }}
      >
        Comenzar →
      </button>
    </div>
  );
}

function QuizScreen({
  question,
  questionIndex,
  total,
  selected,
  onSelect,
}: {
  question: (typeof questions)[0];
  questionIndex: number;
  total: number;
  selected: Personality | null;
  onSelect: (p: Personality) => void;
}) {
  return (
    <div style={{ width: "100%", maxWidth: "600px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <p style={{ color: "#555", fontSize: "12px", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase" }}>
          Personalidad Cafetera
        </p>
        <p style={{ color: "#555", fontSize: "13px" }}>
          {questionIndex + 1} / {total}
        </p>
      </div>

      <div style={{ display: "flex", gap: "6px", marginBottom: "40px" }}>
        {Array.from({ length: total }).map((_, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              height: "3px",
              borderRadius: "2px",
              background: i <= questionIndex ? "#c8ff00" : "#222",
              transition: "background 0.3s",
            }}
          />
        ))}
      </div>

      <div
        style={{
          background: "#111",
          border: "1px solid #222",
          borderRadius: "16px",
          padding: "40px",
        }}
      >
        <h2
          style={{
            fontSize: "clamp(18px, 3vw, 24px)",
            fontWeight: 700,
            color: "#fff",
            marginBottom: "32px",
            lineHeight: 1.3,
            letterSpacing: "-0.3px",
          }}
        >
          {question.question}
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {question.options.map((opt) => (
            <button
              key={opt.personality}
              onClick={() => onSelect(opt.personality)}
              style={{
                border: `1px solid ${selected === opt.personality ? "#c8ff00" : "#222"}`,
                background: selected === opt.personality ? "rgba(200,255,0,0.06)" : "transparent",
                borderRadius: "10px",
                padding: "16px 20px",
                cursor: "pointer",
                fontSize: "15px",
                fontWeight: 500,
                color: selected === opt.personality ? "#c8ff00" : "#888",
                textAlign: "left",
                display: "flex",
                alignItems: "center",
                gap: "14px",
                transition: "all 0.15s",
                width: "100%",
              }}
            >
              <span style={{ fontSize: "20px" }}>{opt.emoji}</span>
              {opt.text}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}

function ResultScreen({
  personality,
  onReset,
  onConfirm,
}: {
  personality: (typeof personalities)[Personality];
  onReset: () => void;
  onConfirm: () => void;
}) {
  const [confirmed, setConfirmed] = useState(false);

  if (confirmed) {
    const couponCode = `${personality.name.split(" ")[0].toUpperCase()}20`;
    return (
      <div style={{ textAlign: "center", maxWidth: "520px" }}>
        <div style={{ fontSize: "56px", marginBottom: "16px" }}>{personality.emoji}</div>
        <p style={{ color: "#c8ff00", fontSize: "12px", fontWeight: 700, letterSpacing: "3px", textTransform: "uppercase", marginBottom: "12px" }}>
          ¡Confirmado!
        </p>
        <h1 style={{ fontSize: "28px", fontWeight: 700, color: "#fff", marginBottom: "8px" }}>
          Eres un {personality.name}
        </h1>
        <p style={{ color: "#555", fontSize: "15px", marginBottom: "40px" }}>
          Tu café ideal: <span style={{ color: "#888" }}>{personality.coffee}</span>
        </p>

        {/* Coupon */}
        <div
          style={{
            background: "#111",
            border: "2px dashed #ff8c00",
            borderRadius: "16px",
            padding: "32px",
            marginBottom: "16px",
          }}
        >
          <p style={{ color: "#888", fontSize: "13px", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "2px" }}>
            Tu cupón de descuento
          </p>
          <div
            style={{
              background: "#0a0a0a",
              borderRadius: "10px",
              padding: "16px 24px",
              marginBottom: "16px",
              display: "inline-block",
            }}
          >
            <span style={{ color: "#ff8c00", fontSize: "28px", fontWeight: 700, letterSpacing: "6px" }}>
              {couponCode}
            </span>
          </div>
          <p style={{ color: "#fff", fontSize: "20px", fontWeight: 700, marginBottom: "8px" }}>
            20% de descuento
          </p>
          <p style={{ color: "#555", fontSize: "13px" }}>
            En tu próxima compra en Basecamp Coffee
          </p>
        </div>
        <p style={{ color: "#333", fontSize: "12px" }}>
          Válido por 30 días · Presentar en caja
        </p>
      </div>
    );
  }

  return (
    <div style={{ width: "100%", maxWidth: "560px" }}>
      <div
        style={{
          width: "100%",
          height: "220px",
          borderRadius: "16px",
          background: `linear-gradient(135deg, ${personality.color}22, ${personality.color}44)`,
          border: `1px solid ${personality.color}44`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "72px",
          marginBottom: "32px",
        }}
      >
        {personality.emoji}
      </div>

      <p style={{ color: "#c8ff00", fontSize: "12px", fontWeight: 700, letterSpacing: "3px", textTransform: "uppercase", marginBottom: "12px" }}>
        Tu personalidad cafetera
      </p>

      <h1
        style={{
          fontSize: "clamp(28px, 5vw, 40px)",
          fontWeight: 700,
          color: "#fff",
          marginBottom: "8px",
          letterSpacing: "-0.5px",
        }}
      >
        {personality.name}
      </h1>

      <p style={{ color: "#888", fontSize: "16px", marginBottom: "32px", fontStyle: "italic" }}>
        &ldquo;{personality.tagline}&rdquo;
      </p>

      <div
        style={{
          background: "#111",
          border: "1px solid #222",
          borderRadius: "12px",
          padding: "24px",
          marginBottom: "32px",
        }}
      >
        <p style={{ color: "#555", fontSize: "11px", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "8px" }}>
          Tu café ideal
        </p>
        <p style={{ color: "#fff", fontSize: "20px", fontWeight: 700 }}>{personality.coffee}</p>
      </div>

      <p style={{ color: "#888", fontSize: "14px", textAlign: "center", marginBottom: "16px" }}>
        ¿Te identificas con este resultado?
      </p>

      <div style={{ display: "flex", gap: "12px" }}>
        <button
          onClick={() => setConfirmed(true)}
          style={{
            flex: 1,
            background: "#c8ff00",
            color: "#0a0a0a",
            border: "none",
            borderRadius: "8px",
            padding: "14px",
            fontSize: "15px",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          Sí, soy así ✓
        </button>
        <button
          onClick={onReset}
          style={{
            flex: 1,
            background: "transparent",
            color: "#555",
            border: "1px solid #222",
            borderRadius: "8px",
            padding: "14px",
            fontSize: "15px",
            fontWeight: 500,
            cursor: "pointer",
          }}
        >
          No me convence →
        </button>
      </div>
    </div>
  );
}

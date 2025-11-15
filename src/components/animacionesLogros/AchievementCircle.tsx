"use client";
import React, { useEffect, useState } from "react";
import {
  motion,
  useAnimation,
  useMotionValue,
  animate,
  useMotionValueEvent,
} from "framer-motion";

interface AchievementCircleProps {
  progress?: number; // progreso actual (0 a 100)
  icon: string;      // emoji o icono
  label?: string;    // nombre del logro (opcional)
}

export default function AchievementCircle({
  progress = 0,
  icon,
  label,
}: AchievementCircleProps) {
  const controls = useAnimation();
  const count = useMotionValue(0); // siempre empieza en 0
  const [displayCount, setDisplayCount] = useState(0);
  const [currentProgress, setCurrentProgress] = useState<number>(0);
  const [level, setLevel] = useState<number>(1);
  const [message, setMessage] = useState<string | null>(null);
  const CIR = 283; // circunferencia aprox del círculo

  // sincroniza el número mostrado con la animación
  useMotionValueEvent(count, "change", (latest) => {
    setDisplayCount(Math.round(latest));
  });

  // función que anima el progreso del círculo y número
  const animateTo = (newProgress: number, duration = 0.6) => {
    controls.start({
      strokeDashoffset: CIR - (CIR * newProgress) / 100,
      transition: { duration, ease: "easeOut" },
    });

    animate(count, newProgress, { duration, ease: "easeOut" });
  };

  // cada click suma +1% de progreso
  const handleClick = async () => {
    if (currentProgress >= 100) return;

    const next = Math.min(100, currentProgress + 1);
    setCurrentProgress(next);
    animateTo(next);

    // cuando alcanza 100%, sube de nivel
    if (next === 100) {
      setTimeout(() => {
        const newLevel = level + 1;
        setMessage(`¡Nivel ${newLevel} alcanzado!`);
        setTimeout(() => {
          setLevel(newLevel);
          setCurrentProgress(0);
          animateTo(0, 0.5);
          setTimeout(() => setMessage(null), 1200);
        }, 900);
      }, 700);
    }
  };

  // inicializa en 0 siempre
  useEffect(() => {
    controls.set({ strokeDashoffset: CIR }); // todo gris
    count.set(0);
    setDisplayCount(0);
    setCurrentProgress(0);

    // si se pasa un progreso distinto de 0, se anima después
    if (progress > 0) {
      setTimeout(() => animateTo(progress, 0.8), 300);
    }
  }, [progress]);

  return (
    <div className="flex flex-col items-center gap-2">
      {/* Mensaje o nivel actual */}
      <div className="min-h-[20px]">
        {message ? (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="text-sm font-semibold text-green-600"
          >
            {message}
          </motion.div>
        ) : (
          <div className="text-sm text-gray-600">Nivel {level}</div>
        )}
      </div>

      {/* Círculo principal */}
      <motion.div
        className="flex flex-col items-center"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="relative w-28 h-28">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            {/* fondo gris */}
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke="#e5e7eb"
              strokeWidth="10"
              fill="none"
            />
            {/* progreso azul */}
            <motion.circle
              cx="50"
              cy="50"
              r="45"
              stroke="#3b82f6"
              strokeWidth="10"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={CIR}
              strokeDashoffset={CIR}
              animate={controls}
              style={{ transformOrigin: "50% 50%", rotate: -90 }}
            />
          </svg>

          {/* icono central */}
          <div className="absolute inset-0 flex items-center justify-center text-3xl select-none">
            {icon}
          </div>
        </div>

        {/* porcentaje */}
        <div className="mt-2 text-sm font-semibold text-gray-700">
          {displayCount}%
        </div>

        {/* etiqueta del logro */}
        {label && <div className="text-xs text-gray-500 mt-1">{label}</div>}
      </motion.div>

      {/* botón para sumar progreso manual */}
      <button
        onClick={handleClick}
        className="mt-2 px-3 py-1 rounded-full bg-blue-600 text-white text-sm hover:bg-blue-700 active:scale-95 transition"
      >
        Ganar +1%
      </button>
    </div>
  );
}

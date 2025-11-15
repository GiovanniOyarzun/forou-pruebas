"use client";
import AchievementCircle from "@/components/animacionesLogros/AchievementCircle";

export default function Logros() {
  // Simulación de progreso
  const porcentajeLikes = 80; 
  const porcentajePosts = 10;
  const porcentajeRespuestas = 10;

  return (
    <main className="p-8 flex gap-8 justify-center">
      <AchievementCircle icon="🔥" label="Likes recibidos" progress={porcentajeLikes} />
      <AchievementCircle icon="📝" label="Posts creados" progress={porcentajePosts} />
      <AchievementCircle icon="💬" label="Respuestas hechas" progress={porcentajeRespuestas} />
    </main>
  );
}

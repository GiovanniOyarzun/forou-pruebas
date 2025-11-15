"use client"

import { useSavedVideos } from "@/hooks/useSavedVideos"
import { Trash2, HeartCrack } from "lucide-react"
import { useRouter } from "next/navigation"

export default function SavedLikePage() {
  const { myVideos, likedVideos, loading, removeLike, deleteVideo } = useSavedVideos()
  const router = useRouter()

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <h1 className="text-xl font-semibold text-gray-600">Cargando...</h1>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex justify-center py-10 bg-gray-200">
      
      {/* 🔥 CUADRO MÁS CHICO DE ALTURA */}
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl p-6 relative max-h-[540px]">

        <h1 className="text-2xl font-bold text-gray-900 text-center mb-6">
          Mis Favoritos
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Mis videos */}
          <section className="bg-gray-50 p-4 rounded-xl shadow-inner max-h-52 overflow-y-auto">
            <h2 className="text-xl font-semibold mb-3 text-center">Mis Videos</h2>

            {myVideos.length === 0 ? (
              <p className="text-gray-500 text-center">No has subido videos.</p>
            ) : (
              <ul className="divide-y divide-gray-300">
                {myVideos.map((v) => (
                  <li key={v.id} className="flex justify-between items-center py-2">

                    <button
                      onClick={() => {
                        const currentY = window.scrollY
                        router.push(`/videos/${v.id}`)
                        setTimeout(() => {
                          window.scrollTo(0, currentY)
                        }, 50)
                      }}
                      className="text-blue-600 hover:text-blue-800 truncate flex-1 text-left pr-3"
                    >
                      {v.title}
                    </button>

                    <button
                      onClick={() => deleteVideo(v.id)}
                      className="hover:bg-red-100 p-1 rounded transition"
                    >
                      <Trash2 className="w-5 h-5 text-red-600" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Likes */}
          <section className="bg-gray-50 p-4 rounded-xl shadow-inner max-h-52 overflow-y-auto">
            <h2 className="text-xl font-semibold mb-3 text-center">Videos que me gustaron</h2>

            {likedVideos.length === 0 ? (
              <p className="text-gray-500 text-center">Aún no has dado like.</p>
            ) : (
              <ul className="divide-y divide-gray-300">
                {likedVideos.map((v) => (
                  <li key={v.id} className="flex justify-between items-center py-2">

                    <button
                      onClick={() => {
                        const currentY = window.scrollY
                        router.push(`/videos/${v.id}`)
                        setTimeout(() => {
                          window.scrollTo(0, currentY)
                        }, 50)
                      }}
                      className="text-blue-600 hover:text-blue-800 truncate flex-1 text-left pr-3"
                    >
                      {v.title}
                    </button>

                    <button
                      onClick={() => removeLike(v.id, v.likes)}
                      className="hover:bg-pink-100 p-1 rounded transition"
                    >
                      <HeartCrack className="w-5 h-5 text-pink-500" />
                    </button>

                  </li>
                ))}
              </ul>
            )}
          </section>

        </div>
      </div>
    </div>
  )
}

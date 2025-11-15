import { initializeApp } from "firebase/app";
import {
  getAuth,
  GithubAuthProvider,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import {
  getFirestore,
  doc,
  setDoc,
  getDoc
} from "firebase/firestore";
import { getStorage } from "firebase/storage";

// ⚙️ Configuración Firebase (tuya, corregida)
const firebaseConfig = {
  apiKey: "AIzaSyAyEbkd3WXTvOdWbQCc0_BJLuUuM_SeIlo",
  authDomain: "forou-capstone.firebaseapp.com",
  projectId: "forou-capstone",
  storageBucket: "gs://forou-capstone.firebasestorage.app",
  messagingSenderId: "249803577755",
  appId: "1:249803577755:web:d685afaa3ddf25e44a293e",
  measurementId: "G-2TC7VEP0TM"
};

// 🚀 Inicializar app
export const app = initializeApp(firebaseConfig);

// 🔐 Inicializar servicios
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// 🧩 Crear usuario si no existe
async function createUserIfNotExists(user: any) {
  try {
    const userRef = doc(db, "users", user.uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      await setDoc(userRef, {
        uid: user.uid,
        displayName: user.displayName || "Sin nombre",
        email: user.email || "Sin correo",
        photoURL: user.photoURL || "",
        createdAt: new Date().toISOString()
      });
      console.log("✅ Usuario creado en Firestore");
    } else {
      console.log("📁 Usuario ya existe en Firestore");
    }
  } catch (error) {
    console.error("❌ Error creando usuario:", error);
  }
}

// 🔑 Login con Google
export const loginWithGoogle = async () => {
  const provider = new GoogleAuthProvider();
  try {
    // Evita abrir otro popup si ya hay un usuario autenticado
    if (auth.currentUser) {
      console.log("Ya hay un usuario autenticado");
      return auth.currentUser;
    }

    const result = await signInWithPopup(auth, provider);
    await createUserIfNotExists(result.user);
    return result.user;

  } catch (error: any) {
    if (error.code === "auth/cancelled-popup-request" || error.code === "auth/popup-closed-by-user") {
      console.warn("Inicio de sesión cancelado por el usuario o popup duplicado");
      return null;
    }

    console.error("❌ Error al iniciar sesión con Google:", error);
    throw error;
  }
};

// 🐙 Login con GitHub
export const loginWithGithub = async () => {
  const provider = new GithubAuthProvider();
  try {
    if (auth.currentUser) {
      console.log("Ya hay un usuario autenticado");
      return auth.currentUser;
    }

    const result = await signInWithPopup(auth, provider);
    await createUserIfNotExists(result.user);
    return result.user;

  } catch (error: any) {
    if (error.code === "auth/cancelled-popup-request" || error.code === "auth/popup-closed-by-user") {
      console.warn("Inicio de sesión cancelado por el usuario o popup duplicado");
      return null;
    }

    console.error("❌ Error al iniciar sesión con GitHub:", error);
    throw error;
  }
};

// 🚪 Logout (con redirección)
export const logout = async (router: any) => {
  try {
    await signOut(auth);
    router.push("/");
    console.log("👋 Sesión cerrada correctamente");
  } catch (error) {
    console.error("❌ Error al cerrar sesión:", error);
  }
};

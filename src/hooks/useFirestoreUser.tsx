'use client'

import { useEffect, useState } from 'react'
import { doc, onSnapshot } from 'firebase/firestore'
import { db } from '@/firebase/client'
import { useUser } from './useUser'

export function useFirestoreUser() {
  const { user } = useUser()
  const [firestoreUser, setFirestoreUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      setFirestoreUser(null)
      setLoading(false)
      return
    }

    const userRef = doc(db, 'users', user.uid)

    const unsubscribe = onSnapshot(
      userRef,
      (snap) => {
        if (snap.exists()) {
          setFirestoreUser({ id: snap.id, ...snap.data() })
        }
        setLoading(false)
      },
      (err) => {
        console.error("Error Firestore:", err)
        setLoading(false)
      }
    )

    return () => unsubscribe()
  }, [user])

  return { firestoreUser, loading }
}

import { db } from "../firebase"
import { doc, getDoc, setDoc, arrayUnion, arrayRemove, updateDoc } from "firebase/firestore";

const ensureUserDoc = async (userId) => {
  const doc = doc(db, "users", userId);
  const user = await getDoc(ref);
  if (!user.exists()) {
    await setDoc(doc, { watchlist: [], watchHistory: [] });
  }
  return doc;
};

export const getUserData = async (userId) => {
    const doc = doc(db, "users", userId);
    const user = await getDoc(ref);
    if (!user.exists()) return { watchlist: [], watchHistory: [] };
    return user.data();
}

export const addToWatchlist = async (userId, title) => {
  const doc = await ensureUserDoc(userId);
  await updateDoc(doc, {
    watchlist: arrayUnion({
      id: title.id,
      primaryTitle: title.primaryTitle,
      primaryImage: title.primaryImage ?? null,
    }),
  });
};

export const removeFromWatchlist = async (userId, titleId) => {
  const doc = doc(db, "users", userId);
  const user = await getDoc(ref);
  if (!user.exists()) return;
 
  const current = user.data().watchlist ?? [];
  const updated = current.filter((item) => item.id !== titleId);
 
  await updateDoc(doc, { watchlist: updated });
};

export const addToHistory = async (userId, title) => {
  const doc = await ensureUserDoc(userId);
  await updateDoc(doc, {
    watchHistory: arrayUnion({
      id: title.id,
      primaryTitle: title.primaryTitle,
      primaryImage: title.primaryImage ?? null,
      watchedAt: new Date().toISOString(),
    }),
  });
};
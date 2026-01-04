import { db } from "./firebase";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";

const mealCollection = collection(db, "meals");

export const addMeal = async (meal) => {
  await addDoc(mealCollection, meal);
};

export const getMeals = async () => {
  const snapshot = await getDocs(mealCollection);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const deleteMeal = async (id) => {
  await deleteDoc(doc(db, "meals", id));
};

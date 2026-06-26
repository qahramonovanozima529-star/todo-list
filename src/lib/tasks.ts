import { db } from "@/src/lib/firebase";
import type { TaskFormValues, TodoTask } from "@/src/types";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";

const tasksCollection = collection(db, "tasks");

export function subscribeToUserTasks(
  userId: string,
  onChange: (tasks: TodoTask[]) => void,
  onError: (error: Error) => void,
) {
  const tasksQuery = query(
    tasksCollection,
    where("userId", "==", userId),
    orderBy("createdAt", "desc"),
  );

  return onSnapshot(
    tasksQuery,
    (snapshot) => {
      onChange(
        snapshot.docs.map((taskDoc) => ({
          id: taskDoc.id,
          ...(taskDoc.data() as Omit<TodoTask, "id">),
        })),
      );
    },
    onError,
  );
}

export async function createTask(userId: string, values: TaskFormValues) {
  await addDoc(tasksCollection, {
    ...values,
    userId,
    completed: false,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function updateTask(taskId: string, values: Partial<TaskFormValues>) {
  await updateDoc(doc(db, "tasks", taskId), {
    ...values,
    updatedAt: serverTimestamp(),
  });
}

export async function toggleTask(task: TodoTask) {
  await updateDoc(doc(db, "tasks", task.id), {
    completed: !task.completed,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteTask(taskId: string) {
  await deleteDoc(doc(db, "tasks", taskId));
}

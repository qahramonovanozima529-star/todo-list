import type { Timestamp } from "firebase/firestore";

export type Priority = "low" | "medium" | "high";

export type UserProfile = {
  uid: string;
  nickname: string;
  email: string;
  phone: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
};

export type TodoTask = {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: string;
  priority: Priority;
  dueDate: string;
  completed: boolean;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
};

export type TaskFormValues = Omit<
  TodoTask,
  "id" | "userId" | "completed" | "createdAt" | "updatedAt"
>;

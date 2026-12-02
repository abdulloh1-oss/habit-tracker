"use server";

import { cookies } from "next/headers";
import { HabitModel } from "./lib/types";

async function AddHabit(formData: FormData) {
  const data = { ...Object.fromEntries(formData), id: crypto.randomUUID() };
  const cookieStore = await cookies();

  const oldHabits = cookieStore.get("habits")?.value;

  const habits = oldHabits ? JSON.parse(oldHabits) : [];

  habits.push(data);

  cookieStore.set("habits", JSON.stringify(habits));

  console.log(habits);
}

async function DeleteHabit(id: string) {
  const cookieStore = await cookies();
  const oldHabits = cookieStore.get("habits")?.value;
  const habits = oldHabits ? JSON.parse(oldHabits) : [];

  // this function retains data where the item's ID is not equal to the given ID
  const UpdateHabits = habits.filter((item: HabitModel) => {
    return item.id !== id;
  });

  cookieStore.set("habits", JSON.stringify(UpdateHabits));
}

async function UpdateHabit(formData: HabitModel) {
  const cookieStore = await cookies();
  const oldHabits = cookieStore.get("habits")?.value;
  const habits = oldHabits ? JSON.parse(oldHabits) : [];

  const UpdateHabit = habits.filter();
}
async function GetHabits() {
  const cookieStore = await cookies();

  return cookieStore.get("habits")?.value;
}

export { AddHabit, GetHabits, DeleteHabit };

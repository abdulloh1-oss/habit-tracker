"use server";

import { cookies } from "next/headers";

async function AddHabit(formData: FormData) {
  const data = { ...Object.fromEntries(formData), id: crypto.randomUUID() };
  const cookieStore = await cookies();

  const oldHabits = cookieStore.get("habits")?.value;

  const habits = oldHabits ? JSON.parse(oldHabits) : [];

  habits.push(data);

  cookieStore.set("habits", JSON.stringify(habits));

  console.log(habits);
}
export { AddHabit };

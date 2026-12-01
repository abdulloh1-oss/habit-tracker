import { AddHabit } from "@/app/acitons";
import { Suspense } from "react";

const XATO_XABARLARI: Record<string, string> = {
  "otmish-sana": "Boshlanish sanasi bugundan oldin bo'lmaydi",
  "bosh-nom": "Odat nomini kiriting",
};

async function NewHabitPage({ searchParams }: Promise<{ xato?: string }>) {
  return (
    <div className="mx-auto my-12 max-w-md px-4">
      <form
        action={AddHabit}
        className="flex flex-col gap-5 rounded-2xl border border-gray-200 bg-white p-7 shadow-xl shadow-black/5"
      >
        <h1 className="text-xl font-bold text-gray-900">Yangi odat</h1>
        <Suspense fallback={null}>
          <XatoXabari searchParams={searchParams} />
        </Suspense>
        <div>
          <label
            htmlFor="title"
            className="mb-1.5 block text-sm font-semibold text-gray-700"
          >
            Nomi
          </label>
          <input
            id="title"
            name="title"
            placeholder="Masalan: Kitob o'qish"
            className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-3.5 py-3 text-base text-gray-900 placeholder:text-gray-400 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15"
          />
        </div>

        <div>
          <label
            htmlFor="emoji"
            className="mb-1.5 block text-sm font-semibold text-gray-700"
          >
            Emoji
          </label>
          <input
            id="emoji"
            name="emoji"
            placeholder="📚"
            className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-3.5 py-3 text-base text-gray-900 placeholder:text-gray-400 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15"
          />
        </div>

        <div>
          <label
            htmlFor="goal"
            className="mb-1.5 block text-sm font-semibold text-gray-700"
          >
            Haftada necha marta
          </label>
          <input
            id="goal"
            name="goal"
            type="number"
            min={1}
            max={7}
            defaultValue={3}
            className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-3.5 py-3 text-base text-gray-900 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15"
          />
        </div>

        <div>
          <label
            htmlFor="start"
            className="mb-1.5 block text-sm font-semibold text-gray-700"
          >
            Boshlanish sanasi
          </label>
          <input
            id="start"
            name="start"
            type="date"
            className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-3.5 py-3 text-base text-gray-900 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15"
          />
        </div>

        <button
          type="submit"
          className="rounded-xl bg-indigo-600 px-4 py-3 text-base font-semibold text-white transition hover:bg-indigo-700 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/30 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Qo'shish
        </button>
      </form>
    </div>
  );
}

async function XatoXabari({ searchParams }: Props) {
  const { xato } = await searchParams;
  const xabar = xato ? XATO_XABARLARI[xato] : null;

  if (!xabar) return null;
  return <div role="alert">{xabar}</div>;
}

export default NewHabitPage;

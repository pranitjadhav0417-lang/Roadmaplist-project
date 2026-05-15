function greetingLabel() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

type Props = {
  displayName?: string;
};

export default function GreetingHero({ displayName = "Learner" }: Props) {
  return (
    <section className="px-4 pt-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-[28px] border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          {greetingLabel()}, <span className="text-gray-900">{displayName}</span>
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-gray-600 sm:text-base">
          Set your learning goals for the week. Update{" "}
          <button type="button" className="font-semibold text-sky-600 hover:underline">
            Edit goal
          </button>
          ,{" "}
          <button type="button" className="font-semibold text-sky-600 hover:underline">
            Time availability
          </button>
          , and{" "}
          <button type="button" className="font-semibold text-sky-600 hover:underline">
            Skill interest
          </button>{" "}
          so we can tailor roadmaps for you.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="text-sm font-medium text-gray-800">Know Your Learner Type</span>
          <button
            type="button"
            className="rounded-full bg-amber-400 px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-amber-500"
          >
            View report
          </button>
        </div>
      </div>
    </section>
  );
}

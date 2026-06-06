export default function ProblemStatement() {
  const challenges = [
    {
      title: "Scattered customer data",
      description:
        "Profile, transactions, interactions, and preferences live in separate tables — hard to query manually.",
    },
    {
      title: "Slow lead identification",
      description:
        "RMs spend hours filtering spreadsheets instead of focusing on high-intent customers.",
    },
    {
      title: "Generic outreach",
      description:
        "Mass messages ignore credit profile, past conversations, and communication preferences.",
    },
  ];

  const solutions = [
    {
      step: "1",
      title: "Ask in natural language",
      description:
        'Type queries like "Find high-value customers likely to convert for a personal loan this month."',
    },
    {
      step: "2",
      title: "AI retrieves & ranks leads",
      description:
        "Text-to-SQL fetches Customer 360 data, scores each lead, and explains why they were selected.",
    },
    {
      step: "3",
      title: "RM reviews & selects",
      description:
        "You choose which customers to contact — no messages are sent automatically.",
    },
    {
      step: "4",
      title: "Personalized WhatsApp drafts",
      description:
        "AI generates short, compliant outreach using memory, product fit, and language preferences.",
    },
  ];

  return (
    <section className="space-y-8">
      <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
          Problem Statement
        </p>
        <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
          Helping Relationship Managers find the right customers, faster
        </h2>
        <p className="mt-4 max-w-3xl text-slate-600 leading-relaxed">
          Banks sit on rich customer data but RMs lack a simple way to turn it
          into actionable leads. This POC demonstrates an{" "}
          <strong className="font-semibold text-slate-800">
            agentic AI workflow
          </strong>{" "}
          that understands RM intent, queries a consolidated Customer 360 view,
          ranks leads with explainable scoring, and generates personalized
          WhatsApp outreach — only after the RM approves.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {challenges.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-red-100 bg-red-50/50 p-5"
          >
            <p className="text-xs font-semibold uppercase text-red-600">
              Challenge
            </p>
            <h3 className="mt-1 font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{item.description}</p>
          </div>
        ))}
      </div>

      <div>
        <h3 className="text-lg font-semibold text-slate-900">
          How this assistant solves it
        </h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-700 text-sm font-bold text-white">
                {item.step}
              </span>
              <h4 className="mt-3 font-semibold text-slate-900">{item.title}</h4>
              <p className="mt-2 text-sm text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 px-5 py-4">
        <p className="text-sm text-emerald-900">
          <span className="font-semibold">Demo tip:</span> Use the chatbox below
          to search leads, then visit{" "}
          <span className="font-medium">Database Explorer</span> to see the raw
          tables powering the AI pipeline.
        </p>
      </div> */}
    </section>
  );
}

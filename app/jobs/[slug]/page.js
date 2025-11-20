import { notFound } from "next/navigation";
import { getJobBySlug } from "@/data/jobs";

export async function generateMetadata({ params }) {
  const job = getJobBySlug(params.slug);
  if (!job) return { title: "Role not found | bloq" };
  return { title: `${job.title} | bloq` };
}

export default function JobDetail({ params }) {
  const job = getJobBySlug(params.slug);
  if (!job) return notFound();

  return (
    <div className="space-y-10">
      <header className="glass rounded-2xl p-8">
        <div className="flex items-start justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold text-bloq-900">{job.title}</h1>
            <p className="mt-2 text-bloq-700">{job.location}</p>
            <p className="mt-4 text-bloq-800/80 max-w-2xl">{job.intro}</p>
          </div>
          <a href="#apply" className="btn-primary">Apply</a>
        </div>
      </header>

      <section className="grid md:grid-cols-3 gap-6">
        <div className="glass rounded-xl p-6 md:col-span-2">
          <h2 className="text-xl font-semibold text-bloq-900">What you?ll do</h2>
          <ul className="mt-3 list-disc pl-6 space-y-1 text-bloq-800/90">
            {job.responsibilities.map((r) => <li key={r}>{r}</li>)}
          </ul>

          <h2 className="mt-6 text-xl font-semibold text-bloq-900">What we?re looking for</h2>
          <ul className="mt-3 list-disc pl-6 space-y-1 text-bloq-800/90">
            {job.requirements.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </div>
        <aside className="glass rounded-xl p-6">
          <h3 className="text-lg font-semibold text-bloq-900">Team</h3>
          <p className="mt-1 text-bloq-800/80">{job.team}</p>
          <h3 className="mt-4 text-lg font-semibold text-bloq-900">Location</h3>
          <p className="mt-1 text-bloq-800/80">{job.location}</p>
          <a href="#apply" className="mt-6 btn-outline w-full text-center">Apply now</a>
        </aside>
      </section>

      <section className="glass rounded-2xl p-8">
        <h2 className="text-2xl font-semibold text-bloq-900">Assignment: {job.assignment.title}</h2>
        <p className="mt-2 text-bloq-800/90 max-w-3xl">{job.assignment.description}</p>
        <h3 className="mt-4 font-semibold text-bloq-900">Deliverables</h3>
        <ul className="mt-2 list-disc pl-6 space-y-1 text-bloq-800/90">
          {job.assignment.deliverables.map((d) => <li key={d}>{d}</li>)}
        </ul>
        <h3 className="mt-4 font-semibold text-bloq-900">Submission</h3>
        <p className="mt-1 text-bloq-800/90">{job.assignment.submission}</p>
      </section>

      <section id="apply" className="glass rounded-2xl p-8">
        <h2 className="text-2xl font-semibold text-bloq-900">Apply for this role</h2>
        <ApplicationForm role={job.title} slug={job.slug} />
      </section>
    </div>
  );
}

function ApplicationForm({ role, slug }) {
  async function onSubmit(formData) {
    const res = await fetch("/api/apply", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        role,
        slug,
        name: formData.get("name"),
        email: formData.get("email"),
        resume: formData.get("resume"),
        cover: formData.get("cover"),
        github: formData.get("github"),
      }),
    });
    const json = await res.json();
    alert(json.message || "Application submitted.");
  }

  return (
    <form action={onSubmit} className="mt-6 grid gap-4 md:grid-cols-2">
      <div className="md:col-span-1">
        <label className="block text-sm font-medium text-bloq-800/90">Full name</label>
        <input name="name" required className="mt-1 w-full rounded-lg border border-bloq-200 bg-white/70 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-bloq-400" />
      </div>
      <div className="md:col-span-1">
        <label className="block text-sm font-medium text-bloq-800/90">Email</label>
        <input type="email" name="email" required className="mt-1 w-full rounded-lg border border-bloq-200 bg-white/70 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-bloq-400" />
      </div>
      <div className="md:col-span-1">
        <label className="block text-sm font-medium text-bloq-800/90">Resume/CV link</label>
        <input name="resume" placeholder="https://..." className="mt-1 w-full rounded-lg border border-bloq-200 bg-white/70 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-bloq-400" />
      </div>
      <div className="md:col-span-1">
        <label className="block text-sm font-medium text-bloq-800/90">GitHub</label>
        <input name="github" placeholder="https://github.com/you" className="mt-1 w-full rounded-lg border border-bloq-200 bg-white/70 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-bloq-400" />
      </div>
      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-bloq-800/90">Cover letter</label>
        <textarea name="cover" rows={5} className="mt-1 w-full rounded-lg border border-bloq-200 bg-white/70 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-bloq-400" />
      </div>
      <div className="md:col-span-2">
        <button type="submit" className="btn-primary w-full md:w-auto">Submit application</button>
      </div>
    </form>
  );
}


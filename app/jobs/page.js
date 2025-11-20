import Link from "next/link";
import { jobs } from "@/data/jobs";

export const metadata = {
  title: "Open Roles | bloq",
};

export default function JobsPage() {
  return (
    <div>
      <h1 className="text-3xl md:text-4xl font-bold text-bloq-900">Open Roles</h1>
      <p className="mt-2 text-bloq-800/80">
        Each role includes an assignment to help us understand your approach and problem-solving.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {jobs.map((job) => (
          <Link key={job.slug} href={`/jobs/${job.slug}`} className="glass rounded-xl p-6 hover:shadow-glow transition block">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-bloq-900">{job.title}</h2>
              <span className="text-xs uppercase tracking-wider text-bloq-700/70">{job.team}</span>
            </div>
            <p className="mt-2 text-sm text-bloq-700">{job.location}</p>
            <p className="mt-3 text-bloq-800/80 line-clamp-2">{job.intro}</p>
            <div className="mt-4 inline-flex items-center gap-2 text-bloq-700">
              <span>View details</span>
              <svg width="16" height="16" viewBox="0 0 24 24" className="opacity-80" aria-hidden="true">
                <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}


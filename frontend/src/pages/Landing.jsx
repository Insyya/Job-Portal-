import { Link } from 'react-router-dom'

const roles = [
  {
    icon: '💼',
    title: "I'm hiring",
    text: 'Post jobs, review applicants and shortlist the best candidates.',
    button: 'Sign up as Employer',
    role: 'employer',
  },
  {
    icon: '🔍',
    title: "I'm looking for a job",
    text: 'Search jobs, upload your resume, apply and track your status.',
    button: 'Sign up as Job Seeker',
    role: 'job_seeker',
  },
]

const steps = [
  { title: 'Create an account', text: 'Sign up as an employer or a job seeker.' },
  { title: 'Post or find jobs', text: 'Use search and filters to find the right match.' },
  { title: 'Apply and track', text: 'Follow every application from your dashboard.' },
]

export default function Landing() {
  return (
    <>
      {/* Hero */}
      <section className="px-5 pt-20 pb-12 text-center">
        <h1 className="mx-auto max-w-3xl text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl">
          Find your next job.
          <br />
          <span className="text-blue-600">Hire your next star.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
          One place for employers to post jobs and manage applicants, and for job seekers to
          search, apply and track their applications.
        </p>
      </section>

      {/* Role cards */}
      <section className="px-5">
        <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
          {roles.map((r) => (
            <div
              key={r.role}
              className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm transition hover:shadow-md"
            >
              <div className="text-5xl">{r.icon}</div>
              <h2 className="mt-3 text-2xl font-bold text-gray-900">{r.title}</h2>
              <p className="mt-2 mb-6 text-gray-600">{r.text}</p>
              <Link
                to={`/signup?role=${r.role}`}
                className="inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
              >
                {r.button}
              </Link>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-blue-600 hover:underline">
            Sign in
          </Link>
        </p>
      </section>

      {/* How it works */}
      <section className="px-5 py-20">
        <h2 className="text-center text-3xl font-bold text-gray-900">How it works</h2>
        <div className="mx-auto mt-10 grid max-w-5xl gap-6 sm:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-lg font-bold text-blue-600">
                {i + 1}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">{s.title}</h3>
              <p className="mt-1 text-gray-600">{s.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

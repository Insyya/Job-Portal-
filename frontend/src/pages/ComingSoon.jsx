import { Link } from 'react-router-dom'

export default function ComingSoon({ title, children }) {
  return (
    <section className="flex flex-col items-center px-5 py-24 text-center">
      <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
      <div className="mt-3 max-w-md text-gray-600">{children}</div>
      <Link to="/" className="mt-8 font-semibold text-blue-600 hover:underline">
        ← Back to home
      </Link>
    </section>
  )
}

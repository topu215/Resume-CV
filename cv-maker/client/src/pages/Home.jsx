import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const Home = () => (
  <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
    <div className="grid items-center gap-12 lg:grid-cols-2">
      <div>
        <span className="inline-block rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700">
          MERN · JWT · Tailwind · Vite
        </span>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Build a polished CV in{' '}
          <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            minutes
          </span>
          .
        </h1>
        <p className="mt-4 text-lg text-slate-600">
          A full-stack resume maker with live preview, three professional
          templates, secure JWT auth, and one-click PDF export.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/builder" className="btn-primary">
            Start Building
          </Link>
          <Link to="/register" className="btn-secondary">
            Create Account
          </Link>
        </div>
        <ul className="mt-8 grid grid-cols-1 gap-3 text-sm text-slate-600 sm:grid-cols-3">
          <li className="flex items-center gap-2">
            <span className="text-indigo-600">✓</span> Live preview
          </li>
          <li className="flex items-center gap-2">
            <span className="text-indigo-600">✓</span> 3 templates
          </li>
          <li className="flex items-center gap-2">
            <span className="text-indigo-600">✓</span> PDF download
          </li>
          <li className="flex items-center gap-2">
            <span className="text-indigo-600">✓</span> JWT auth
          </li>
          <li className="flex items-center gap-2">
            <span className="text-indigo-600">✓</span> Save to MongoDB
          </li>
          <li className="flex items-center gap-2">
            <span className="text-indigo-600">✓</span> Mobile-ready
          </li>
        </ul>
      </div>

      <div className="relative">
        <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 p-6 shadow-2xl">
          <div className="rounded-xl bg-white p-6 text-slate-800">
            <div className="mb-3 flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500" />
              <div>
                <p className="font-semibold">Your Name</p>
                <p className="text-xs text-slate-500">
                  your.email@example.com
                </p>
              </div>
            </div>
            <div className="space-y-2 text-xs">
              <div className="h-2 rounded bg-slate-200" />
              <div className="h-2 w-5/6 rounded bg-slate-200" />
              <div className="h-2 w-2/3 rounded bg-slate-200" />
            </div>
            <div className="mt-4 flex flex-wrap gap-1">
              {['React', 'Node.js', 'MongoDB', 'Tailwind'].map((s) => (
                <span
                  key={s}
                  className="rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-medium text-indigo-700"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Home;
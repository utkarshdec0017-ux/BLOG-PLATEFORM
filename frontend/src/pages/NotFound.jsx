import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="panel mx-auto max-w-lg text-center">
      <h1 className="text-3xl font-black">Page not found</h1>
      <Link className="btn-primary mt-5" to="/">Go home</Link>
    </section>
  );
}

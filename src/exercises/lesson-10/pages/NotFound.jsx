import { Link, useLocation } from 'react-router-dom';
import { BASE } from '../paths.js';

export default function NotFound() {
  const { pathname } = useLocation();

  return (
    <section>
      <h2>404: Not Found</h2>
      <p>
        No page exists at: <code>{pathname}</code>
      </p>
      <Link to={BASE}>Go Home</Link>
    </section>
  );
}

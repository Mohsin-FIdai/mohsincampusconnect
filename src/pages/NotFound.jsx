import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="not-found">
      <div className="panel not-found__card">
        <span className="not-found__code">404</span>
        <h2>Page Not Found</h2>
        <p>The academic portal page you requested does not exist.</p>
        <Link to="/" className="btn btn--primary">
          <Home size={16} />
          <span>Back to Dashboard</span>
        </Link>
      </div>
    </div>
  );
}

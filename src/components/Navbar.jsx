import { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Bell, Menu, Search, CalendarClock, AlertCircle } from 'lucide-react';
import { useStudent } from '../context/StudentContext';
import { getTodayISO, isAssignmentOverdue, formatReadableDate } from '../utils/academicUtils';

const PAGE_TITLES = {
  '/': 'Dashboard',
  '/courses': 'Courses',
  '/assignments': 'Assignments',
  '/planner': 'Study Planner',
  '/resources': 'Academic Resources',
};

export default function Navbar({ onMenuClick }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { assignments, studySessions } = useStudent();

  const [showNotifications, setShowNotifications] = useState(false);
  const [quickQuery, setQuickQuery] = useState('');
  const dropdownRef = useRef(null);

  const pageTitle = PAGE_TITLES[pathname] || 'CampusConnect';
  const todayISO = getTodayISO();

  const overdueItems = assignments.filter((item) => isAssignmentOverdue(item));
  const pendingTodaySessions = studySessions.filter(
    (s) => s.date === todayISO && !s.completed
  );
  const alertCount = overdueItems.length + pendingTodaySessions.length;

  useEffect(() => {
    function handleOutsideClick(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const trimmed = quickQuery.trim();
    if (!trimmed) return;
    navigate(`/resources?q=${encodeURIComponent(trimmed)}`);
    setQuickQuery('');
  };

  return (
    <header className="navbar">
      <div className="navbar__left">
        <button
          type="button"
          className="navbar__menu-btn"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>
        <h1 className="navbar__title">{pageTitle}</h1>
      </div>

      <div className="navbar__right">
        <form className="navbar__search" onSubmit={handleQuickSearch}>
          <Search size={16} className="navbar__search-icon" />
          <input
            type="search"
            value={quickQuery}
            onChange={(e) => setQuickQuery(e.target.value)}
            placeholder="Search library books..."
            aria-label="Quick search library books"
          />
        </form>

        <div className="navbar__notif-wrapper" ref={dropdownRef}>
          <button
            type="button"
            className="navbar__icon-btn"
            onClick={() => setShowNotifications((prev) => !prev)}
            aria-label="Toggle notifications"
            aria-expanded={showNotifications}
          >
            <Bell size={18} />
            {alertCount > 0 && <span className="navbar__badge">{alertCount}</span>}
          </button>

          {showNotifications && (
            <div className="navbar__dropdown" role="region" aria-label="Academic Alerts">
              <div className="navbar__dropdown-header">
                <span>Academic Alerts</span>
                <span className="navbar__dropdown-count">{alertCount} active</span>
              </div>

              {alertCount === 0 ? (
                <p className="navbar__dropdown-empty">You are all caught up for today.</p>
              ) : (
                <ul className="navbar__dropdown-list">
                  {overdueItems.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        className="navbar__dropdown-item"
                        onClick={() => {
                          setShowNotifications(false);
                          navigate('/assignments');
                        }}
                      >
                        <AlertCircle size={16} className="text-danger" />
                        <div>
                          <strong>{item.title}</strong>
                          <span>Overdue since {formatReadableDate(item.dueDate)}</span>
                        </div>
                      </button>
                    </li>
                  ))}
                  {pendingTodaySessions.map((session) => (
                    <li key={session.id}>
                      <button
                        type="button"
                        className="navbar__dropdown-item"
                        onClick={() => {
                          setShowNotifications(false);
                          navigate('/planner');
                        }}
                      >
                        <CalendarClock size={16} className="text-accent" />
                        <div>
                          <strong>{session.subject}</strong>
                          <span>
                            Today, {session.startTime} – {session.endTime}
                          </span>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        <div className="navbar__student" title="Mohsin — BS Computer Science">
          <div className="navbar__avatar">M</div>
          <div className="navbar__student-text">
            <span className="navbar__student-name">Mohsin</span>
            <span className="navbar__student-role">Student</span>
          </div>
        </div>
      </div>
    </header>
  );
}

import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  ClipboardList,
  CalendarDays,
  Library,
  GraduationCap,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useStudent } from '../context/StudentContext';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/courses', label: 'Courses', icon: BookOpen },
  { to: '/assignments', label: 'Assignments', icon: ClipboardList },
  { to: '/planner', label: 'Study Planner', icon: CalendarDays },
  { to: '/resources', label: 'Resources', icon: Library },
];

export default function Sidebar({ isOpen, onClose }) {
  const { compactMode, toggleCompactMode } = useStudent();

  return (
    <>
      {isOpen && <div className="sidebar-backdrop" onClick={onClose} aria-hidden="true" />}
      <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`} aria-label="Primary Navigation">
        <div className="sidebar__header">
          <div className="sidebar__brand">
            <div className="sidebar__logo">
              <GraduationCap size={22} />
            </div>
            <div>
              <span className="sidebar__title">CampusConnect</span>
              <span className="sidebar__subtitle">Academic Portal</span>
            </div>
          </div>
          <button
            type="button"
            className="sidebar__close-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar__nav">
          <span className="sidebar__section-label">Menu</span>
          <ul className="sidebar__list">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
                    }
                  >
                    <Icon size={18} className="sidebar__icon" />
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="sidebar__footer">
          <button
            type="button"
            className="sidebar__appearance-btn"
            onClick={toggleCompactMode}
            title="Toggle compact card spacing"
          >
            <SlidersHorizontal size={16} />
            <span>{compactMode ? 'Comfort View' : 'Compact View'}</span>
          </button>

          <div className="sidebar__profile">
            <div className="sidebar__avatar" aria-hidden="true">
              M
            </div>
            <div className="sidebar__profile-info">
              <span className="sidebar__profile-name">Mohsin</span>
              <span className="sidebar__profile-meta">BS Computer Science</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

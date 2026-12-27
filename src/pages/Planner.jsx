import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Trash2,
  CheckCircle2,
  Circle,
  Clock,
  Calendar as CalendarIcon,
} from 'lucide-react';
import { useStudent } from '../context/StudentContext';
import Modal from '../components/Modal';
import {
  getTodayISO,
  calculateSessionHours,
  calculateTotalStudyHours,
  formatReadableDate,
} from '../utils/academicUtils';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function Planner() {
  const { courses, studySessions, addStudySession, deleteStudySession, toggleStudySession } =
    useStudent();

  const todayISO = getTodayISO();
  const [viewDate, setViewDate] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    subject: courses[0]?.name || 'Data Structures',
    date: todayISO,
    startTime: '14:00',
    endTime: '15:30',
    note: '',
  });
  const [error, setError] = useState('');

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const monthLabel = viewDate.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const calendarCells = [];
  for (let i = 0; i < firstDayOfWeek; i += 1) {
    calendarCells.push({ key: `empty-${i}`, empty: true });
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const daySessions = studySessions.filter((s) => s.date === iso);
    calendarCells.push({
      key: iso,
      day,
      iso,
      isToday: iso === todayISO,
      sessions: daySessions,
    });
  }

  const goToPrevMonth = () => setViewDate(new Date(year, month - 1, 1));
  const goToNextMonth = () => setViewDate(new Date(year, month + 1, 1));
  const goToToday = () => {
    const now = new Date();
    setViewDate(new Date(now.getFullYear(), now.getMonth(), 1));
  };

  const openModalForDate = (dateStr = todayISO) => {
    setFormData({
      subject: courses[0]?.name || 'Data Structures',
      date: dateStr,
      startTime: '14:00',
      endTime: '15:30',
      note: '',
    });
    setError('');
    setIsModalOpen(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.subject.trim() || !formData.date || !formData.startTime || !formData.endTime) {
      setError('Subject, date, start time, and end time are required.');
      return;
    }

    if (formData.endTime <= formData.startTime) {
      setError('Ending time must be later than starting time.');
      return;
    }

    addStudySession(formData);
    setIsModalOpen(false);
  };

  const todaysSessions = studySessions
    .filter((s) => s.date === todayISO)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  const completedSessions = studySessions.filter((s) => s.completed);
  const totalPlannedHours = calculateTotalStudyHours(studySessions);
  const completedHours = calculateTotalStudyHours(completedSessions);
  const completionPct =
    totalPlannedHours > 0 ? Math.round((completedHours / totalPlannedHours) * 100) : 0;

  return (
    <div className="planner-page">
      <div className="planner-layout">
        <section className="panel planner-calendar-panel">
          <div className="planner-calendar-header">
            <div className="planner-calendar-title">
              <h2>{monthLabel}</h2>
              <div className="planner-nav-btns">
                <button
                  type="button"
                  className="btn btn--secondary btn--sm"
                  onClick={goToPrevMonth}
                  aria-label="Previous month"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="btn btn--secondary btn--sm"
                  onClick={goToToday}
                >
                  Today
                </button>
                <button
                  type="button"
                  className="btn btn--secondary btn--sm"
                  onClick={goToNextMonth}
                  aria-label="Next month"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            <button
              type="button"
              className="btn btn--primary"
              onClick={() => openModalForDate(todayISO)}
            >
              <Plus size={16} />
              <span>Add Study Session</span>
            </button>
          </div>

          <div className="calendar-scroll">
            <div className="calendar-grid">
              {WEEKDAYS.map((day) => (
                <div key={day} className="calendar-weekday">
                  {day}
                </div>
              ))}

              {calendarCells.map((cell) => {
                if (cell.empty) {
                  return <div key={cell.key} className="calendar-cell calendar-cell--empty" />;
                }

                return (
                  <div
                    key={cell.key}
                    className={`calendar-cell ${cell.isToday ? 'calendar-cell--today' : ''}`}
                    onClick={() => openModalForDate(cell.iso)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openModalForDate(cell.iso);
                      }
                    }}
                    aria-label={`Schedule session on ${cell.iso}`}
                  >
                    <div className="calendar-cell__top">
                      <span className="calendar-cell__day">{cell.day}</span>
                      {cell.isToday && <span className="calendar-today-dot">Today</span>}
                    </div>

                    <div className="calendar-cell__sessions">
                      {cell.sessions.map((session) => (
                        <div
                          key={session.id}
                          className={`calendar-session-chip ${
                            session.completed ? 'calendar-session-chip--done' : ''
                          }`}
                          onClick={(e) => e.stopPropagation()}
                          title={`${session.subject} (${session.startTime} - ${session.endTime})`}
                        >
                          <span className="calendar-session-chip__time">{session.startTime}</span>
                          <span className="calendar-session-chip__subject">{session.subject}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <aside className="planner-side">
          <section className="panel">
            <div className="panel__header">
              <div>
                <h3 className="panel__title">Study Progress</h3>
                <p className="panel__subtitle">Completed vs. planned hours</p>
              </div>
              <Clock size={18} className="text-accent" />
            </div>

            <div className="planner-progress-metrics">
              <div>
                <span>Completed</span>
                <strong>{completedHours} hrs</strong>
              </div>
              <div>
                <span>Total Planned</span>
                <strong>{totalPlannedHours} hrs</strong>
              </div>
            </div>

            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${completionPct}%` }} />
            </div>
            <p className="planner-progress-caption">
              {completionPct}% of scheduled study time completed ({completedSessions.length}/
              {studySessions.length} sessions)
            </p>
          </section>

          <section className="panel">
            <div className="panel__header">
              <div>
                <h3 className="panel__title">Today&apos;s Sessions</h3>
                <p className="panel__subtitle">{formatReadableDate(todayISO)}</p>
              </div>
              <CalendarIcon size={18} className="text-accent" />
            </div>

            {todaysSessions.length === 0 ? (
              <p className="panel__empty">No sessions scheduled today. Click any date to add one.</p>
            ) : (
              <ul className="planner-session-list">
                {todaysSessions.map((session) => (
                  <li key={session.id} className="planner-session-card">
                    <button
                      type="button"
                      className="planner-session-card__toggle"
                      onClick={() => toggleStudySession(session.id)}
                      aria-label={`Mark ${session.subject} session ${
                        session.completed ? 'pending' : 'completed'
                      }`}
                    >
                      {session.completed ? (
                        <CheckCircle2 size={18} className="check-icon--done" />
                      ) : (
                        <Circle size={18} className="check-icon--pending" />
                      )}
                    </button>

                    <div className="planner-session-card__info">
                      <strong className={session.completed ? 'is-completed' : ''}>
                        {session.subject}
                      </strong>
                      <span>
                        {session.startTime} – {session.endTime} (
                        {calculateSessionHours(session.startTime, session.endTime).toFixed(1)} hrs)
                      </span>
                      {session.note && <p>{session.note}</p>}
                    </div>

                    <button
                      type="button"
                      className="icon-action-btn icon-action-btn--danger"
                      onClick={() => deleteStudySession(session.id)}
                      aria-label={`Delete ${session.subject} session`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="panel">
            <div className="panel__header">
              <div>
                <h3 className="panel__title">All Upcoming Sessions</h3>
                <p className="panel__subtitle">Manage scheduled blocks</p>
              </div>
            </div>

            {studySessions.length === 0 ? (
              <p className="panel__empty">No study sessions planned yet.</p>
            ) : (
              <ul className="planner-session-list">
                {[...studySessions]
                  .sort((a, b) => a.date.localeCompare(b.date))
                  .slice(0, 6)
                  .map((session) => (
                    <li key={session.id} className="planner-session-card">
                      <button
                        type="button"
                        className="planner-session-card__toggle"
                        onClick={() => toggleStudySession(session.id)}
                        aria-label={`Toggle ${session.subject}`}
                      >
                        {session.completed ? (
                          <CheckCircle2 size={18} className="check-icon--done" />
                        ) : (
                          <Circle size={18} className="check-icon--pending" />
                        )}
                      </button>

                      <div className="planner-session-card__info">
                        <strong className={session.completed ? 'is-completed' : ''}>
                          {session.subject}
                        </strong>
                        <span>
                          {formatReadableDate(session.date)} · {session.startTime} –{' '}
                          {session.endTime}
                        </span>
                      </div>

                      <button
                        type="button"
                        className="icon-action-btn icon-action-btn--danger"
                        onClick={() => deleteStudySession(session.id)}
                        aria-label={`Delete ${session.subject}`}
                      >
                        <Trash2 size={14} />
                      </button>
                    </li>
                  ))}
              </ul>
            )}
          </section>
        </aside>
      </div>

      <Modal
        isOpen={isModalOpen}
        title="Add Study Session"
        onClose={() => setIsModalOpen(false)}
      >
        <form className="modal-form" onSubmit={handleSubmit}>
          {error && <p className="form-error">{error}</p>}

          <div className="form-group">
            <label htmlFor="session-subject">Subject / Course</label>
            <select
              id="session-subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
            >
              {courses.map((course) => (
                <option key={course.id} value={course.name}>
                  {course.name}
                </option>
              ))}
              <option value="General Exam Prep">General Exam Prep</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="session-date">Date</label>
            <input
              id="session-date"
              name="date"
              type="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="session-start">Starting Time</label>
              <input
                id="session-start"
                name="startTime"
                type="time"
                value={formData.startTime}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="session-end">Ending Time</label>
              <input
                id="session-end"
                name="endTime"
                type="time"
                value={formData.endTime}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="session-note">Short Note</label>
            <textarea
              id="session-note"
              name="note"
              rows="2"
              value={formData.note}
              onChange={handleChange}
              placeholder="What do you plan to cover?"
            />
          </div>

          <div className="modal-form__actions">
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn--primary">
              Save Session
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

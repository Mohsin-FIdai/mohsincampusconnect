import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen,
  ClipboardList,
  CheckCircle2,
  Clock,
  Plus,
  Trash2,
  ArrowRight,
  CalendarDays,
  Library,
  CheckSquare,
  Square,
} from 'lucide-react';
import { useStudent } from '../context/StudentContext';
import StatCard from '../components/StatCard';
import {
  getTodayISO,
  formatReadableDate,
  calculateTotalStudyHours,
  getAssignmentDisplayStatus,
} from '../utils/academicUtils';

export default function Dashboard() {
  const navigate = useNavigate();
  const {
    courses,
    assignments,
    studySessions,
    todos,
    toggleStudySession,
    addTodo,
    toggleTodo,
    deleteTodo,
  } = useStudent();

  const [todoInput, setTodoInput] = useState('');

  const todayISO = getTodayISO();
  const formattedToday = formatReadableDate(todayISO);

  // Calculated statistics from application state
  const totalCourses = courses.length;
  const pendingAssignments = assignments.filter((a) => a.status !== 'Completed');
  const completedAssignments = assignments.filter((a) => a.status === 'Completed');
  const totalStudyHours = calculateTotalStudyHours(studySessions);

  // Sample academic score derived from course progress & assignment completion
  const avgCourseProgress =
    totalCourses > 0
      ? courses.reduce((sum, c) => sum + Number(c.progress), 0) / totalCourses
      : 0;
  const assignmentCompletionRate =
    assignments.length > 0
      ? (completedAssignments.length / assignments.length) * 100
      : 0;
  const academicScore = Math.round(avgCourseProgress * 0.7 + assignmentCompletionRate * 0.3);
  const sampleGpa = ((academicScore / 100) * 4).toFixed(2);

  // Circular SVG progress ring math
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (academicScore / 100) * circumference;

  const todaysSessions = studySessions.filter((s) => s.date === todayISO);
  const upcomingAssignments = [...pendingAssignments]
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 4);

  const handleTodoSubmit = (e) => {
    e.preventDefault();
    if (!todoInput.trim()) return;
    addTodo(todoInput);
    setTodoInput('');
  };

  return (
    <div className="dashboard">
      <section className="dashboard__banner">
        <div>
          <h2 className="dashboard__greeting">Welcome back, Mohsin!</h2>
          <p className="dashboard__overview">
            You have {pendingAssignments.length} pending assignment
            {pendingAssignments.length === 1 ? '' : 's'} and {todaysSessions.length} study
            session{todaysSessions.length === 1 ? '' : 's'} scheduled for today.
          </p>
        </div>
        <div className="dashboard__date-pill">{formattedToday}</div>
      </section>

      <section className="stats-grid" aria-label="Academic Statistics">
        <StatCard
          title="Total Courses"
          value={totalCourses}
          subtitle="Active this semester"
          icon={BookOpen}
          tone="purple"
        />
        <StatCard
          title="Pending Assignments"
          value={pendingAssignments.length}
          subtitle="Awaiting submission"
          icon={ClipboardList}
          tone="amber"
        />
        <StatCard
          title="Completed Assignments"
          value={completedAssignments.length}
          subtitle="Marked as done"
          icon={CheckCircle2}
          tone="green"
        />
        <StatCard
          title="Study Hours"
          value={`${totalStudyHours} hrs`}
          subtitle="Planned in study calendar"
          icon={Clock}
          tone="blue"
        />
      </section>

      <div className="dashboard__columns">
        <div className="dashboard__main">
          <div className="dashboard__row-2">
            <section className="panel academic-progress-panel">
              <div className="panel__header">
                <div>
                  <h3 className="panel__title">Academic Progress</h3>
                  <p className="panel__subtitle">Sample academic score (not official GPA)</p>
                </div>
              </div>

              <div className="progress-ring-wrapper">
                <svg className="progress-ring" width="140" height="140" viewBox="0 0 140 140">
                  <circle
                    className="progress-ring__bg"
                    cx="70"
                    cy="70"
                    r={radius}
                    strokeWidth="12"
                    fill="none"
                  />
                  <circle
                    className="progress-ring__fill"
                    cx="70"
                    cy="70"
                    r={radius}
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="progress-ring__center">
                  <span className="progress-ring__percent">{academicScore}%</span>
                  <span className="progress-ring__gpa">Sample GPA {sampleGpa}</span>
                </div>
              </div>

              <div className="academic-progress-stats">
                <div>
                  <span>Avg. Course Progress</span>
                  <strong>{Math.round(avgCourseProgress)}%</strong>
                </div>
                <div>
                  <span>Task Completion</span>
                  <strong>{Math.round(assignmentCompletionRate)}%</strong>
                </div>
              </div>
            </section>

            <section className="panel">
              <div className="panel__header">
                <div>
                  <h3 className="panel__title">Today&apos;s Study Sessions</h3>
                  <p className="panel__subtitle">Scheduled for {formatReadableDate(todayISO)}</p>
                </div>
                <button
                  type="button"
                  className="text-link-btn"
                  onClick={() => navigate('/planner')}
                >
                  Planner <ArrowRight size={14} />
                </button>
              </div>

              {todaysSessions.length === 0 ? (
                <p className="panel__empty">No study sessions scheduled for today.</p>
              ) : (
                <ul className="session-mini-list">
                  {todaysSessions.map((session) => (
                    <li key={session.id} className="session-mini-item">
                      <button
                        type="button"
                        className="session-mini-toggle"
                        onClick={() => toggleStudySession(session.id)}
                        aria-label={`Toggle ${session.subject} session`}
                      >
                        {session.completed ? (
                          <CheckSquare size={18} className="check-icon--done" />
                        ) : (
                          <Square size={18} className="check-icon--pending" />
                        )}
                      </button>
                      <div className="session-mini-info">
                        <strong className={session.completed ? 'is-completed' : ''}>
                          {session.subject}
                        </strong>
                        <span>
                          {session.startTime} – {session.endTime}
                          {session.note ? ` · ${session.note}` : ''}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>

          <section className="panel">
            <div className="panel__header">
              <div>
                <h3 className="panel__title">My Courses</h3>
                <p className="panel__subtitle">Current semester course progress</p>
              </div>
              <button
                type="button"
                className="text-link-btn"
                onClick={() => navigate('/courses')}
              >
                Manage Courses <ArrowRight size={14} />
              </button>
            </div>

            {courses.length === 0 ? (
              <p className="panel__empty">No courses added yet.</p>
            ) : (
              <div className="dashboard-courses-list">
                {courses.slice(0, 5).map((course) => (
                  <div key={course.id} className="dashboard-course-row">
                    <div className="dashboard-course-row__info">
                      <span className="course-code-pill">{course.code}</span>
                      <div>
                        <strong>{course.name}</strong>
                        <span>{course.instructor}</span>
                      </div>
                    </div>
                    <div className="dashboard-course-row__progress">
                      <div className="progress-track">
                        <div
                          className="progress-fill"
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                      <span>{course.progress}%</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="panel">
            <div className="panel__header">
              <div>
                <h3 className="panel__title">Upcoming Assignments</h3>
                <p className="panel__subtitle">Next tasks requiring attention</p>
              </div>
              <button
                type="button"
                className="text-link-btn"
                onClick={() => navigate('/assignments')}
              >
                View All <ArrowRight size={14} />
              </button>
            </div>

            {upcomingAssignments.length === 0 ? (
              <p className="panel__empty">All assignments are completed!</p>
            ) : (
              <div className="dashboard-table-wrap">
                <table className="dashboard-table">
                  <thead>
                    <tr>
                      <th>Assignment</th>
                      <th>Course</th>
                      <th>Due Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {upcomingAssignments.map((item) => {
                      const status = getAssignmentDisplayStatus(item);
                      return (
                        <tr key={item.id}>
                          <td>
                            <strong>{item.title}</strong>
                          </td>
                          <td>{item.course}</td>
                          <td>{formatReadableDate(item.dueDate)}</td>
                          <td>
                            <span className={`badge badge--status-${status.toLowerCase()}`}>
                              {status}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>

        <aside className="dashboard__side">
          <section className="panel">
            <div className="panel__header">
              <div>
                <h3 className="panel__title">Quick Actions</h3>
                <p className="panel__subtitle">Jump directly to tools</p>
              </div>
            </div>
            <div className="quick-actions-grid">
              <button
                type="button"
                className="quick-action-btn"
                onClick={() => navigate('/courses')}
              >
                <BookOpen size={18} />
                <span>Add Course</span>
              </button>
              <button
                type="button"
                className="quick-action-btn"
                onClick={() => navigate('/assignments')}
              >
                <ClipboardList size={18} />
                <span>Track Assignment</span>
              </button>
              <button
                type="button"
                className="quick-action-btn"
                onClick={() => navigate('/planner')}
              >
                <CalendarDays size={18} />
                <span>Plan Study</span>
              </button>
              <button
                type="button"
                className="quick-action-btn"
                onClick={() => navigate('/resources')}
              >
                <Library size={18} />
                <span>Find Books</span>
              </button>
            </div>
          </section>

          <section className="panel">
            <div className="panel__header">
              <div>
                <h3 className="panel__title">To-Do List</h3>
                <p className="panel__subtitle">Quick personal checklist</p>
              </div>
            </div>

            <form className="todo-form" onSubmit={handleTodoSubmit}>
              <input
                type="text"
                value={todoInput}
                onChange={(e) => setTodoInput(e.target.value)}
                placeholder="Add a quick task..."
                aria-label="Add a quick task"
              />
              <button type="submit" className="btn btn--primary btn--sm" aria-label="Add task">
                <Plus size={16} />
              </button>
            </form>

            {todos.length === 0 ? (
              <p className="panel__empty">No tasks on your checklist.</p>
            ) : (
              <ul className="todo-list">
                {todos.map((todo) => (
                  <li key={todo.id} className="todo-item">
                    <button
                      type="button"
                      className="todo-item__toggle"
                      onClick={() => toggleTodo(todo.id)}
                    >
                      {todo.completed ? (
                        <CheckSquare size={17} className="check-icon--done" />
                      ) : (
                        <Square size={17} className="check-icon--pending" />
                      )}
                      <span className={todo.completed ? 'is-completed' : ''}>{todo.text}</span>
                    </button>
                    <button
                      type="button"
                      className="icon-action-btn icon-action-btn--danger"
                      onClick={() => deleteTodo(todo.id)}
                      aria-label={`Delete ${todo.text}`}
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
                <h3 className="panel__title">Upcoming Deadlines</h3>
                <p className="panel__subtitle">Prioritized by due date</p>
              </div>
            </div>

            {upcomingAssignments.length === 0 ? (
              <p className="panel__empty">No upcoming deadlines.</p>
            ) : (
              <ul className="deadline-list">
                {upcomingAssignments.map((item) => {
                  const status = getAssignmentDisplayStatus(item);
                  return (
                    <li key={item.id} className="deadline-item">
                      <div>
                        <strong>{item.title}</strong>
                        <span>{item.course}</span>
                      </div>
                      <div className="deadline-item__right">
                        <span className={`badge badge--status-${status.toLowerCase()}`}>
                          {formatReadableDate(item.dueDate)}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}

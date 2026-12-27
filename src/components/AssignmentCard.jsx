import { CheckCircle2, Circle, Pencil, Trash2, Calendar, BookOpen } from 'lucide-react';
import { formatReadableDate, getAssignmentDisplayStatus } from '../utils/academicUtils';

export default function AssignmentCard({ assignment, onToggle, onEdit, onDelete }) {
  const { id, title, course, dueDate, priority, status } = assignment;
  const displayStatus = getAssignmentDisplayStatus(assignment);
  const isCompleted = status === 'Completed';

  return (
    <article className={`assignment-card assignment-card--${displayStatus.toLowerCase()}`}>
      <div className="assignment-card__main">
        <button
          type="button"
          className="assignment-card__check"
          onClick={() => onToggle(id)}
          aria-label={isCompleted ? `Mark ${title} as pending` : `Mark ${title} as completed`}
          title={isCompleted ? 'Mark as pending' : 'Mark as completed'}
        >
          {isCompleted ? (
            <CheckCircle2 size={20} className="check-icon--done" />
          ) : (
            <Circle size={20} className="check-icon--pending" />
          )}
        </button>

        <div className="assignment-card__content">
          <div className="assignment-card__title-row">
            <h3 className={`assignment-card__title ${isCompleted ? 'is-completed' : ''}`}>
              {title}
            </h3>
            <div className="assignment-card__badges">
              <span className={`badge badge--priority-${priority.toLowerCase()}`}>
                {priority} Priority
              </span>
              <span className={`badge badge--status-${displayStatus.toLowerCase()}`}>
                {displayStatus}
              </span>
            </div>
          </div>

          <div className="assignment-card__meta">
            <span>
              <BookOpen size={14} />
              {course}
            </span>
            <span>
              <Calendar size={14} />
              Due {formatReadableDate(dueDate)}
            </span>
          </div>
        </div>
      </div>

      <div className="assignment-card__actions">
        <button
          type="button"
          className="icon-action-btn"
          onClick={() => onEdit(assignment)}
          aria-label={`Edit ${title}`}
          title="Edit assignment"
        >
          <Pencil size={15} />
        </button>
        <button
          type="button"
          className="icon-action-btn icon-action-btn--danger"
          onClick={() => onDelete(id)}
          aria-label={`Delete ${title}`}
          title="Delete assignment"
        >
          <Trash2 size={15} />
        </button>
      </div>
    </article>
  );
}

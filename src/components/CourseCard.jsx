import { Pencil, Trash2, User, Award } from 'lucide-react';

export default function CourseCard({ course, onEdit, onDelete }) {
  const { id, name, code, instructor, creditHours, description, progress } = course;

  return (
    <article className="course-card">
      <div className="course-card__top">
        <span className="course-card__code">{code}</span>
        <div className="course-card__actions">
          <button
            type="button"
            className="icon-action-btn"
            onClick={() => onEdit(course)}
            aria-label={`Edit ${name}`}
            title="Edit course"
          >
            <Pencil size={15} />
          </button>
          <button
            type="button"
            className="icon-action-btn icon-action-btn--danger"
            onClick={() => onDelete(id)}
            aria-label={`Delete ${name}`}
            title="Delete course"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>

      <h3 className="course-card__title">{name}</h3>
      <p className="course-card__desc">{description}</p>

      <div className="course-card__meta">
        <span>
          <User size={14} />
          {instructor}
        </span>
        <span>
          <Award size={14} />
          {creditHours} Cr. Hrs
        </span>
      </div>

      <div className="course-card__progress">
        <div className="course-card__progress-header">
          <span>Course Progress</span>
          <strong>{progress}%</strong>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </article>
  );
}

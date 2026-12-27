import { useState } from 'react';
import { Plus, BookOpen } from 'lucide-react';
import { useStudent } from '../context/StudentContext';
import CourseCard from '../components/CourseCard';
import SearchBar from '../components/SearchBar';
import Modal from '../components/Modal';
import EmptyState from '../components/EmptyState';

const EMPTY_FORM = {
  name: '',
  code: '',
  instructor: '',
  creditHours: 3,
  description: '',
  progress: 0,
};

export default function Courses() {
  const { courses, addCourse, updateCourse, deleteCourse } = useStudent();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterOption, setFilterOption] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [error, setError] = useState('');

  const filteredCourses = courses.filter((course) => {
    const query = searchTerm.toLowerCase();
    const matchesSearch =
      course.name.toLowerCase().includes(query) ||
      course.code.toLowerCase().includes(query) ||
      course.instructor.toLowerCase().includes(query);

    if (!matchesSearch) return false;

    if (filterOption === 'In Progress') return course.progress < 100;
    if (filterOption === 'Completed') return course.progress === 100;
    if (filterOption === '3 Credits') return Number(course.creditHours) === 3;
    if (filterOption === '4 Credits') return Number(course.creditHours) === 4;
    return true;
  });

  const openAddModal = () => {
    setEditingCourse(null);
    setFormData(EMPTY_FORM);
    setError('');
    setIsModalOpen(true);
  };

  const openEditModal = (course) => {
    setEditingCourse(course);
    setFormData({
      name: course.name,
      code: course.code,
      instructor: course.instructor,
      creditHours: course.creditHours,
      description: course.description,
      progress: course.progress,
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
    if (!formData.name.trim() || !formData.code.trim() || !formData.instructor.trim()) {
      setError('Course name, code, and instructor are required.');
      return;
    }

    const creditHours = Number(formData.creditHours);
    const progress = Number(formData.progress);
    if (creditHours < 1 || creditHours > 6) {
      setError('Credit hours must be between 1 and 6.');
      return;
    }
    if (progress < 0 || progress > 100) {
      setError('Progress must be between 0% and 100%.');
      return;
    }

    if (editingCourse) {
      updateCourse(editingCourse.id, formData);
    } else {
      addCourse(formData);
    }

    setIsModalOpen(false);
  };

  return (
    <div className="courses-page">
      <div className="page-toolbar">
        <div className="page-toolbar__controls">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search by course name, code, or instructor..."
            ariaLabel="Search courses"
          />
          <select
            className="filter-select"
            value={filterOption}
            onChange={(e) => setFilterOption(e.target.value)}
            aria-label="Filter courses"
          >
            <option value="All">All Courses</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed (100%)</option>
            <option value="3 Credits">3 Credit Hours</option>
            <option value="4 Credits">4 Credit Hours</option>
          </select>
        </div>

        <button type="button" className="btn btn--primary" onClick={openAddModal}>
          <Plus size={17} />
          <span>Add Course</span>
        </button>
      </div>

      {filteredCourses.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No courses found"
          description="Try adjusting your search or filter, or add a new course to your semester."
          action={
            <button type="button" className="btn btn--primary" onClick={openAddModal}>
              <Plus size={16} />
              <span>Add Course</span>
            </button>
          }
        />
      ) : (
        <div className="courses-grid">
          {filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onEdit={openEditModal}
              onDelete={deleteCourse}
            />
          ))}
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        title={editingCourse ? 'Edit Course' : 'Add New Course'}
        onClose={() => setIsModalOpen(false)}
      >
        <form className="modal-form" onSubmit={handleSubmit}>
          {error && <p className="form-error">{error}</p>}

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="course-name">Course Name</label>
              <input
                id="course-name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g., Operating Systems"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="course-code">Course Code</label>
              <input
                id="course-code"
                name="code"
                type="text"
                value={formData.code}
                onChange={handleChange}
                placeholder="e.g., CS-304"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="course-instructor">Instructor</label>
              <input
                id="course-instructor"
                name="instructor"
                type="text"
                value={formData.instructor}
                onChange={handleChange}
                placeholder="e.g., Dr. Kamran Ali"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="course-credits">Credit Hours</label>
              <input
                id="course-credits"
                name="creditHours"
                type="number"
                min="1"
                max="6"
                value={formData.creditHours}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="course-progress">Progress ({formData.progress}%)</label>
            <input
              id="course-progress"
              name="progress"
              type="range"
              min="0"
              max="100"
              value={formData.progress}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="course-desc">Short Description</label>
            <textarea
              id="course-desc"
              name="description"
              rows="3"
              value={formData.description}
              onChange={handleChange}
              placeholder="Brief overview of topics covered..."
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
              {editingCourse ? 'Save Changes' : 'Add Course'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

import { useState } from 'react';
import { Plus, ClipboardList } from 'lucide-react';
import { useStudent } from '../context/StudentContext';
import AssignmentCard from '../components/AssignmentCard';
import SearchBar from '../components/SearchBar';
import Modal from '../components/Modal';
import EmptyState from '../components/EmptyState';
import { getAssignmentDisplayStatus, getTodayISO } from '../utils/academicUtils';

const EMPTY_FORM = {
  title: '',
  course: '',
  dueDate: getTodayISO(),
  priority: 'Medium',
  status: 'Pending',
};

export default function Assignments() {
  const {
    courses,
    assignments,
    addAssignment,
    updateAssignment,
    deleteAssignment,
    toggleAssignmentStatus,
  } = useStudent();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('asc');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [error, setError] = useState('');

  const filteredAssignments = assignments
    .filter((item) => {
      const query = searchTerm.toLowerCase();
      const matchesSearch =
        item.title.toLowerCase().includes(query) ||
        item.course.toLowerCase().includes(query);

      if (!matchesSearch) return false;

      const displayStatus = getAssignmentDisplayStatus(item);
      if (statusFilter !== 'All' && displayStatus !== statusFilter) return false;
      if (priorityFilter !== 'All' && item.priority !== priorityFilter) return false;

      return true;
    })
    .sort((a, b) =>
      sortOrder === 'asc'
        ? a.dueDate.localeCompare(b.dueDate)
        : b.dueDate.localeCompare(a.dueDate)
    );

  const openAddModal = () => {
    setEditingItem(null);
    setFormData({
      ...EMPTY_FORM,
      course: courses[0]?.name || 'Data Structures',
      dueDate: getTodayISO(),
    });
    setError('');
    setIsModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      course: item.course,
      dueDate: item.dueDate,
      priority: item.priority,
      status: item.status,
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
    if (!formData.title.trim() || !formData.course.trim() || !formData.dueDate) {
      setError('Please fill in assignment title, course, and due date.');
      return;
    }

    if (editingItem) {
      updateAssignment(editingItem.id, formData);
    } else {
      addAssignment(formData);
    }

    setIsModalOpen(false);
  };

  return (
    <div className="assignments-page">
      <div className="page-toolbar">
        <div className="page-toolbar__controls">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search assignments or course..."
            ariaLabel="Search assignments"
          />

          <select
            className="filter-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by status"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
            <option value="Overdue">Overdue</option>
          </select>

          <select
            className="filter-select"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            aria-label="Filter by priority"
          >
            <option value="All">All Priorities</option>
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>

          <select
            className="filter-select"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            aria-label="Sort by due date"
          >
            <option value="asc">Due Date: Earliest</option>
            <option value="desc">Due Date: Latest</option>
          </select>
        </div>

        <button type="button" className="btn btn--primary" onClick={openAddModal}>
          <Plus size={17} />
          <span>Add Assignment</span>
        </button>
      </div>

      {filteredAssignments.length === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title="No assignments match your filters"
          description="Try clearing your search filters or add a new assignment."
          action={
            <button type="button" className="btn btn--primary" onClick={openAddModal}>
              <Plus size={16} />
              <span>Add Assignment</span>
            </button>
          }
        />
      ) : (
        <div className="assignments-list">
          {filteredAssignments.map((assignment) => (
            <AssignmentCard
              key={assignment.id}
              assignment={assignment}
              onToggle={toggleAssignmentStatus}
              onEdit={openEditModal}
              onDelete={deleteAssignment}
            />
          ))}
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        title={editingItem ? 'Edit Assignment' : 'Add Assignment'}
        onClose={() => setIsModalOpen(false)}
      >
        <form className="modal-form" onSubmit={handleSubmit}>
          {error && <p className="form-error">{error}</p>}

          <div className="form-group">
            <label htmlFor="assign-title">Assignment Title</label>
            <input
              id="assign-title"
              name="title"
              type="text"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Implement Dijkstra's Algorithm"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="assign-course">Course</label>
              <select
                id="assign-course"
                name="course"
                value={formData.course}
                onChange={handleChange}
                required
              >
                {courses.map((course) => (
                  <option key={course.id} value={course.name}>
                    {course.name}
                  </option>
                ))}
                {!courses.some((c) => c.name === formData.course) && formData.course && (
                  <option value={formData.course}>{formData.course}</option>
                )}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="assign-due">Due Date</label>
              <input
                id="assign-due"
                name="dueDate"
                type="date"
                value={formData.dueDate}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="assign-priority">Priority</label>
              <select
                id="assign-priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="assign-status">Status</label>
              <select
                id="assign-status"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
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
              {editingItem ? 'Save Changes' : 'Add Assignment'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

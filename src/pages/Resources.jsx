import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  BookOpen,
  ExternalLink,
  BookmarkPlus,
  BookmarkCheck,
  Trash2,
  AlertTriangle,
} from 'lucide-react';
import { useStudent } from '../context/StudentContext';
import { searchBooks } from '../services/openLibrary';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

const TOPIC_SUGGESTIONS = [
  'computer science',
  'data structures',
  'database systems',
  'artificial intelligence',
  'web development',
];

export default function Resources() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeQuery = searchParams.get('q') || 'computer science';

  const { readingList, addToReadingList, removeFromReadingList } = useStudent();

  const [inputQuery, setInputQuery] = useState(activeQuery);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchBooks() {
      if (!activeQuery.trim()) {
        setBooks([]);
        return;
      }

      setLoading(true);
      setError('');

      try {
        const results = await searchBooks(activeQuery, controller.signal);
        setBooks(results);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError('Unable to load books from Open Library right now. Please try again.');
        }
      } finally {
        setLoading(false);
      }
    }

    fetchBooks();

    return () => controller.abort();
  }, [activeQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = inputQuery.trim();
    if (!trimmed) return;
    setSearchParams({ q: trimmed });
  };

  const handleTopicClick = (topic) => {
    setInputQuery(topic);
    setSearchParams({ q: topic });
  };

  const isSaved = (key) => Boolean(readingList.find((item) => item.key === key));

  return (
    <div className="resources-page">
      <div className="resources-layout">
        <div className="resources-main">
          <section className="panel resources-search-panel">
            <form className="resources-search-form" onSubmit={handleSearchSubmit}>
              <div className="resources-search-input-wrap">
                <Search size={17} className="search-bar__icon" />
                <input
                  type="text"
                  value={inputQuery}
                  onChange={(e) => setInputQuery(e.target.value)}
                  placeholder="Search Open Library books (e.g., algorithms, Python, databases)..."
                  aria-label="Search Open Library books"
                />
              </div>
              <button type="submit" className="btn btn--primary" disabled={loading}>
                Search Books
              </button>
            </form>

            <div className="topic-chips">
              {TOPIC_SUGGESTIONS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  className={`topic-chip ${
                    activeQuery.toLowerCase() === topic ? 'topic-chip--active' : ''
                  }`}
                  onClick={() => handleTopicClick(topic)}
                >
                  {topic}
                </button>
              ))}
            </div>
          </section>

          {loading && <LoadingSpinner message={`Searching Open Library for "${activeQuery}"...`} />}

          {!loading && error && (
            <div className="error-banner" role="alert">
              <AlertTriangle size={20} />
              <div>
                <strong>API Error</strong>
                <p>{error}</p>
              </div>
            </div>
          )}

          {!loading && !error && books.length === 0 && (
            <EmptyState
              icon={BookOpen}
              title="No books found"
              description={`No Open Library results matched "${activeQuery}". Try another keyword.`}
            />
          )}

          {!loading && !error && books.length > 0 && (
            <div className="books-grid">
              {books.map((book) => {
                const saved = isSaved(book.key);
                return (
                  <article key={book.key} className="book-card">
                    <div className="book-card__cover">
                      {book.coverUrl ? (
                        <img src={book.coverUrl} alt={`Cover of ${book.title}`} loading="lazy" />
                      ) : (
                        <div className="book-card__fallback">
                          <BookOpen size={28} />
                          <span>No Cover</span>
                        </div>
                      )}
                    </div>

                    <div className="book-card__body">
                      <h3 className="book-card__title">{book.title}</h3>
                      <p className="book-card__author">{book.author}</p>
                      <span className="book-card__year">Published: {book.year}</span>

                      <div className="book-card__actions">
                        <a
                          href={book.infoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn--secondary btn--sm"
                        >
                          <span>Details</span>
                          <ExternalLink size={13} />
                        </a>

                        {saved ? (
                          <button
                            type="button"
                            className="btn btn--saved btn--sm"
                            onClick={() => removeFromReadingList(book.key)}
                          >
                            <BookmarkCheck size={14} />
                            <span>Saved</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            className="btn btn--primary btn--sm"
                            onClick={() => addToReadingList(book)}
                          >
                            <BookmarkPlus size={14} />
                            <span>Save</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        <aside className="resources-side">
          <section className="panel">
            <div className="panel__header">
              <div>
                <h3 className="panel__title">Reading List</h3>
                <p className="panel__subtitle">{readingList.length} saved books</p>
              </div>
            </div>

            {readingList.length === 0 ? (
              <p className="panel__empty">
                Your reading list is empty. Save books from search results to keep them here.
              </p>
            ) : (
              <ul className="reading-list">
                {readingList.map((book) => (
                  <li key={book.key} className="reading-list__item">
                    <div className="reading-list__info">
                      <a href={book.infoUrl} target="_blank" rel="noopener noreferrer">
                        {book.title}
                      </a>
                      <span>
                        {book.author} · {book.year}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="icon-action-btn icon-action-btn--danger"
                      onClick={() => removeFromReadingList(book.key)}
                      aria-label={`Remove ${book.title} from reading list`}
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
    </div>
  );
}

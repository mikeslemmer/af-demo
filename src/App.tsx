import { useState, useMemo } from 'react'
import { Header } from './components/Header'
import { Filters } from './components/Filters'
import { Hero } from './components/Hero'
import { FreeSwitchBanner } from './components/FreeSwitchBanner'
import { TutorCard } from './components/TutorCard'
import { Modal } from './components/Modal'
import { tutors } from './data/tutors'
import type { Tutor } from './types'
import './App.css'

function App() {
  const [bookModalTutor, setBookModalTutor] = useState<Tutor | null>(null)
  const [messageModalTutor, setMessageModalTutor] = useState<Tutor | null>(null)
  const [sortBy, setSortBy] = useState<string>('top')

  const sortedTutors = useMemo(() => {
    const list = [...tutors]
    switch (sortBy) {
      case 'price-low':
        return list.sort((a, b) => a.pricePerLesson - b.pricePerLesson)
      case 'price-high':
        return list.sort((a, b) => b.pricePerLesson - a.pricePerLesson)
      case 'rating':
        return list.sort((a, b) => b.rating - a.rating)
      case 'reviews':
        return list.sort((a, b) => b.reviewCount - a.reviewCount)
      default:
        return list
    }
  }, [sortBy])

  return (
    <>
      <Header />
      <main>
        <Hero totalTutors={5572} />
        <Filters onFilterChange={() => {}} />
        <div className="main-inner">
          <aside className="sidebar">
            <FreeSwitchBanner />
          </aside>
          <div className="content">
            <div className="results-header">
              <h2 className="results-title">
                {tutors.length} French teachers available
              </h2>
              <div className="results-sort">
                <label htmlFor="sort">Sort by:</label>
                <select
                  id="sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="sort-select"
                >
                  <option value="top">Our top picks</option>
                  <option value="price-low">Price: low to high</option>
                  <option value="price-high">Price: high to low</option>
                  <option value="rating">Rating</option>
                  <option value="reviews">Most reviews</option>
                </select>
              </div>
            </div>
            <ul className="tutor-list">
              {sortedTutors.map((tutor) => (
                <li key={tutor.id}>
                  <TutorCard
                    tutor={tutor}
                    onBookLesson={(t) => setBookModalTutor(t)}
                    onSendMessage={(t) => setMessageModalTutor(t)}
                    onViewSchedule={() => {}}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>

      <Modal
        isOpen={!!bookModalTutor}
        onClose={() => setBookModalTutor(null)}
        title={bookModalTutor ? `Book trial lesson with ${bookModalTutor.firstName}` : 'Book lesson'}
      >
        {bookModalTutor && (
          <div className="modal-book">
            <p>
              Choose a time slot from {bookModalTutor.firstName}'s schedule to book a{' '}
              {bookModalTutor.lessonMinutes}-minute trial lesson (${bookModalTutor.pricePerLesson}).
            </p>
            <p className="modal-note">
              In a full implementation, a calendar would be shown here to pick a date and time.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%', marginTop: 16 }}
              onClick={() => setBookModalTutor(null)}
            >
              Confirm booking (demo)
            </button>
          </div>
        )}
      </Modal>

      <Modal
        isOpen={!!messageModalTutor}
        onClose={() => setMessageModalTutor(null)}
        title={messageModalTutor ? `Message ${messageModalTutor.firstName}` : 'Send message'}
      >
        {messageModalTutor && (
          <div className="modal-message">
            <p>Send a message to {messageModalTutor.firstName} before booking a lesson.</p>
            <textarea
              className="message-textarea"
              rows={4}
              placeholder="Write your message..."
            />
            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%', marginTop: 12 }}
              onClick={() => setMessageModalTutor(null)}
            >
              Send message (demo)
            </button>
          </div>
        )}
      </Modal>
    </>
  )
}

export default App

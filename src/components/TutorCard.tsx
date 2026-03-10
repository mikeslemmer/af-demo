import { useState } from 'react'
import type { Tutor } from '../types'
import './TutorCard.css'

interface TutorCardProps {
  tutor: Tutor
  onBookLesson?: (tutor: Tutor) => void
  onSendMessage?: (tutor: Tutor) => void
  onViewSchedule?: (tutor: Tutor) => void
}

export function TutorCard({ tutor, onBookLesson, onSendMessage, onViewSchedule }: TutorCardProps) {
  const [showSchedule, setShowSchedule] = useState(false)

  const handleViewSchedule = () => {
    setShowSchedule((s) => !s)
    onViewSchedule?.(tutor)
  }

  const moreCount = tutor.languages.length > 2 ? ` +${tutor.languages.length - 2}` : ''

  return (
    <article className="tutor-card">
      <div className="tutor-card-main">
        <div className="tutor-card-media">
          <div className="tutor-avatar">
            {tutor.firstName.charAt(0)}
            {tutor.lastName.charAt(0)}
          </div>
          {tutor.isPopular && (
            <span className="tutor-badge popular">
              {tutor.recentBookings ? `${tutor.recentBookings}+ recent` : 'Popular'}
            </span>
          )}
        </div>

        <div className="tutor-card-body">
          <div className="tutor-card-header">
            <div className="tutor-meta">
              {tutor.badge && <span className="tutor-badge type">{tutor.badge}</span>}
              {tutor.isPopular && tutor.recentBookings && (
                <span className="tutor-badge popular-inline">· {tutor.recentBookings} recent</span>
              )}
            </div>
            <h2 className="tutor-name">
              {tutor.firstName} {tutor.lastName}
            </h2>
            <p className="tutor-country">{tutor.country}</p>
          </div>

          <div className="tutor-stats">
            <span className="tutor-rating">
              <span className="stars">★★★★★</span>
              <span className="rating-num">{tutor.rating}</span>
              <span className="review-count">{tutor.reviewCount} reviews</span>
            </span>
            <span className="tutor-price">
              ${tutor.pricePerLesson}
              <span className="price-unit">/{tutor.lessonMinutes}-min lesson</span>
            </span>
          </div>

          <div className="tutor-languages">
            <span className="label">Speaks </span>
            {tutor.languages.slice(0, 2).map((l, i) => (
              <span key={i}>
                {l.name} ({l.level}){i < Math.min(2, tutor.languages.length) - 1 ? ', ' : ''}
              </span>
            ))}
            {moreCount && <span className="more-langs">{moreCount}</span>}
          </div>

          <p className="tutor-tags">{tutor.tags.join(' · ')}</p>
          <p className="tutor-bio">{tutor.bio}</p>

          <div className="tutor-footer-meta">
            <span>{tutor.studentsCount} active students</span>
            <span className="dot">·</span>
            <span>{tutor.lessonsCount.toLocaleString()} lessons</span>
          </div>

          <div className="tutor-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onBookLesson?.(tutor)}
            >
              Book trial lesson
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => onSendMessage?.(tutor)}
            >
              Send message
            </button>
          </div>

          <button
            type="button"
            className="tutor-schedule-toggle"
            onClick={handleViewSchedule}
          >
            {showSchedule ? 'Hide schedule' : 'View full schedule'}
          </button>

          {showSchedule && (
            <div className="tutor-schedule">
              <p className="schedule-placeholder">
                Calendar view for {tutor.firstName} — pick a time slot to book.
              </p>
              <div className="schedule-grid">
                {['Mon 9:00', 'Mon 14:00', 'Tue 10:00', 'Tue 15:00', 'Wed 11:00', 'Thu 9:00'].map(
                  (slot) => (
                    <button
                      key={slot}
                      type="button"
                      className="schedule-slot"
                      onClick={() => onBookLesson?.(tutor)}
                    >
                      {slot}
                    </button>
                  )
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

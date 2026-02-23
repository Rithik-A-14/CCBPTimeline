import React from 'react'
import {AiFillClockCircle} from 'react-icons/ai'
import './index.css'

const CourseTimelineCard = ({courseDetails}) => {
  const {courseTitle, description, duration, tagsList} = courseDetails

  return (
    <div className="course-card">
      <div className="card-header">
        <h1 className="course-title">{courseTitle}</h1>
        <div className="duration-container">
          <AiFillClockCircle className="clock-icon" />
          <p className="duration">{duration}</p>
        </div>
      </div>
      <p className="description">{description}</p>
      <div className="tags-list">
        {tagsList.map(tag => (
          <p key={tag.id} className="tag-item">
            {tag.name}
          </p>
        ))}
      </div>
    </div>
  )
}

export default CourseTimelineCard

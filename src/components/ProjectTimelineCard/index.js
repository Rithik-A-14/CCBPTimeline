import React from 'react'
import {AiFillCalendar} from 'react-icons/ai'
import './index.css'

const ProjectTimelineCard = ({projectDetails}) => {
  const {projectTitle, description, imageUrl, duration, projectUrl} =
    projectDetails

  return (
    <div className="project-card">
      <img src={imageUrl} alt="project" className="project-image" />
      <div className="project-details">
        <div className="card-header">
          <h1 className="project-title">{projectTitle}</h1>
          <div className="duration-container">
            <AiFillCalendar className="calendar-icon" />
            <p className="duration">{duration}</p>
          </div>
        </div>
        <p className="description">{description}</p>
        <a
          href={projectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="visit-link"
        >
          Visit
        </a>
      </div>
    </div>
  )
}

export default ProjectTimelineCard

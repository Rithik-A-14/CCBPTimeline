import React from 'react'
import {Chrono} from 'react-chrono'
import CourseTimelineCard from '../CourseTimelineCard'
import ProjectTimelineCard from '../ProjectTimelineCard'
import './index.css'

const TimelineView = ({timelineItemsList}) => {
  const renderTimelineCard = timelineItem => {
    if (timelineItem.categoryId === 'COURSE') {
      return <CourseTimelineCard courseDetails={timelineItem} />
    }
    return <ProjectTimelineCard projectDetails={timelineItem} />
  }

  return (
    <div className="timeline-container">
      <h1 className="main-heading">My Journey of CCBP 4.0</h1>
      <div className="chrono-container">
        <Chrono
          items={timelineItemsList}
          mode="VERTICAL_ALTERNATING"
          theme={{
            primary: '#0967d2',
            secondary: '#ffffff',
            cardBgColor: '#ffffff',
            cardForeColor: '#1e293b',
            titleColor: '#0967d2',
          }}
          cardHeight={200}
          cardWidth="600px"
          contentDetailsHeight={300}
          mediaHeight={200}
          scrollable={{scrollbar: false}}
          disableAutoScrollOnClick
        >
          {timelineItemsList.map(timelineItem => (
            <div key={timelineItem.id} className="chrono-item">
              {renderTimelineCard(timelineItem)}
            </div>
          ))}
        </Chrono>
      </div>
    </div>
  )
}

export default TimelineView

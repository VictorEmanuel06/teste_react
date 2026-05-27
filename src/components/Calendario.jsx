import React, { useState } from 'react';
import moment from 'moment';

import { Calendar, momentLocalizer } from 'react-big-calendar';
import withDragAndDrop from 'react-big-calendar/lib/addons/dragAndDrop';

import "react-big-calendar/lib/css/react-big-calendar.css";

import './Components-Calendario-css.css';


const DragAndDropCalendar = withDragAndDrop.default(Calendar);
const localizer = momentLocalizer(moment);


const Calendario = () => {

  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Evento teste',
      start: new Date(2026, 4, 25, 10, 0),
      end: new Date(2026, 4, 25, 10, 0),
    },
  ]);

  const moveEvent = ({ event, start, end }) => {

    const updatedEvents = events.map((item) =>
      item.id === event.id
      ? { ...item, start, end}
      : item
    );
    
    setEvents(updatedEvents);
  };



  return (
    <div className="calendar-wrapper">
      <DragAndDropCalendar
      defaultDate={moment().toDate()}
      defaultView="month"
      localizer={localizer}
      events={events}
      startAccessor="start"
      endAccessor="end"
      onEventDrop={moveEvent}
      />
    </div>
  )
}

export default Calendario;
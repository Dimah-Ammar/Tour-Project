import React from 'react'
import { useEffect } from 'react';
import AddTour from '../components/landingPage5/book.jsx'
const AddTours = () => {
   useEffect(() => {
    document.title = "Book"; // Tab name
  }, []);
  return (
    <div>
      <AddTour/>
    </div>
  )
}

export default AddTours

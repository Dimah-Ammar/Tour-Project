import React from 'react'
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Perez from '../components/landingPage4/detailsPerez'
import PerezInclude from '../components/landingPage4/include'
import PerezItinerary from '../components/landingPage4/itinerary'
const Landingpage4 = () => {
  const { id } = useParams();  // 👈 get the tour id from the URL
  const [tour, setTour] = useState(null);
 useEffect(() => {
    document.title = "Perez"; // Tab name
  }, []);
  useEffect(() => {
    const fetchTour = async () => {
      const res = await fetch(`http://localhost:5000/api/tours/${id}`);
      const data = await res.json();
      setTour(data);
    };
    fetchTour();
  }, [id]);

  if (!tour) return <p>Loading tour details...</p>;
  return (
    <div>
      <Perez/>
      <PerezInclude/>
      <PerezItinerary/>
    </div>
  )
}

export default Landingpage4

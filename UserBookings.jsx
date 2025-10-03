import axios from 'axios'
import React, { useState, useEffect } from 'react'

const UserBookings = ({ token, userId }) => {
  const [bookings, setBookings] = useState([])
  const [bookingError, setBookingError] = useState(null)

  useEffect(() => {
    const fetchBookings = async () => {
      if (!token || !userId) return
      try {
        const response = await axios.get(
          `http://localhost:8000/api/user/${userId}/bookings/`,
          {
            headers: {
              Authorization: `Token ${token}`,
            },
          }
        )
        console.log("Booking data = ", response.data)
        setBookings(response.data)
      } catch (error) {
        console.log("fetching details failed", error)
        setBookingError(error.response?.data?.message)
      }
    }
    fetchBookings()
  }, [userId, token])

  return (
    <div>
      {bookingError && <div>Error: {bookingError}</div>}
      {bookings.map((item, index) => (
        <div key={item.id || index}>
          {item.user?.username} - 
          {item.bus?.bus_name} - 
          Seat No: {item.seat?.seat_number} - 
          {item.booking_time}
        </div>
      ))}
    </div>
  )
}

export default UserBookings

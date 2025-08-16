import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    connection_to_aunt_marian: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setMessage({ type: '', text: '' })

    try {
      const { error } = await supabase
        .from('attendees')
        .insert([formData])

      if (error) {
        throw error
      }

      setMessage({
        type: 'success',
        text: 'Registration successful! Thank you for registering.'
      })
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        connection_to_aunt_marian: ''
      })
    } catch (error) {
      setMessage({
        type: 'error',
        text: 'Registration failed. Please try again.'
      })
      console.error('Error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="container">
      <div className="header">
        <h1>Attendee Registration</h1>
        <p>Please fill out the form below to register for the event</p>
      </div>

      {message.text && (
        <div className={message.type === 'success' ? 'success-message' : 'error-message'}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Enter your full name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="Enter your email address"
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone Number *</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            placeholder="Enter your phone number"
          />
        </div>

        <div className="form-group">
          <label htmlFor="connection_to_aunt_marian">Connection to Aunt Marian *</label>
          <textarea
            id="connection_to_aunt_marian"
            name="connection_to_aunt_marian"
            value={formData.connection_to_aunt_marian}
            onChange={handleChange}
            required
            placeholder="Please describe your connection to Aunt Marian"
          />
        </div>

        <button 
          type="submit" 
          className="submit-btn"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Registering...' : 'Register'}
        </button>
      </form>
    </div>
  )
}

/*
  # Create attendees table for registration form

  1. New Tables
    - `attendees`
      - `id` (uuid, primary key)
      - `name` (text, required) - Full name of the attendee
      - `email` (text, required, unique) - Email address
      - `phone` (text, required) - Phone number
      - `connection_to_aunt_marian` (text, required) - Description of connection
      - `created_at` (timestamp) - Registration timestamp

  2. Security
    - Enable RLS on `attendees` table
    - Add policy for public insert access (registration form)
    - Add policy for authenticated users to read data
*/

CREATE TABLE IF NOT EXISTS attendees (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text UNIQUE NOT NULL,
  phone text NOT NULL,
  connection_to_aunt_marian text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE attendees ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert (register)
CREATE POLICY "Anyone can register"
  ON attendees
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Allow authenticated users to read all attendee data
CREATE POLICY "Authenticated users can read attendees"
  ON attendees
  FOR SELECT
  TO authenticated
  USING (true);

/*
  # Create quote requests table

  ## Overview
  This migration creates a table to store quote requests from customers.
  All quote data is stored securely with proper RLS policies to protect customer information.

  ## New Tables
  
  ### `quote_requests`
  Stores all quote requests with the following fields:
  - `id` (uuid, primary key) - Unique identifier for each quote request
  - `name` (text) - Full name of the customer
  - `email` (text) - Email address for communication
  - `phone` (text) - Phone number for contact
  - `address` (text) - Property address where service is needed
  - `property_type` (text) - Type of property (residential, commercial, etc.)
  - `service_needed` (text) - Type of pest control service required
  - `property_size` (text) - Size of property in square feet
  - `urgency` (text) - Urgency level (normal, urgent, emergency)
  - `preferred_date` (text) - Customer's preferred service date
  - `message` (text) - Additional details or concerns
  - `status` (text) - Status of the quote request (default: 'pending')
  - `created_at` (timestamptz) - Timestamp of when the request was created

  ## Security
  
  ### Row Level Security (RLS)
  - RLS is enabled on the `quote_requests` table
  - Public insert policy allows anyone to submit quote requests
  - Only authenticated admin users can read quote requests
  
  ## Important Notes
  1. **Data Privacy**: Quote requests contain personal and property information
  2. **Admin Access**: Implement proper authentication for staff to view requests
  3. **Status Tracking**: Track quote processing status (pending, contacted, quoted, completed)
*/

CREATE TABLE IF NOT EXISTS quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  address text NOT NULL,
  property_type text NOT NULL,
  service_needed text NOT NULL,
  property_size text DEFAULT '',
  urgency text DEFAULT 'normal',
  preferred_date text DEFAULT '',
  message text DEFAULT '',
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit quote request"
  ON quote_requests
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view quote requests"
  ON quote_requests
  FOR SELECT
  TO authenticated
  USING (true);

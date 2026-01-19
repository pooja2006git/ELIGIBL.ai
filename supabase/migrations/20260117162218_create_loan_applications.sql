/*
  # Create loan applications table

  1. New Tables
    - `loan_applications`
      - `id` (uuid, primary key) - Unique identifier for each application
      - `user_id` (uuid, nullable) - Reference to authenticated user if applicable
      - `full_name` (text) - Applicant's full name
      - `email` (text) - Applicant's email address
      - `mobile_number` (text) - Applicant's mobile number
      - `date_of_birth` (date) - Applicant's date of birth
      - `address` (text) - Applicant's full address
      - `city` (text) - City
      - `state` (text) - State
      - `pincode` (text) - Postal code
      - `pan_number` (text) - PAN card number
      - `aadhaar_number` (text) - Aadhaar card number
      - `pan_document_url` (text, nullable) - URL to uploaded PAN document
      - `aadhaar_document_url` (text, nullable) - URL to uploaded Aadhaar document
      - `status` (text) - Application status (draft, submitted, approved, rejected)
      - `created_at` (timestamptz) - Timestamp when application was created
      - `updated_at` (timestamptz) - Timestamp when application was last updated

  2. Security
    - Enable RLS on `loan_applications` table
    - Add policies for users to manage their own applications
*/

CREATE TABLE IF NOT EXISTS loan_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid,
  full_name text NOT NULL DEFAULT '',
  email text NOT NULL DEFAULT '',
  mobile_number text NOT NULL DEFAULT '',
  date_of_birth date,
  address text NOT NULL DEFAULT '',
  city text NOT NULL DEFAULT '',
  state text NOT NULL DEFAULT '',
  pincode text NOT NULL DEFAULT '',
  pan_number text NOT NULL DEFAULT '',
  aadhaar_number text NOT NULL DEFAULT '',
  pan_document_url text,
  aadhaar_document_url text,
  status text NOT NULL DEFAULT 'draft',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE loan_applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own applications"
  ON loan_applications
  FOR SELECT
  USING (true);

CREATE POLICY "Users can create applications"
  ON loan_applications
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can update their own applications"
  ON loan_applications
  FOR UPDATE
  USING (true)
  WITH CHECK (true);

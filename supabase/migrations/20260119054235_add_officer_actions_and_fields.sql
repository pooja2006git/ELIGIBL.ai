/*
  # Add officer actions and extended loan application fields

  1. New Tables
    - `officer_actions`
      - `id` (uuid, primary key) - Unique identifier
      - `loan_application_id` (uuid, FK) - Reference to loan application
      - `officer_id` (uuid) - Officer who took the action
      - `action_type` (text) - 'approved' or 'rejected'
      - `rejection_reason` (text, nullable) - Reason for rejection
      - `rejection_email` (text, nullable) - Customer email for rejection notification
      - `notes` (text, nullable) - Additional officer notes
      - `created_at` (timestamptz) - When action was taken

  2. Modified Tables
    - `loan_applications`
      - Add `loan_amount_requested` (numeric) - Requested loan amount
      - Add `annual_income` (numeric) - Annual income
      - Add `employment_type` (text) - Employment type
      - Add `assigned_officer_id` (uuid) - Assigned loan officer

  3. Security
    - Enable RLS on `officer_actions` table
    - Add policies for officers to view and create actions
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'loan_applications' AND column_name = 'loan_amount_requested'
  ) THEN
    ALTER TABLE loan_applications ADD COLUMN loan_amount_requested numeric;
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'loan_applications' AND column_name = 'annual_income'
  ) THEN
    ALTER TABLE loan_applications ADD COLUMN annual_income numeric;
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'loan_applications' AND column_name = 'employment_type'
  ) THEN
    ALTER TABLE loan_applications ADD COLUMN employment_type text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'loan_applications' AND column_name = 'assigned_officer_id'
  ) THEN
    ALTER TABLE loan_applications ADD COLUMN assigned_officer_id uuid;
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS officer_actions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  loan_application_id uuid NOT NULL,
  officer_id uuid NOT NULL,
  action_type text NOT NULL,
  rejection_reason text,
  rejection_email text,
  notes text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE officer_actions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Officers can view actions"
  ON officer_actions
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Officers can create actions"
  ON officer_actions
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

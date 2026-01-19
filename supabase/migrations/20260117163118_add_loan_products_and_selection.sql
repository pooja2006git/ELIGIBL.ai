/*
  # Add loan products table and update loan_applications

  1. New Tables
    - `loan_products`
      - `id` (uuid, primary key)
      - `category` (text) - Loan category (Student, Home, Vehicle, Personal)
      - `bank_name` (text) - Bank name (SBI, HDFC, ICICI, Axis Bank)
      - `product_name` (text) - Name of the loan product
      - `description` (text) - Product description
      - `min_amount` (numeric) - Minimum loan amount
      - `max_amount` (numeric) - Maximum loan amount
      - `interest_rate` (numeric) - Interest rate percentage
      - `tenure_months` (integer) - Loan tenure in months
      - `created_at` (timestamptz)

  2. Modified Tables
    - `loan_applications`
      - Add `loan_category` (text) - Selected loan category
      - Add `bank_name` (text) - Selected bank
      - Add `loan_product_id` (uuid, FK) - Reference to selected loan product

  3. Security
    - Enable RLS on `loan_products` table (read-only for all)
*/

CREATE TABLE IF NOT EXISTS loan_products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL,
  bank_name text NOT NULL,
  product_name text NOT NULL,
  description text NOT NULL,
  min_amount numeric NOT NULL,
  max_amount numeric NOT NULL,
  interest_rate numeric NOT NULL,
  tenure_months integer NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE loan_products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view loan products"
  ON loan_products
  FOR SELECT
  USING (true);

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'loan_applications' AND column_name = 'loan_category'
  ) THEN
    ALTER TABLE loan_applications ADD COLUMN loan_category text;
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'loan_applications' AND column_name = 'bank_name'
  ) THEN
    ALTER TABLE loan_applications ADD COLUMN bank_name text;
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'loan_applications' AND column_name = 'loan_product_id'
  ) THEN
    ALTER TABLE loan_applications ADD COLUMN loan_product_id uuid;
  END IF;
END $$;

INSERT INTO loan_products (category, bank_name, product_name, description, min_amount, max_amount, interest_rate, tenure_months) VALUES
('Student Loan', 'SBI', 'SBI Education Loan Plus', 'Comprehensive education financing with flexible repayment', 500000, 1500000, 8.5, 360),
('Student Loan', 'SBI', 'SBI Student Loan Special', 'Special scheme for professional courses', 1000000, 2000000, 8.2, 384),
('Student Loan', 'HDFC', 'HDFC Education Loan', 'Education loans for domestic and international studies', 500000, 1500000, 8.6, 360),
('Student Loan', 'HDFC', 'HDFC Professional Course Loan', 'Specialized loans for medical and engineering courses', 1000000, 2500000, 8.3, 384),
('Student Loan', 'ICICI', 'ICICI Education Loan', 'Customizable education financing solutions', 500000, 1500000, 8.7, 360),
('Student Loan', 'ICICI', 'ICICI Skills Loan', 'Loans for skill development programs', 200000, 800000, 9.0, 240),
('Student Loan', 'Axis Bank', 'Axis Bank Education Loan', 'Education loans with moratorium period', 500000, 1500000, 8.4, 360),
('Student Loan', 'Axis Bank', 'Axis Bank Career Development Loan', 'Financing for career enhancement courses', 300000, 1000000, 8.8, 300),

('Home Loan', 'SBI', 'SBI Home Loan Regular', 'Traditional home loans with minimal documentation', 500000, 10000000, 7.2, 360),
('Home Loan', 'SBI', 'SBI Home Loan Super', 'Premium home loan with exclusive benefits', 2000000, 15000000, 6.9, 360),
('Home Loan', 'HDFC', 'HDFC Home Loan', 'Flexible home financing for property purchase', 500000, 15000000, 7.3, 360),
('Home Loan', 'HDFC', 'HDFC Home Loan Plus', 'Enhanced home loans with faster processing', 2000000, 20000000, 7.0, 360),
('Home Loan', 'ICICI', 'ICICI Home Loan', 'Competitive home loan options', 500000, 12000000, 7.4, 360),
('Home Loan', 'ICICI', 'ICICI Home Loan Elite', 'Premium home loans with exclusive features', 3000000, 20000000, 7.1, 360),
('Home Loan', 'Axis Bank', 'Axis Bank Home Loan', 'Affordable home financing solutions', 500000, 10000000, 7.25, 360),
('Home Loan', 'Axis Bank', 'Axis Bank Premium Home Loan', 'Enhanced home loans with priority processing', 2000000, 15000000, 6.95, 360),

('Vehicle Loan', 'SBI', 'SBI Car Loan', 'Financing for new and pre-owned vehicles', 200000, 2500000, 9.0, 84),
('Vehicle Loan', 'SBI', 'SBI Two Wheeler Loan', 'Easy financing for two wheelers', 50000, 500000, 9.5, 60),
('Vehicle Loan', 'HDFC', 'HDFC Auto Loan', 'Comprehensive vehicle financing', 200000, 2500000, 9.1, 84),
('Vehicle Loan', 'HDFC', 'HDFC Two Wheeler Loan', 'Two wheeler financing with quick approval', 50000, 500000, 9.6, 60),
('Vehicle Loan', 'ICICI', 'ICICI Car Loan', 'Fast-track car financing solutions', 200000, 2500000, 9.2, 84),
('Vehicle Loan', 'ICICI', 'ICICI Two Wheeler Loan', 'Easy two wheeler loans', 50000, 500000, 9.7, 60),
('Vehicle Loan', 'Axis Bank', 'Axis Bank Car Loan', 'Flexible car financing options', 200000, 2500000, 8.9, 84),
('Vehicle Loan', 'Axis Bank', 'Axis Bank Two Wheeler Loan', 'Two wheeler financing with minimal documentation', 50000, 500000, 9.4, 60),

('Personal Loan', 'SBI', 'SBI Personal Loan', 'Unsecured personal loans with instant approval', 100000, 5000000, 10.5, 120),
('Personal Loan', 'SBI', 'SBI Instant Personal Loan', 'Ultra-fast personal loan processing', 100000, 3000000, 11.0, 120),
('Personal Loan', 'HDFC', 'HDFC Personal Loan', 'Flexible personal loan solutions', 100000, 5000000, 10.6, 120),
('Personal Loan', 'HDFC', 'HDFC Express Personal Loan', 'Express processing for personal loans', 100000, 3000000, 11.1, 120),
('Personal Loan', 'ICICI', 'ICICI Personal Loan', 'Quick personal loan approval', 100000, 5000000, 10.7, 120),
('Personal Loan', 'ICICI', 'ICICI Instant Personal Loan', 'Instant personal loans with minimal documentation', 100000, 3000000, 11.2, 120),
('Personal Loan', 'Axis Bank', 'Axis Bank Personal Loan', 'Affordable personal financing', 100000, 5000000, 10.4, 120),
('Personal Loan', 'Axis Bank', 'Axis Bank Express Personal Loan', 'Express personal loans for urgent needs', 100000, 3000000, 10.9, 120);

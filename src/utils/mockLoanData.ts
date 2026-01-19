export interface Loan {
  id: string;
  full_name: string;
  loan_category: string;
  bank_name: string;
  status: string;
  created_at: string;
  email: string;
  mobile_number: string;
  date_of_birth: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  pan_number: string;
  aadhaar_number: string;
  annual_income: number;
  employment_type: string;
  loan_amount_requested: number;
  pan_document_url: string;
  aadhaar_document_url: string;
}

// Generate unique IDs
const generateId = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};

// Generate a date string in the past
const generateDate = (daysAgo: number) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString();
};

// Generate a date of birth (age between 25-60)
const generateDOB = () => {
  const age = 25 + Math.floor(Math.random() * 35);
  const date = new Date();
  date.setFullYear(date.getFullYear() - age);
  return date.toISOString().split('T')[0];
};

// Generate phone number
const generatePhone = () => {
  return `9${Math.floor(Math.random() * 9) + 1}${Math.floor(Math.random() * 90000000) + 10000000}`;
};

// Generate PAN number
const generatePAN = () => {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const pan = `${letters[Math.floor(Math.random() * 26)]}${letters[Math.floor(Math.random() * 26)]}${letters[Math.floor(Math.random() * 26)]}${letters[Math.floor(Math.random() * 26)]}${letters[Math.floor(Math.random() * 26)]}${Math.floor(Math.random() * 10000)}${letters[Math.floor(Math.random() * 26)]}`;
  return pan;
};

// Generate Aadhaar number
const generateAadhaar = () => {
  return `${Math.floor(Math.random() * 9000) + 1000} ${Math.floor(Math.random() * 9000) + 1000} ${Math.floor(Math.random() * 9000) + 1000}`;
};

export const mockLoanApplications: Loan[] = [
  {
    id: generateId(),
    full_name: 'Rajesh Kumar Sharma',
    loan_category: 'Home Loan',
    bank_name: 'SBI',
    status: 'Under Verification',
    created_at: generateDate(3),
    email: 'rajesh.sharma@email.com',
    mobile_number: generatePhone(),
    date_of_birth: generateDOB(),
    address: 'Flat 302, Sunrise Apartments, Sector 15',
    city: 'Noida',
    state: 'Uttar Pradesh',
    pincode: '201301',
    pan_number: generatePAN(),
    aadhaar_number: generateAadhaar(),
    annual_income: 850000,
    employment_type: 'Salaried',
    loan_amount_requested: 4500000,
    pan_document_url: '',
    aadhaar_document_url: '',
  },
  {
    id: generateId(),
    full_name: 'Priya Verma',
    loan_category: 'Personal Loan',
    bank_name: 'HDFC',
    status: 'Approved',
    created_at: generateDate(7),
    email: 'priya.verma@email.com',
    mobile_number: generatePhone(),
    date_of_birth: generateDOB(),
    address: 'House No. 124, MG Road',
    city: 'Bangalore',
    state: 'Karnataka',
    pincode: '560001',
    pan_number: generatePAN(),
    aadhaar_number: generateAadhaar(),
    annual_income: 1200000,
    employment_type: 'Salaried',
    loan_amount_requested: 800000,
    pan_document_url: '',
    aadhaar_document_url: '',
  },
  {
    id: generateId(),
    full_name: 'Amit Patel',
    loan_category: 'Vehicle loan',
    bank_name: 'ICICI',
    status: 'Submitted',
    created_at: generateDate(1),
    email: 'amit.patel@email.com',
    mobile_number: generatePhone(),
    date_of_birth: generateDOB(),
    address: 'B-45, Green Valley Society',
    city: 'Ahmedabad',
    state: 'Gujarat',
    pincode: '380015',
    pan_number: generatePAN(),
    aadhaar_number: generateAadhaar(),
    annual_income: 650000,
    employment_type: 'Salaried',
    loan_amount_requested: 650000,
    pan_document_url: '',
    aadhaar_document_url: '',
  },
  {
    id: generateId(),
    full_name: 'Anjali Desai',
    loan_category: 'Education Loan',
    bank_name: 'Axis Bank',
    status: 'Under Verification',
    created_at: generateDate(4),
    email: 'anjali.desai@email.com',
    mobile_number: generatePhone(),
    date_of_birth: generateDOB(),
    address: '14, Marine Drive',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400020',
    pan_number: generatePAN(),
    aadhaar_number: generateAadhaar(),
    annual_income: 950000,
    employment_type: 'Salaried',
    loan_amount_requested: 1200000,
    pan_document_url: '',
    aadhaar_document_url: '',
  },
  {
    id: generateId(),
    full_name: 'Vikram Singh',
    loan_category: 'Business Loan',
    bank_name: 'SBI',
    status: 'Rejected',
    created_at: generateDate(12),
    email: 'vikram.singh@email.com',
    mobile_number: generatePhone(),
    date_of_birth: generateDOB(),
    address: 'Shop No. 5, Commercial Complex',
    city: 'Delhi',
    state: 'Delhi',
    pincode: '110001',
    pan_number: generatePAN(),
    aadhaar_number: generateAadhaar(),
    annual_income: 750000,
    employment_type: 'Self Employed',
    loan_amount_requested: 2500000,
    pan_document_url: '',
    aadhaar_document_url: '',
  },
  {
    id: generateId(),
    full_name: 'Sneha Reddy',
    loan_category: 'Home Loan',
    bank_name: 'HDFC',
    status: 'Approved',
    created_at: generateDate(10),
    email: 'sneha.reddy@email.com',
    mobile_number: generatePhone(),
    date_of_birth: generateDOB(),
    address: 'Plot 78, Jubilee Hills',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500033',
    pan_number: generatePAN(),
    aadhaar_number: generateAadhaar(),
    annual_income: 1500000,
    employment_type: 'Salaried',
    loan_amount_requested: 5500000,
    pan_document_url: '',
    aadhaar_document_url: '',
  },
  {
    id: generateId(),
    full_name: 'Arjun Menon',
    loan_category: 'Personal Loan',
    bank_name: 'ICICI',
    status: 'Under Verification',
    created_at: generateDate(2),
    email: 'arjun.menon@email.com',
    mobile_number: generatePhone(),
    date_of_birth: generateDOB(),
    address: 'A-12, Tech Park Residency',
    city: 'Chennai',
    state: 'Tamil Nadu',
    pincode: '600096',
    pan_number: generatePAN(),
    aadhaar_number: generateAadhaar(),
    annual_income: 1100000,
    employment_type: 'Salaried',
    loan_amount_requested: 900000,
    pan_document_url: '',
    aadhaar_document_url: '',
  },
  {
    id: generateId(),
    full_name: 'Meera Iyer',
    loan_category: 'Education Loan',
    bank_name: 'Axis Bank',
    status: 'Submitted',
    created_at: generateDate(5),
    email: 'meera.iyer@email.com',
    mobile_number: generatePhone(),
    date_of_birth: generateDOB(),
    address: 'Flat 5B, Rainbow Towers',
    city: 'Pune',
    state: 'Maharashtra',
    pincode: '411001',
    pan_number: generatePAN(),
    aadhaar_number: generateAadhaar(),
    annual_income: 700000,
    employment_type: 'Salaried',
    loan_amount_requested: 800000,
    pan_document_url: '',
    aadhaar_document_url: '',
  },
  {
    id: generateId(),
    full_name: 'Rahul Joshi',
    loan_category: 'Vehicle loan',
    bank_name: 'SBI',
    status: 'Approved',
    created_at: generateDate(8),
    email: 'rahul.joshi@email.com',
    mobile_number: generatePhone(),
    date_of_birth: generateDOB(),
    address: 'C-34, Sunrise Heights',
    city: 'Jaipur',
    state: 'Rajasthan',
    pincode: '302001',
    pan_number: generatePAN(),
    aadhaar_number: generateAadhaar(),
    annual_income: 680000,
    employment_type: 'Salaried',
    loan_amount_requested: 750000,
    pan_document_url: '',
    aadhaar_document_url: '',
  },
  {
    id: generateId(),
    full_name: 'Kavita Nair',
    loan_category: 'Business Loan',
    bank_name: 'HDFC',
    status: 'Under Verification',
    created_at: generateDate(6),
    email: 'kavita.nair@email.com',
    mobile_number: generatePhone(),
    date_of_birth: generateDOB(),
    address: 'Office No. 203, Business Hub',
    city: 'Kochi',
    state: 'Kerala',
    pincode: '682001',
    pan_number: generatePAN(),
    aadhaar_number: generateAadhaar(),
    annual_income: 1400000,
    employment_type: 'Self Employed',
    loan_amount_requested: 3000000,
    pan_document_url: '',
    aadhaar_document_url: '',
  },
  {
    id: generateId(),
    full_name: 'Suresh Gupta',
    loan_category: 'Home Loan',
    bank_name: 'ICICI',
    status: 'Submitted',
    created_at: generateDate(2),
    email: 'suresh.gupta@email.com',
    mobile_number: generatePhone(),
    date_of_birth: generateDOB(),
    address: 'D-89, Garden Estate',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    pincode: '226001',
    pan_number: generatePAN(),
    aadhaar_number: generateAadhaar(),
    annual_income: 920000,
    employment_type: 'Salaried',
    loan_amount_requested: 3800000,
    pan_document_url: '',
    aadhaar_document_url: '',
  },
  {
    id: generateId(),
    full_name: 'Divya Rao',
    loan_category: 'Personal Loan',
    bank_name: 'Axis Bank',
    status: 'Rejected',
    created_at: generateDate(15),
    email: 'divya.rao@email.com',
    mobile_number: generatePhone(),
    date_of_birth: generateDOB(),
    address: 'Flat 12A, City Heights',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560002',
    pan_number: generatePAN(),
    aadhaar_number: generateAadhaar(),
    annual_income: 480000,
    employment_type: 'Salaried',
    loan_amount_requested: 1200000,
    pan_document_url: '',
    aadhaar_document_url: '',
  },
  {
    id: generateId(),
    full_name: 'Kiran Mehta',
    loan_category: 'Vehicle loan',
    bank_name: 'SBI',
    status: 'Approved',
    created_at: generateDate(9),
    email: 'kiran.mehta@email.com',
    mobile_number: generatePhone(),
    date_of_birth: generateDOB(),
    address: 'E-56, Model Town',
    city: 'Chandigarh',
    state: 'Punjab',
    pincode: '160001',
    pan_number: generatePAN(),
    aadhaar_number: generateAadhaar(),
    annual_income: 720000,
    employment_type: 'Salaried',
    loan_amount_requested: 600000,
    pan_document_url: '',
    aadhaar_document_url: '',
  },
  {
    id: generateId(),
    full_name: 'Rohan Chatterjee',
    loan_category: 'Education Loan',
    bank_name: 'HDFC',
    status: 'Under Verification',
    created_at: generateDate(4),
    email: 'rohan.chatterjee@email.com',
    mobile_number: generatePhone(),
    date_of_birth: generateDOB(),
    address: 'F-23, Park Street',
    city: 'Kolkata',
    state: 'West Bengal',
    pincode: '700016',
    pan_number: generatePAN(),
    aadhaar_number: generateAadhaar(),
    annual_income: 880000,
    employment_type: 'Salaried',
    loan_amount_requested: 1500000,
    pan_document_url: '',
    aadhaar_document_url: '',
  },
  {
    id: generateId(),
    full_name: 'Nisha Agarwal',
    loan_category: 'Business Loan',
    bank_name: 'ICICI',
    status: 'Submitted',
    created_at: generateDate(1),
    email: 'nisha.agarwal@email.com',
    mobile_number: generatePhone(),
    date_of_birth: generateDOB(),
    address: 'Shop No. 12, Market Square',
    city: 'Indore',
    state: 'Madhya Pradesh',
    pincode: '452001',
    pan_number: generatePAN(),
    aadhaar_number: generateAadhaar(),
    annual_income: 1600000,
    employment_type: 'Self Employed',
    loan_amount_requested: 4200000,
    pan_document_url: '',
    aadhaar_document_url: '',
  },
];


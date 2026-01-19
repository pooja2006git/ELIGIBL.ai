import { useState, useEffect } from 'react';
import FormInput from './FormInput';
import FileUpload from './FileUpload';
import {
  validateName,
  validateEmail,
  validateMobile,
  validateDateOfBirth,
  validateAddress,
  validateCity,
  validateState,
  validatePincode,
  validatePAN,
  validateAadhaar,
} from '../utils/validation';

interface KYCSectionProps {
  onComplete: (data: FormData) => void;
}

interface FormData {
  fullName: string;
  email: string;
  mobile: string;
  dob: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  panNumber: string;
  aadhaarNumber: string;
  panFile: File | null;
  aadhaarFile: File | null;
}

export default function KYCSection({ onComplete }: KYCSectionProps) {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    mobile: '',
    dob: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    panNumber: '',
    aadhaarNumber: '',
    panFile: null,
    aadhaarFile: null,
  });

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isFormValid, setIsFormValid] = useState(false);

  const validations = {
    fullName: validateName(formData.fullName),
    email: validateEmail(formData.email),
    mobile: validateMobile(formData.mobile),
    dob: validateDateOfBirth(formData.dob),
    address: validateAddress(formData.address),
    city: validateCity(formData.city),
    state: validateState(formData.state),
    pincode: validatePincode(formData.pincode),
    panNumber: validatePAN(formData.panNumber),
    aadhaarNumber: validateAadhaar(formData.aadhaarNumber),
    panFile: formData.panFile !== null,
    aadhaarFile: formData.aadhaarFile !== null,
  };

  useEffect(() => {
    const allValid = Object.values(validations).every((v) => v === true);
    setIsFormValid(allValid);
  }, [formData]);

  const handleBlur = (field: string) => {
    setTouched({ ...touched, [field]: true });
  };

  const handleSubmit = () => {
    if (isFormValid) {
      onComplete(formData);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8 mb-8 border-t-4 border-blue-600">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
          <div className="w-6 h-6 rounded bg-blue-600"></div>
        </div>
        <h2 className="text-2xl font-bold text-gray-900">Customer KYC & Basic Details</h2>
      </div>

      <div className="mb-8 pb-8 border-b-2 border-blue-100">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-5 h-5 rounded-full bg-blue-600"></div>
          <h3 className="text-lg font-semibold text-gray-800">Personal Details</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormInput
            label="Full Name"
            value={formData.fullName}
            onChange={(value) => setFormData({ ...formData, fullName: value })}
            placeholder="Enter your full name"
            required
            isValid={validations.fullName}
            errorMessage="Name must be at least 2 characters"
            onBlur={() => handleBlur('fullName')}
          />
          <FormInput
            label="Email ID"
            type="email"
            value={formData.email}
            onChange={(value) => setFormData({ ...formData, email: value })}
            placeholder="example@email.com"
            required
            isValid={validations.email}
            errorMessage="Enter a valid email address"
            onBlur={() => handleBlur('email')}
          />
          <FormInput
            label="Mobile Number"
            type="tel"
            value={formData.mobile}
            onChange={(value) => setFormData({ ...formData, mobile: value })}
            placeholder="10-digit mobile number"
            required
            isValid={validations.mobile}
            errorMessage="Enter a valid 10-digit mobile number"
            onBlur={() => handleBlur('mobile')}
          />
          <FormInput
            label="Date of Birth"
            type="date"
            value={formData.dob}
            onChange={(value) => setFormData({ ...formData, dob: value })}
            required
            isValid={validations.dob}
            errorMessage="Must be 18-100 years old"
            onBlur={() => handleBlur('dob')}
          />
        </div>

        <FormInput
          label="Address"
          value={formData.address}
          onChange={(value) => setFormData({ ...formData, address: value })}
          placeholder="Enter your complete address"
          required
          isValid={validations.address}
          errorMessage="Address must be at least 10 characters"
          onBlur={() => handleBlur('address')}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FormInput
            label="City"
            value={formData.city}
            onChange={(value) => setFormData({ ...formData, city: value })}
            placeholder="City"
            required
            isValid={validations.city}
            errorMessage="Enter a valid city"
            onBlur={() => handleBlur('city')}
          />
          <FormInput
            label="State"
            value={formData.state}
            onChange={(value) => setFormData({ ...formData, state: value })}
            placeholder="State"
            required
            isValid={validations.state}
            errorMessage="Enter a valid state"
            onBlur={() => handleBlur('state')}
          />
          <FormInput
            label="Pincode"
            value={formData.pincode}
            onChange={(value) => setFormData({ ...formData, pincode: value })}
            placeholder="6-digit pincode"
            required
            isValid={validations.pincode}
            errorMessage="Enter a valid 6-digit pincode"
            onBlur={() => handleBlur('pincode')}
          />
        </div>
      </div>

      <div className="mb-8 pb-8">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-5 h-5 rounded-full bg-blue-600"></div>
          <h3 className="text-lg font-semibold text-gray-800">KYC Details</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormInput
            label="PAN Number"
            value={formData.panNumber}
            onChange={(value) => setFormData({ ...formData, panNumber: value.toUpperCase() })}
            placeholder="ABCDE1234F"
            required
            isValid={validations.panNumber}
            errorMessage="Enter a valid PAN (e.g., ABCDE1234F)"
            onBlur={() => handleBlur('panNumber')}
          />
          <FormInput
            label="Aadhaar Number"
            value={formData.aadhaarNumber}
            onChange={(value) => setFormData({ ...formData, aadhaarNumber: value })}
            placeholder="12-digit Aadhaar number"
            required
            isValid={validations.aadhaarNumber}
            errorMessage="Enter a valid 12-digit Aadhaar number"
            onBlur={() => handleBlur('aadhaarNumber')}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <FileUpload
            label="PAN Upload"
            value={formData.panFile}
            onChange={(file) => setFormData({ ...formData, panFile: file })}
            required
          />
          <FileUpload
            label="Aadhaar Upload"
            value={formData.aadhaarFile}
            onChange={(file) => setFormData({ ...formData, aadhaarFile: file })}
            required
          />
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={handleSubmit}
          disabled={!isFormValid}
          className={`px-8 py-3 rounded-lg font-semibold text-white transition-all transform ${
            isFormValid
              ? 'bg-blue-600 hover:bg-blue-700 hover:scale-105'
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          Continue
        </button>
      </div>
    </div>
  );
}

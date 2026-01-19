import { Check, AlertCircle } from 'lucide-react';

interface FormInputProps {
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  isValid?: boolean;
  errorMessage?: string;
  onBlur?: () => void;
}

export default function FormInput({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
  isValid,
  errorMessage,
  onBlur
}: FormInputProps) {
  const showValidation = value.length > 0;
  const hasError = showValidation && !isValid;
  const hasSuccess = showValidation && isValid;

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          placeholder={placeholder}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
            hasError
              ? 'border-red-500 focus:ring-red-200'
              : hasSuccess
              ? 'border-green-500 focus:ring-green-200'
              : 'border-gray-300 focus:ring-blue-200'
          }`}
        />
        {showValidation && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            {hasSuccess ? (
              <Check className="text-green-500" size={20} />
            ) : (
              <AlertCircle className="text-red-500" size={20} />
            )}
          </div>
        )}
      </div>
      {hasError && errorMessage && (
        <p className="text-red-500 text-xs mt-1">{errorMessage}</p>
      )}
    </div>
  );
}

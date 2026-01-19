export interface EligibilityData {
  strength: 'strong' | 'medium' | 'weak';
  percentage: number;
  maxLoanAmount: number;
  message: string;
  factors: {
    documentsComplete: boolean;
    ageAppropriate: boolean;
    incomeLevel: number;
  };
}

export const calculateEligibility = (
  dob: string,
  loanCategory: string,
  documentsComplete: boolean
): EligibilityData => {
  const birthDate = new Date(dob);
  const today = new Date();
  const age = today.getFullYear() - birthDate.getFullYear();

  const ageAppropriate = age >= 21 && age <= 65;

  let basePercentage = 50;
  let maxLoanAmount = 500000;

  if (documentsComplete) {
    basePercentage += 20;
  }

  if (ageAppropriate) {
    basePercentage += 15;
  }

  const estimatedIncome = 500000;

  if (estimatedIncome > 0) {
    basePercentage += 15;
    maxLoanAmount = Math.min(estimatedIncome * 3, 5000000);
  }

  const percentage = Math.min(basePercentage, 100);

  let strength: 'strong' | 'medium' | 'weak';
  if (percentage >= 75) {
    strength = 'strong';
  } else if (percentage >= 50) {
    strength = 'medium';
  } else {
    strength = 'weak';
  }

  const messages = {
    strong: 'Your application is strong! You have a high chance of loan approval.',
    medium: 'Your application is moderate. Our team will review your details for approval.',
    weak: 'Your application needs additional verification. Please provide more documentation.',
  };

  return {
    strength,
    percentage,
    maxLoanAmount,
    message: messages[strength],
    factors: {
      documentsComplete,
      ageAppropriate,
      incomeLevel: estimatedIncome,
    },
  };
};

export const calculateEMI = (
  principal: number,
  annualRate: number,
  months: number
): number => {
  const monthlyRate = annualRate / 100 / 12;

  if (monthlyRate === 0) {
    return principal / months;
  }

  const emi =
    (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
    (Math.pow(1 + monthlyRate, months) - 1);

  return Math.round(emi);
};

export const calculateTotalAmount = (emi: number, months: number): number => {
  return emi * months;
};

export const isAffordable = (
  emi: number,
  estimatedMonthlyIncome: number
): { affordable: boolean; percentage: number } => {
  const maxAffordableEMI = estimatedMonthlyIncome * 0.4;
  const percentage = (emi / estimatedMonthlyIncome) * 100;

  return {
    affordable: emi <= maxAffordableEMI,
    percentage: Math.round(percentage),
  };
};

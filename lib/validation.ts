export interface CheckoutFormData {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  zipCode: string
  cardNumber: string
  cardExpiry: string
  cardCvc: string
}

export interface ValidationResult {
  isValid: boolean
  errors: Record<string, string>
}

export function validateCheckoutForm(data: CheckoutFormData): ValidationResult {
  const errors: Record<string, string> = {}

  // Contact validation
  if (!data.firstName.trim()) {
    errors.firstName = "First name is required"
  }
  if (!data.lastName.trim()) {
    errors.lastName = "Last name is required"
  }
  if (!data.email.trim()) {
    errors.email = "Email is required"
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Invalid email format"
  }
  if (!data.phone.trim()) {
    errors.phone = "Phone number is required"
  } else if (!/^\d{10}$/.test(data.phone.replace(/\D/g, ""))) {
    errors.phone = "Phone must be 10 digits"
  }

  // Address validation
  if (!data.address.trim()) {
    errors.address = "Address is required"
  }
  if (!data.city.trim()) {
    errors.city = "City is required"
  }
  if (!data.state.trim()) {
    errors.state = "State is required"
  }
  if (!data.zipCode.trim()) {
    errors.zipCode = "ZIP code is required"
  } else if (!/^\d{5}$/.test(data.zipCode)) {
    errors.zipCode = "ZIP code must be 5 digits"
  }

  // Payment validation
  if (!data.cardNumber.trim()) {
    errors.cardNumber = "Card number is required"
  } else if (!/^\d{16}$/.test(data.cardNumber.replace(/\s/g, ""))) {
    errors.cardNumber = "Card number must be 16 digits"
  }
  if (!data.cardExpiry.trim()) {
    errors.cardExpiry = "Expiry date is required"
  } else if (!/^\d{2}\/\d{2}$/.test(data.cardExpiry)) {
    errors.cardExpiry = "Format must be MM/YY"
  }
  if (!data.cardCvc.trim()) {
    errors.cardCvc = "CVC is required"
  } else if (!/^\d{3}$/.test(data.cardCvc)) {
    errors.cardCvc = "CVC must be 3 digits"
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

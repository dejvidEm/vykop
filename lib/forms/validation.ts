export interface ContactFormData {
  name: string
  phone: string
  email: string
  location: string
  projectType: string
  message: string
}

export interface FormErrors {
  name?: string
  phone?: string
  email?: string
  location?: string
  message?: string
  [key: string]: string | undefined
}

export function validateContactForm(data: ContactFormData): FormErrors {
  const errors: FormErrors = {}

  if (!data.name.trim()) {
    errors.name = "Zadajte meno"
  }

  if (!data.phone.trim()) {
    errors.phone = "Zadajte telefónne číslo"
  } else if (!/^[+\d][\d\s/-]{7,}$/.test(data.phone.trim())) {
    errors.phone = "Zadajte platné telefónne číslo"
  }

  if (data.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Zadajte platný e-mail"
  }

  if (!data.location.trim()) {
    errors.location = "Zadajte lokalitu"
  }

  if (!data.message.trim()) {
    errors.message = "Popíšte, čo potrebujete"
  } else if (data.message.trim().length < 12) {
    errors.message = "Doplňte viac detailov (aspoň 12 znakov)"
  }

  return errors
}

export function hasErrors(errors: FormErrors): boolean {
  return Object.keys(errors).length > 0
}

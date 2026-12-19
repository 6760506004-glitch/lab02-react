import { useState } from 'react'
import { validateProjectForm } from '../utils/validators'

const defaultValues = {
  title: '',
  owner: '',
  email: '',
  category: '',
}

export function useProjectForm(onValidSubmit) {
  const [values, setValues] = useState(defaultValues)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setSubmitted(false)
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validateProjectForm(values)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return false
    }

    await onValidSubmit(values)
    setValues(defaultValues)
    setSubmitted(true)
    return true
  }

  return {
    values,
    errors,
    submitted,
    handleChange,
    handleSubmit,
  }
}
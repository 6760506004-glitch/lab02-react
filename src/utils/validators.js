export function validateProjectForm(form) {
  const errors = {}

  if (!form.title.trim()) {
    errors.title = 'กรุณากรอกชื่อโครงการ'
  } else if (form.title.trim().length < 3) {
    errors.title = 'ชื่อโครงการต้องมีอย่างน้อย 3 ตัวอักษร'
  }

  if (!form.owner.trim()) {
    errors.owner = 'กรุณากรอกชื่อผู้รับผิดชอบ'
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!form.email.trim()) {
    errors.email = 'กรุณากรอกอีเมลติดต่อ'
  } else if (!emailRegex.test(form.email.trim())) {
    errors.email = 'รูปแบบอีเมลไม่ถูกต้อง'
  }

  if (!form.category.trim()) {
    errors.category = 'กรุณาเลือกหมวดหมู่โครงการ'
  }

  return errors
}
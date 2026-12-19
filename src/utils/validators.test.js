import { describe, it, expect } from 'vitest'
import { validateProjectForm } from './validators'

describe('validateProjectForm', () => {
  it('ควรผ่านเมื่อกรอกข้อมูลครบถ้วนและถูกต้อง', () => {
    const data = {
      title: 'ระบบจองห้องประชุม',
      owner: 'สมชาย ใจดี',
      email: 'somchai@mail.com',
      category: 'Web App',
    }
    const errors = validateProjectForm(data)
    expect(Object.keys(errors).length).toBe(0)
  })

  it('ควรแจ้ง error เมื่อไม่กรอกข้อมูลเลย', () => {
    const data = { title: '', owner: '', email: '', category: '' }
    const errors = validateProjectForm(data)
    expect(errors.title).toBeDefined()
    expect(errors.owner).toBeDefined()
    expect(errors.email).toBeDefined()
    expect(errors.category).toBeDefined()
  })

  it('ควรแจ้ง error เมื่อรูปแบบอีเมลไม่ถูกต้อง', () => {
    const data = {
      title: 'ระบบจองห้องประชุม',
      owner: 'สมชาย ใจดี',
      email: 'invalid-email',
      category: 'Web App',
    }
    const errors = validateProjectForm(data)
    expect(errors.email).toBeDefined()
  })

  it('ควรแจ้ง error เมื่อไม่เลือกหมวดหมู่', () => {
    const data = {
      title: 'ระบบจองห้องประชุม',
      owner: 'สมชาย ใจดี',
      email: 'somchai@mail.com',
      category: '',
    }
    const errors = validateProjectForm(data)
    expect(errors.category).toBeDefined()
  })
})
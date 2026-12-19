import { useProjectForm } from '../hooks/useProjectForm'

export default function ProjectForm({ onAddProject, isLoading }) {
  console.log('ProjectForm rendered')
  const { values, errors, submitted, handleChange, handleSubmit } = useProjectForm(onAddProject)

  return (
    <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '480px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
      <div>
        <label htmlFor="title">ชื่อโครงการ</label><br />
        <input id="title" name="title" value={values.title} onChange={handleChange} placeholder="เช่น ระบบจองห้องประชุม" style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }} />
        {errors.title && <p style={{ color: 'red', margin: '4px 0 0 0', fontSize: '14px' }}>{errors.title}</p>}
      </div>

      <div>
        <label htmlFor="owner">ผู้รับผิดชอบ</label><br />
        <input id="owner" name="owner" value={values.owner} onChange={handleChange} placeholder="เช่น สมชาย ใจดี" style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }} />
        {errors.owner && <p style={{ color: 'red', margin: '4px 0 0 0', fontSize: '14px' }}>{errors.owner}</p>}
      </div>

      <div>
        <label htmlFor="email">อีเมลติดต่อ</label><br />
        <input id="email" name="email" type="email" value={values.email} onChange={handleChange} placeholder="example@mail.com" style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }} />
        {errors.email && <p style={{ color: 'red', margin: '4px 0 0 0', fontSize: '14px' }}>{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="category">หมวดหมู่</label><br />
        <select id="category" name="category" value={values.category} onChange={handleChange} style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}>
          <option value="">-- เลือกหมวดหมู่ --</option>
          <option value="Web App">Web App</option>
          <option value="Mobile App">Mobile App</option>
          <option value="AI / Data">AI / Data</option>
        </select>
        {errors.category && <p style={{ color: 'red', margin: '4px 0 0 0', fontSize: '14px' }}>{errors.category}</p>}
      </div>

      <button type="submit" disabled={isLoading} style={{ padding: '10px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
        {isLoading ? 'กำลังบันทึก...' : 'เพิ่มโครงการ'}
      </button>

      {submitted && <p style={{ color: 'green', margin: '4px 0 0 0' }}>บันทึกข้อมูลโครงการสำเร็จ!</p>}
    </form>
  )
}
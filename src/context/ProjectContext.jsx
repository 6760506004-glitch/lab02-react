import { createContext, useContext, useState } from 'react'

const ProjectContext = createContext(null)

const initialProjects = [
  {
    id: 1,
    title: 'ระบบติดตามงาน LAB02',
    owner: 'สมชาย ใจดี',
    email: 'somchai@example.com',
    category: 'Web App',
  },
  {
    id: 2,
    title: 'แอปจัดการรายรับรายจ่าย',
    owner: 'สมหญิง รักเรียน',
    email: 'somying@example.com',
    category: 'Mobile App',
  },
]

export function ProjectProvider({ children }) {
  const [projects, setProjects] = useState(initialProjects)
  const [status, setStatus] = useState('idle') // 'idle' | 'loading' | 'error'
  const [errorMessage, setErrorMessage] = useState('')

  const addProject = (newProject) => {
    setStatus('loading')
    setErrorMessage('')

    return new Promise((resolve) => {
      setTimeout(() => {
        const item = {
          ...newProject,
          id: Date.now(),
        }
        setProjects((prev) => [item, ...prev])
        setStatus('idle')
        resolve(item)
      }, 600)
    })
  }

  const removeProject = (id) => {
    setProjects((prev) => prev.filter((item) => item.id !== id))
  }

  const clearProjects = () => {
    setProjects([])
  }

  const triggerError = () => {
    setStatus('error')
    setErrorMessage('จำลองข้อผิดพลาด: ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้')
  }

  const resetStatus = () => {
    setStatus('idle')
    setErrorMessage('')
  }

  return (
    <ProjectContext.Provider
      value={{
        projects,
        status,
        errorMessage,
        addProject,
        removeProject,
        clearProjects,
        triggerError,
        resetStatus,
      }}
    >
      {children}
    </ProjectContext.Provider>
  )
}

export function useProjectContext() {
  const ctx = useContext(ProjectContext)
  if (!ctx) {
    throw new Error('useProjectContext ต้องใช้ภายใน ProjectProvider')
  }
  return ctx
}
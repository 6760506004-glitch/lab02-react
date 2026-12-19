import { useProjectContext } from '../context/ProjectContext'
import ProjectForm from '../components/ProjectForm'
import StatusBanner from '../components/StatusBanner'

export default function Home() {
  const { addProject, status, errorMessage, resetStatus } = useProjectContext()

  return (
    <main style={{ maxWidth: '900px', margin: '0 auto', padding: '0 24px' }}>
      <h1>หน้าหลัก (Home)</h1>
      <p>เพิ่มข้อมูลโครงการใหม่เข้าสู่ระบบ (URL: /)</p>

      <StatusBanner status={status} errorMessage={errorMessage} onReset={resetStatus} />
      <ProjectForm onAddProject={addProject} isLoading={status === 'loading'} />
    </main>
  )
}
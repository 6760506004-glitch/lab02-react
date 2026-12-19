import { useProjectContext } from '../context/ProjectContext'
import ProjectCard from '../components/ProjectCard'
import StatusBanner from '../components/StatusBanner'

export default function Items() {
  const { projects, removeProject, clearProjects, status, errorMessage, triggerError, resetStatus } = useProjectContext()

  return (
    <main style={{ maxWidth: '900px', margin: '0 auto', padding: '0 24px' }}>
      <h1>รายการโครงการ (Items)</h1>
      <p>จำนวนโครงการทั้งหมด: {projects.length} รายการ (URL: /items)</p>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <button onClick={triggerError} style={{ padding: '6px 12px', cursor: 'pointer' }}>
          จำลอง Error State
        </button>
        <button onClick={clearProjects} style={{ padding: '6px 12px', cursor: 'pointer' }}>
          ล้างรายการทั้งหมด
        </button>
      </div>

      <StatusBanner status={status} errorMessage={errorMessage} onReset={resetStatus} />

      {projects.length === 0 ? (
        <p style={{ color: '#666' }}>ยังไม่มีข้อมูลโครงการ (Empty State)</p>
      ) : (
        projects.map((project) => (
          <ProjectCard key={project.id} project={project} onRemove={removeProject} />
        ))
      )}
    </main>
  )
}
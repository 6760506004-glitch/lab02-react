export default function ProjectCard({ project, onRemove }) {
  return (
    <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '16px', marginBottom: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>
        <h3 style={{ margin: '0 0 6px 0' }}>{project.title}</h3>
        <p style={{ margin: '0 0 4px 0', color: '#555' }}>ผู้รับผิดชอบ: {project.owner}</p>
        <p style={{ margin: '0 0 4px 0', color: '#555' }}>อีเมล: {project.email}</p>
        <span style={{ fontSize: '12px', backgroundColor: '#f3f4f6', padding: '2px 8px', borderRadius: '4px' }}>
          {project.category}
        </span>
      </div>
      {onRemove && (
        <button onClick={() => onRemove(project.id)} style={{ padding: '6px 12px', color: '#b91c1c', cursor: 'pointer' }}>
          ลบ
        </button>
      )}
    </div>
  )
}
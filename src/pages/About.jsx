export default function About() {
  return (
    <main style={{ maxWidth: '900px', margin: '0 auto', padding: '0 24px' }}>
      <h1>เกี่ยวกับโปรเจกต์ (About)</h1>
      <p>โปรเจกต์นี้พัฒนาขึ้นเพื่อฝึกปฏิบัติงาน LAB02 React (URL: /about)</p>
      <ul>
        <li>Component Architecture (4 Components)</li>
        <li>React Router (3 Routes: /, /items, /about)</li>
        <li>Context API และ Custom Hook (useProjectForm)</li>
        <li>Form Validation และ Vitest</li>
      </ul>
    </main>
  )
}
export default function StatusBanner({ status, errorMessage, onReset }) {
  console.log('StatusBanner rendered')

  if (status === 'idle') return null

  if (status === 'loading') {
    return (
      <div style={{ padding: '12px', backgroundColor: '#e0f2fe', color: '#0369a1', borderRadius: '6px', marginBottom: '16px' }}>
        กำลังบันทึกข้อมูล...
      </div>
    )
  }

  return (
    <div style={{ padding: '12px', backgroundColor: '#fee2e2', color: '#b91c1c', borderRadius: '6px', marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span>{errorMessage || 'เกิดข้อผิดพลาด'}</span>
      {onReset && (
        <button onClick={onReset} style={{ padding: '4px 8px', cursor: 'pointer' }}>
          ปิด
        </button>
      )}
    </div>
  )
}
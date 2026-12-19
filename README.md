# LAB02 React

โปรเจกต์ React + Vite สำหรับปฏิบัติการครั้งที่ 2 (รหัสนักศึกษา: 6760506004)

## คำสั่งที่ใช้

- `npm install` ติดตั้ง dependencies
- `npm run dev` เปิดเว็บสำหรับพัฒนา
- `npm test` รัน Vitest
- `npm run build` สร้าง production build

## Component Hierarchy

```text
App
└── ProjectProvider (Context)
    ├── Navbar
    └── Routes
        ├── Home
        │   ├── ProjectForm (useProjectForm + validators)
        │   └── StatusBanner
        ├── Items
        │   ├── StatusBanner (Loading / Error / Empty)
        │   └── ProjectCard
        └── About
```

โครงสร้างหลักแบ่งเป็น `components`, `pages`, `hooks`, `context` และ `utils` ตามหน้าที่
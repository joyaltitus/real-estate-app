# Real Estate Marketplace — Project Context

## Tech Stack
- Frontend: React (Vite) + react-router-dom + axios — deployed on Vercel
- Backend: Node.js + Express — deployed on Render
- Database + Storage + Auth: Supabase
- Language: Plain JavaScript (ES modules), not TypeScript
- Styling: Plain CSS, no Tailwind

## Folder Layout
```
real-estate-app/
├── backend/
│   ├── server.js
│   ├── supabaseClient.js
│   ├── routes/        (added in Part 2)
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── supabaseClient.js
│   │   ├── pages/     (added in Part 3)
│   │   └── components/ (added in Part 3)
│   └── .env
└── CLAUDE.md
```

## Database Tables (Supabase)
- **users** (id, email, full_name, phone)
- **properties** (id, user_id FK, title, description, listing_type, property_type, price, city, address, latitude, longitude, landmarks, bedrooms, bathrooms, area_sqft, amenities[], status)
- **property_images** (id, property_id FK, image_url, display_order)
- **favorites** (id, user_id FK, property_id FK)

## Coding Rules
- Plain JS, ES modules (import/export), no TypeScript
- One-line comment above every function
- Simplest solution always
- Use Supabase client (not raw SQL) in backend routes

## Status
- Part 1 complete: setup done, both apps deployed, DB tables created
- Part 2 complete: backend API routes built (signup, login, list properties, get one property, create property)

## Parts Overview
- **Part 1**: Project setup, Supabase tables, deploy skeleton apps
- **Part 2**: Backend API routes — auth + property CRUD (no images)
- **Part 3**: Frontend pages + components (pages/ and components/ dirs added)
- **Next**: Continue building out frontend UI

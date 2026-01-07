# Task CRUD Frontend

Modern, beautiful Next.js frontend for the Task CRUD application. Features a responsive design with Tailwind CSS, real-time data fetching, and a polished user experience.

## Features

- Modern, responsive UI with Tailwind CSS
- Real-time task management (Create, Read, Update, Delete)
- Task filtering by status and priority
- Task statistics dashboard
- Beautiful form modal with validation
- Toast notifications for user feedback
- Mobile-first responsive design
- Smooth animations and transitions

## Prerequisites

- Node.js 18+ or just ensure you have npm/yarn/pnpm
- Backend API running on `http://localhost:8000`

## Setup

### 1. Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
# or using UV (if available)
uv pip install -e .
```

### 2. Configure Environment

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Update the API URL if your backend is running on a different address:

```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### 3. Run Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run build
npm start
```

## Project Structure

```
frontend/
├── app/
│   ├── layout.tsx           # Root layout with providers
│   ├── page.tsx             # Main dashboard page
│   └── globals.css          # Global styles
├── components/
│   ├── Button.tsx           # Reusable button component
│   ├── TaskCard.tsx         # Task display card
│   └── TaskForm.tsx         # Create/Edit task modal
├── lib/
│   └── api.ts               # API client and types
├── public/                  # Static assets
├── package.json             # Dependencies
├── tsconfig.json            # TypeScript config
├── tailwind.config.ts       # Tailwind CSS config
├── postcss.config.js        # PostCSS config
├── next.config.ts           # Next.js config
└── README.md                # This file
```

## Components

### Button Component
Reusable button with variants (primary, secondary, danger, success) and sizes (sm, md, lg).

**Props:**
- `variant`: Button style variant
- `size`: Button size
- `isLoading`: Show loading spinner
- `icon`: Icon element
- Standard HTML button props

### TaskCard Component
Displays individual task with status, priority, dates, and action buttons.

**Props:**
- `task`: Task object
- `onEdit`: Edit button callback
- `onDelete`: Delete button callback

### TaskForm Component
Modal form for creating and editing tasks.

**Props:**
- `task`: Optional task object for editing
- `onSuccess`: Called after successful submission
- `onCancel`: Called when form is cancelled

## API Integration

The frontend communicates with the backend API using the `tasksApi` client in `lib/api.ts`.

### Available Methods

```typescript
// Create a new task
await tasksApi.create(data)

// Get all tasks with optional filtering
await tasksApi.getAll(skip, limit, status, priority)

// Get a specific task
await tasksApi.getById(id)

// Update a task
await tasksApi.update(id, data)

// Delete a task
await tasksApi.delete(id)

// Get task statistics
await tasksApi.getStats()
```

## Features

### Dashboard Statistics
Real-time statistics showing:
- Total number of tasks
- Tasks by status (Pending, In Progress, Completed, Cancelled)
- Tasks by priority (Low, Medium, High, Critical)

### Filtering
Filter tasks by:
- Status: All, Pending, In Progress, Completed, Cancelled
- Priority: All, Low, Medium, High, Critical

### Task Management
- **Create**: Add new tasks with title, description, status, and priority
- **Read**: View all tasks with detailed information
- **Update**: Edit existing tasks
- **Delete**: Remove tasks with confirmation dialog

## Styling

Built with Tailwind CSS for rapid UI development. All components are styled with a modern, gradient design with smooth transitions.

### Color Scheme
- Primary: Blue (#0ea5e9 - #0284c7)
- Secondary: Gray
- Success: Green
- Danger: Red
- Warning: Yellow

## Error Handling

Toast notifications display:
- Success messages on task creation/update/deletion
- Error messages with details
- Loading states during operations

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

### Linting
```bash
npm run lint
```

### Formatting
```bash
npm run format
```

### Build
```bash
npm run build
```

## Troubleshooting

### API Connection Error
- Ensure backend is running on `http://localhost:8000`
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Verify CORS is enabled on backend

### Build Errors
- Delete `node_modules` and `.next` folder
- Run `npm install` again
- Try `npm run build`

### Port Already in Use
Change the development server port:
```bash
npm run dev -- -p 3001
```

## License

MIT

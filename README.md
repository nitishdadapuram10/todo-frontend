# Todo App Frontend

A modern, responsive todo application built with Next.js 15, TypeScript, and Tailwind CSS. Features a clean, intuitive interface for managing tasks with color coding and real-time updates.

## 🚀 Features

- **Modern UI**: Clean, responsive design with dark theme
- **Task Management**: Create, edit, delete, and toggle task completion
- **Color Coding**: Assign colors to tasks for better organization
- **Real-time Updates**: Instant feedback and updates
- **Validation**: Client-side and server-side validation
- **Responsive Design**: Works on all device sizes
- **TypeScript**: Full type safety
- **Optimized Performance**: Built with Next.js 15 and Turbopack

## 🛠️ Tech Stack

- **Next.js 15** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework  
- **Axios** - HTTP client for API calls
- **Inter Font** - Google Fonts integration

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Todo Backend API** running (see backend repository)
- **Git**

## ⚙️ Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/nitishdadapuram10/todo-frontend.git
cd todo-frontend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
1. Copy the example environment file:
```bash
cp .env.example .env.local
```

2. Update the `.env.local` file with your backend API URL:
```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

### 4. Start the Backend API
Make sure your backend API is running on `http://localhost:4000` before starting the frontend.

## 🚀 Running the Application

### Development Mode
```bash
npm run dev
```

The application will be available at: `http://localhost:3000`

### Production Mode
```bash
npm run build
npm start
```

## 🎨 Design Features

### Color Palette
- **Primary Blue**: `#4EA8DE` - Used for "Todo" text and primary actions
- **Primary Purple**: `#5E60CE` - Used for "App" text and completed tasks
- **Dark Blue**: `#1E6F9F` - Used for buttons and accents
- **Light Purple**: `#8284FA` - Used for secondary text
- **Background**: `#0D0D0D` - Main dark background
- **Cards**: `#1A1A1A` - Task card background
- **Borders**: `#333333` - Subtle borders and dividers

### Typography
- **Font Family**: Inter (Google Fonts)
- **Title**: 40px, 900 weight
- **Body**: Various weights (400-900)

### Task Colors
Users can choose from 9 different colors for their tasks:
- Red, Orange, Yellow, Green, Blue, Indigo, Purple, Pink, Amber

## 📱 Pages & Components

### Pages
- **`/`** - Redirects to `/tasks`
- **`/tasks`** - Main task list page
- **`/tasks/new`** - Create new task page
- **`/tasks/[id]`** - Edit existing task page

### Components
- **`TaskCard`** - Individual task display with toggle and delete
- **`TaskForm`** - Reusable form for creating/editing tasks
- **`Layout`** - App layout with header and navigation

## 🗂️ Project Structure

```
todo-frontend/
├── app/
│   ├── globals.css           # Global styles
│   ├── layout.tsx           # Root layout component
│   ├── page.tsx             # Home page (redirects to /tasks)
│   └── tasks/
│       ├── page.tsx         # Task list page
│       ├── new/
│       │   └── page.tsx     # Create task page
│       └── [id]/
│           └── page.tsx     # Edit task page
├── components/
│   ├── TaskCard.tsx         # Task display component
│   └── TaskForm.tsx         # Task form component
├── lib/
│   └── api.ts              # API client configuration
├── public/                  # Static assets
├── .env.example            # Environment variables example
├── package.json            # Dependencies and scripts
├── tailwind.config.ts      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── README.md              # This file
```

## 🔧 Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build the application for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## 🌐 API Integration

The frontend communicates with the backend API through the following endpoints:

- `GET /tasks` - Fetch all tasks
- `GET /tasks/:id` - Fetch specific task
- `POST /tasks` - Create new task
- `PUT /tasks/:id` - Update existing task
- `DELETE /tasks/:id` - Delete task

### API Client
The API client is configured in `lib/api.ts` using Axios with:
- Base URL configuration
- Request/response interceptors
- Error handling
- TypeScript types

## 🎯 Features in Detail

### Task Management
- **Create Tasks**: Add new tasks with title and color
- **Edit Tasks**: Modify existing task details
- **Toggle Completion**: Mark tasks as done/undone
- **Delete Tasks**: Remove tasks with confirmation
- **Color Organization**: Visual categorization with 9 colors

### User Experience
- **Loading States**: Visual feedback during API calls
- **Error Handling**: User-friendly error messages
- **Validation**: Real-time form validation
- **Responsive**: Works on mobile, tablet, and desktop
- **Empty States**: Helpful messages when no tasks exist

### Performance
- **Next.js 15**: Latest framework optimizations
- **Turbopack**: Fast development builds
- **Code Splitting**: Automatic route-based splitting
- **Optimized Images**: Next.js image optimization
- **Font Optimization**: Google Fonts with `next/font`

## 🚨 Troubleshooting

### Common Issues

#### 1. "Network Error" when creating tasks
- Ensure the backend API is running on `http://localhost:4000`
- Check that CORS is enabled on the backend
- Verify `NEXT_PUBLIC_API_URL` in `.env.local`

#### 2. Tasks not loading
- Check browser console for errors
- Verify backend API is accessible
- Ensure database is properly set up

#### 3. Styling issues
- Run `npm run build` to regenerate Tailwind classes
- Check that all Tailwind classes are properly imported

#### 4. TypeScript errors
- Run `npm run type-check` to see detailed errors
- Ensure all dependencies are properly installed

## 📝 Environment Variables

Create a `.env.local` file in the root directory:

```env
# Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:4000

# Optional: Enable development features
NODE_ENV=development
```

## 🔒 Security

- **Input Validation**: Client-side validation with server-side backup
- **XSS Protection**: React's built-in XSS protection
- **CSRF Protection**: API calls use proper headers
- **Environment Variables**: Sensitive data in environment files

## 📱 Browser Support

- **Chrome** (latest)
- **Firefox** (latest)
- **Safari** (latest)
- **Edge** (latest)

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Nitish Dadapuram**
- GitHub: [@nitishdadapuram10](https://github.com/nitishdadapuram10)
- Email: nitish6867@gmail.com

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 🙏 Acknowledgments

- **Next.js Team** - For the amazing framework
- **Tailwind CSS** - For the utility-first CSS framework
- **Vercel** - For hosting and deployment platform

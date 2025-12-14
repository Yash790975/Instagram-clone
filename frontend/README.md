# Instagram Mini Clone - Frontend

A full-featured Instagram clone frontend built with React.js, Tailwind CSS, and React Router.

## 🚀 Features

### ✅ Complete Authentication System
- User Registration with email verification 
- OTP Verification
- Login/Logout
- Protected Routes
- Token-based Authentication

### ✅ Core Features
- **Home Feed** - View posts from followed users
- **Create Post** - Upload posts with image URL and caption
- **Like/Unlike Posts** - Interactive like system
- **Comments** - Add, view, and delete comments
- **Profile Page** - View user stats and posts grid
- **Post Details** - Full post view with all comments
- **Responsive Design** - Works on all devices

### ✅ User Experience
- Real-time UI updates
- Toast notifications for all actions
- Loading spinners
- Image preview on post creation
- Smooth navigation
- Clean Instagram-like UI

## 📁 Project Structure

```
instagram-frontend/
│
├── public/
│   └── index.html
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── PostCard.jsx
│   │   ├── CommentList.jsx
│   │   ├── CreatePost.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── LoadingSpinner.jsx
│   │
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── VerifyOTP.jsx
│   │   ├── Home.jsx
│   │   ├── PostDetail.jsx
│   │   ├── Profile.jsx
│   │   └── CreatePostPage.jsx
│   │
│   ├── services/
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── postService.js
│   │   ├── followService.js
│   │   ├── likeService.js
│   │   └── commentService.js
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── utils/
│   │   └── helpers.js
│   │
│   ├── App.jsx
│   ├── index.js
│   └── index.css
│
├── package.json
├── tailwind.config.js
└── README.md
```

## 🛠️ Technologies Used

- **React.js** - Frontend framework
- **React Router DOM** - Routing and navigation
- **Axios** - HTTP client for API calls
- **Tailwind CSS** - Utility-first CSS framework
- **React Hot Toast** - Toast notifications
- **Local Storage** - Token persistence

## 📦 Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd instagram-frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure API Base URL**
Update the API base URL in `src/services/api.js`:
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

4. **Start the development server**
```bash
npm start
```

The app will open at `http://localhost:3000`

## 🔧 Configuration

### Tailwind CSS Setup
Already configured in `tailwind.config.js`. All Tailwind utilities are available.

### API Configuration
All API endpoints are configured in the services folder:
- `authService.js` - Authentication APIs
- `postService.js` - Post management APIs
- `followService.js` - Follow/Unfollow APIs
- `likeService.js` - Like/Unlike APIs
- `commentService.js` - Comment APIs

## 🎯 Usage

### 1. Sign Up
- Navigate to `/signup`
- Enter username, email, and password
- You'll receive an OTP in your email

### 2. Verify OTP
- Enter the 6-digit OTP sent to your email
- Account will be verified and you'll be logged in

### 3. Login
- Navigate to `/login`
- Enter email and password
- You'll be redirected to the home feed

### 4. Create Post
- Click the "+" icon in navbar or navigate to `/create`
- Enter image URL and caption
- Click "Share Post"

### 5. Interact with Posts
- Like/Unlike posts by clicking the heart icon
- Add comments in the comment input
- View all comments by clicking comment icon
- Click on any post to view details

### 6. View Profile
- Click profile icon in navbar
- View your stats (posts, followers, following)
- See all your posts in a grid layout

## 🔐 Authentication Flow

1. User registers → OTP sent to email
2. User verifies OTP → Token generated
3. Token stored in localStorage
4. Token attached to all authenticated requests
5. Protected routes check for valid token
6. Invalid/expired tokens redirect to login

## 📱 API Integration

All backend endpoints from the Postman collection are integrated:

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/verify-otp` - Verify OTP
- `POST /auth/login` - Login user
- `POST /auth/forgot-password` - Request password reset
- `POST /auth/reset-password` - Reset password

### Posts
- `POST /posts` - Create new post
- `GET /posts/feed` - Get user feed
- `GET /posts/:postId` - Get single post
- `DELETE /posts/:postId` - Delete post

### Likes
- `POST /likes/:postId` - Like a post
- `DELETE /likes/:postId` - Unlike a post
- `GET /likes/:postId` - Get post likes

### Comments
- `POST /comments/:postId` - Add comment
- `GET /comments/:postId` - Get post comments
- `DELETE /comments/:commentId` - Delete comment

### Follow System
- `POST /follow/:userId` - Follow user
- `DELETE /follow/:userId` - Unfollow user
- `GET /follow/followers/:userId` - Get followers
- `GET /follow/following/:userId` - Get following

## 🎨 UI Components

### Navbar
- Logo and app name
- Home, Create, Profile navigation
- Logout button
- Active state indicators

### PostCard
- User avatar and username
- Post image
- Like, comment, share buttons
- Caption and timestamp
- Comment section
- Add comment input

### CommentList
- Display all comments
- User avatars
- Delete comment (own comments only)
- Add new comment functionality

### LoadingSpinner
- Centered loading animation
- Full-screen option
- Multiple size variants

## 🚦 Routes

- `/login` - Login page (public)
- `/signup` - Signup page (public)
- `/verify-otp` - OTP verification (public)
- `/` - Home feed (protected)
- `/create` - Create post page (protected)
- `/post/:postId` - Post detail page (protected)
- `/profile` - User profile (protected)

## 🔍 Helper Functions

Located in `src/utils/helpers.js`:
- `formatRelativeTime()` - Convert date to "2 hours ago" format
- `truncateText()` - Truncate long text with ellipsis
- `formatNumber()` - Format numbers with commas
- `formatCompactNumber()` - Format large numbers (1K, 1M)
- `isValidEmail()` - Email validation
- `isValidUrl()` - URL validation
- `getInitials()` - Get user initials
- `handleApiError()` - Standardized error handling

## 🐛 Error Handling

- API errors caught and displayed via toast
- Network errors handled gracefully
- Form validation with helpful messages
- 401 errors auto-redirect to login
- Loading states for all async operations

## 🎯 Best Practices

- Component-based architecture
- Separation of concerns (components, pages, services)
- Centralized API configuration
- Reusable utility functions
- Protected route implementation
- Token refresh handling
- Responsive design
- Accessible UI components

## 📝 Environment Variables

Create a `.env` file in the root directory:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 🚀 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Developer

Built with ❤️ for learning and practice

---

**Note**: Make sure your backend server is running on `http://localhost:5000` before starting the frontend application.
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import AuthLayout from './layouts/AuthLayout';
import ProtectedRoute from './components/ProtectedRoute'; // ◄ 1. Imports our new security gateway guard component

// Global State Context Providers
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { HairDataProvider } from './context/HairDataContext';

// Pages
import Home from './pages/Home';
import NotFound from './pages/NotFound';

// Features
import AIHub from './features/ai/AIHub';
import HairScan from './features/ai-hair-scan/HairScan';
import HairDiary from './features/hair-diary/HairDiary';
import Dashboard from './features/dashboard/Dashboard';
import Shop from './features/shop/Shop';
import Contact from './features/support/Contact';
import About from './features/about/About';
import HairQuiz from './features/quiz/HairQuiz';
import RoutineResults from './features/routine-results/RoutineResults';
import Gamification from './features/gamification/Gamification';
import SignIn from './features/auth/SignIn';
import SignUp from './features/auth/SignUp';
import SignOutButton from './features/auth/SignOutButton';
import Profile from './features/profile/Profile';
import Settings from './features/profile/Settings';

// Components
import Footer from './components/Footer';

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <HairDataProvider>
          <Router>
            <Routes>
              
              {/* 1. Main App & Marketing Layout Wrapper */}
              <Route element={<MainLayout />}>
                
                {/* 🔓 PUBLIC PUBLIC PAGES: Anyone can browse these without logging in */}
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/support" element={<Contact />} />

                {/* 🔒 PROTECTED ROUTE UMBRELLA FIREWALL */}
                <Route element={<ProtectedRoute />}>
                  {/* Internal paths are completely blocked unless user is verified */}
                  <Route path="/ai-hub" element={<AIHub />} />
                  <Route path="/scan" element={<HairScan />} />
                  <Route path="/diary" element={<HairDiary />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/shop" element={<Shop />} />
                  <Route path="/quiz" element={<HairQuiz />} />
                  <Route path="/routine" element={<RoutineResults />} />
                  <Route path="/gamification" element={<Gamification />} />
                  
                  {/* Profile Routes */}
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/settings" element={<Settings />} />
                </Route>

                {/* Public Global Fallback */}
                <Route path="*" element={<NotFound />} />
              </Route>

              {/* 2. Flat Sign In Route (Loads perfectly at http://localhost:5173/signin) */}
              <Route path="/signin" element={<AuthLayout />}>
                <Route index element={<SignIn />} />
              </Route> 

              {/* 3. Flat Sign Up Route (Loads perfectly at http://localhost:5173/signup) */}
              <Route path="/signup" element={<AuthLayout />}>
                <Route index element={<SignUp />} />
              </Route> 
              
              {/* 4. Safe Sign Out Route Layer */}
              <Route path="/signout" element={<SignOutButton />} />
 
            </Routes>
            <Footer />
          </Router>
        </HairDataProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}



// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import MainLayout from './layouts/MainLayout';
// import AuthLayout from './layouts/AuthLayout';
//  // import { ThemeProvider } from './context/ThemeContext.jsx';
// // Pages
// import Home from './pages/Home';
// import NotFound from './pages/NotFound';

// // Features
// import AIHub from './features/ai/AIHub';
// import HairScan from './features/ai-hair-scan/HairScan';
// import HairDiary from './features/hair-diary/HairDiary';
// import Dashboard from './features/dashboard/Dashboard';
// import Shop from './features/shop/Shop';
// import Contact from './features/support/Contact';
// import About from './features/about/About';
// import HairQuiz from './features/quiz/HairQuiz';
// import RoutineResults from './features/routine-results/RoutineResults';
// import Gamification from './features/gamification/Gamification';
// import SignIn from './features/auth/SignIn';
// import SignUp from './features/auth/SignUp';
// import SignOutButton from './features/auth/SignOutButton';
// import Profile from './features/profile/Profile';
// import Settings from './features/profile/Settings';

// // Components
// import Footer from './components/Footer';

// export default function App() {
//   return (
//     <Router>
//       <MainLayout>
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/ai-hub" element={<AIHub />} />
//           <Route path="/scan" element={<HairScan />} />
//           <Route path="/diary" element={<HairDiary />} />
//           <Route path="/dashboard" element={<Dashboard />} />
//           <Route path="/shop" element={<Shop />} />
//           <Route path="/support" element={<Contact />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/quiz" element={<HairQuiz />} />
//           <Route path="/routine" element={<RoutineResults />} />
//           <Route path="/gamification" element={<Gamification />} />

//           {/* Auth Routes */}
//           <Route path="/auth" element={<AuthLayout />}>
//             <Route index element={<SignIn />} />
//             <Route path="signup" element={<SignUp />} />
//             <Route path="signout" element={<SignOutButton />} />
//           </Route>

//           {/* Profile Routes */}
//           <Route path="/profile" element={<Profile />} />
//           <Route path="/settings" element={<Settings />} />

//           {/* Catch-all */}
//           <Route path="*" element={<NotFound />} />
//         </Routes>
//       </MainLayout>
//       <Footer />
//     </Router>
//   );
// }

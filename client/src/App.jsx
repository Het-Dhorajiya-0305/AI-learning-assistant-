import React from 'react'
import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import LoginPage from './pages/auth/LoginPage';
import SignUpPage from './pages/auth/SignUpPage';
import NotFoundPage from './pages/quizzes/NotFoundPage';
import ProtectedRoute from './components/auth/ProtectedRoute';
import DashboardPage from './pages/dashboard/DashboardPage';
import DocumentDetailPage from './pages/documents/DocumentDetailPage';
import DocumentListPage from './pages/documents/DocumentListPage';
import FlashCardListPage from './pages/flashCard/flashCardListPage';
import FlashCardPage from './pages/flashCard/flashCardPage';
import QuizTakePage from './pages/quizzes/QuizTakePage';
import QuizResultPage from './pages/quizzes/QuizResultPage';
import ProfilePage from './pages/profile/profilePage';

function App() {

  const isAuthenticated = false;
  const loading = false;

  if (loading) {
    return <div className='flex items-center justify-center h-screen'>
      <p>Loading...</p>
    </div>
  }

  return (
    <Router>
      <Routes>
        <Route
          path='/'
          element={isAuthenticated ? <Navigate to='/dashboard' replace /> : <Navigate to='/login' replace />}
        />
        <Route path='/login' element={<LoginPage />} />
        <Route path='/register' element={<SignUpPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path='/dashboard' element={<DashboardPage />} />
          <Route path='/documents' element={<DocumentListPage />} />
          <Route path='/documents/:id' element={<DocumentDetailPage />} />
          <Route path='/flashcards' element={<FlashCardListPage />} />
          <Route path='/documents/:id/flashcard' element={<FlashCardPage />} />
          <Route path='/quizzes/:quizId' element={<QuizTakePage />} />
          <Route path='/quizzes/:quizId/results' element={<QuizResultPage />} />
          <Route path='/profile' element={<ProfilePage />} />
        </Route>

        <Route path='*' element={<NotFoundPage />} />
      </Routes>
    </Router>
  )
}

export default App
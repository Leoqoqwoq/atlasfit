import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { AppProvider } from './context/AppContext'
import { PremiumPage, SignInPage, SignUpPage } from './pages/AuthPages'
import { ArticleDetailPage, ArticlesPage, LegalPage, MacrosInfoPage, NotFoundPage } from './pages/ContentPages'
import { GeneratorHubPage, RoutineGeneratorPage, WorkoutBuilderPage, WorkoutGeneratorPage } from './pages/CreatePages'
import { ExerciseDetailPage, ExerciseDirectoryPage, ExerciseListPage } from './pages/ExercisePages'
import { HomePage } from './pages/HomePage'
import { MyWorkoutsPage, RoutineDetailPage, RoutinesPage, WorkoutDetailPage, WorkoutsPage } from './pages/ProgramPages'
import { SessionPage } from './pages/SessionPage'
import { CaloriePage, MacroPage, OneRmPage } from './pages/ToolPages'

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/auth/signin" element={<SignInPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/exercises" element={<ExerciseDirectoryPage />} />
            <Route path="/exercises/:muscle" element={<ExerciseListPage />} />
            <Route path="/exercises/:muscle/:page" element={<ExerciseListPage />} />
            <Route path="/exercise/:slug" element={<ExerciseDetailPage />} />
            <Route path="/workouts" element={<WorkoutsPage />} />
            <Route path="/my-workouts" element={<MyWorkoutsPage />} />
            <Route path="/workout/:slug" element={<WorkoutDetailPage />} />
            <Route path="/session/:source" element={<SessionPage />} />
            <Route path="/routines" element={<RoutinesPage />} />
            <Route path="/routine/:slug" element={<RoutineDetailPage />} />
            <Route path="/generator" element={<GeneratorHubPage />} />
            <Route path="/workout-generator" element={<WorkoutGeneratorPage />} />
            <Route path="/routine-generator" element={<RoutineGeneratorPage />} />
            <Route path="/workout-builder" element={<WorkoutBuilderPage />} />
            <Route path="/tools/calorie_calculator" element={<CaloriePage />} />
            <Route path="/tools/macro_calculator" element={<MacroPage />} />
            <Route path="/tools/one_rep_max_tool" element={<OneRmPage />} />
            <Route path="/articles" element={<ArticlesPage />} />
            <Route path="/articles/:slug" element={<ArticleDetailPage />} />
            <Route path="/macronutrients" element={<MacrosInfoPage />} />
            <Route path="/gopremium" element={<PremiumPage />} />
            <Route path="/terms" element={<LegalPage kind="terms" />} />
            <Route path="/privacy-policy" element={<LegalPage kind="privacy" />} />
            <Route path="/disclaimer" element={<LegalPage kind="disclaimer" />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}

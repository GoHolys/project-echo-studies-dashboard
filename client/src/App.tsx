import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import DashboardLayout from '@/layouts/DashboardLayout';
import StudiesListPage from '@/pages/StudiesListPage';
import StudyDetailPage from '@/pages/StudyDetailPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 2,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route element={<DashboardLayout />}>
            <Route path="/" element={<StudiesListPage />} />
            <Route path="/study/:studyId" element={<StudyDetailPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
      
    </QueryClientProvider>
  );
}

export default App;

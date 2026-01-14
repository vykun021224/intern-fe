import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import MainRouter from './routers/MainRouter';
import './App.css';
import { Toaster } from 'react-hot-toast';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      {/* Toast toàn hệ thống */}
      <Toaster position="top-right" />

      {/* Router */}
      <MainRouter />
    </QueryClientProvider>
  );
}

export default App;

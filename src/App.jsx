import { RouterProvider } from 'react-router-dom';
import { router } from './routes/Route.jsx'; // index yoki index.jsx deb aniq yozamiz

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar xatolik bermasligi uchun uni router ichiga ko'chirdik */}
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
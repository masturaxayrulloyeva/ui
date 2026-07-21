import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

const MainLayout = () => {
  return (
    <div>
      {/* Navbar bir marta doimiy tepada turadi */}
      <Navbar />

      {/* Sahifalar (Home, About...) mana shu Outlet o'rniga almashib keladi */}
      <main>
        <Outlet />
      </main>

      {/* Agar kelajakda Footer qo'shsangiz, shu yerga qo'yasiz */}
    </div>
  );
};

export default MainLayout;
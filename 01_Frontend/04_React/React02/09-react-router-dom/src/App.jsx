import { Route, Routes } from "react-router-dom";
import Contact from './pages/Contact';
import About from './pages/About';
import Home from './pages/Home';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Product from './pages/Product';
import NotFound from "./pages/NotFound";

const App = () => {
  return (
    <div className='h-screen bg-black text-white'>
      <Navbar />

      <Routes>
        <Route path='/' element={<Home />}  />
        <Route path='/about' element={<About />}  />
        <Route path='/contact' element={<Contact />}  />
        <Route path='/product' element={<Product />}  />
        <Route path='*' element={<NotFound/>} />
      </Routes>

      <Footer />
    </div>
  )
}

export default App
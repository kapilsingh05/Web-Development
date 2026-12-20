import { Route, Routes } from "react-router-dom";
import Contact from './pages/Contact';
import About from './pages/About';
import Home from './pages/Home';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Product from './pages/Product';
import NotFound from "./pages/NotFound";
import Men from "./pages/Men";
import Women from "./pages/Women";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";

const App = () => {
  return (
    <div className='h-screen bg-black text-white'>
      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/courses' element={<Courses />} />
        <Route path='/courses/:courseId' element={<CourseDetails />} />
        <Route path='/product' element={<Product />}>
          <Route path='/product/men' element={<Men />} />
          <Route path='/product/women' element={<Women />} />        
        </Route>
        
        <Route path='*' element={<NotFound/>} />
      </Routes>

      <Footer />
    </div>
  )
}

export default App
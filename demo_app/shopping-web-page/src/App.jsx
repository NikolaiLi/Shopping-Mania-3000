import { Routes, Route } from 'react-router-dom';
import ClothingList from './Components/clothes';
import ClothingDetail from './Components/ClothingDetail';
import Home from './Home';
import Header from './Components/header';
import Footer from './Components/footer';
import Cart from './Components/Cart';
import Sell from './Components/Sell';

function App() {
  return (
    <>
     <div style={{ maxWidth: "100%", width: "100%", margin: "0 auto", textAlign: "center" }}>
      <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/clothes/:id" element={<ClothingDetail />} />
          <Route path="/clothes" element={<ClothingList />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/sell' element={<Sell />} />
        </Routes>
      <Footer />
     </div>
    </>
  );
}

export default App;
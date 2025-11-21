import "./App.css";
import Candies from "./Candies.jsx";
import CandyList from "./components/CandyList.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import { Route, Routes } from "react-router-dom";
import Home from "./components/Home.jsx";
import { PopularList } from "./components/PopularList.jsx";
import { OtherList } from "./components/OtherList.jsx";

function App() {
  const name = "Your Mom";

  return (
    <>
      <header>
        <h1>Candy Listing For {name}</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis illo
          cumque sit dignissimos, consectetur nemo possimus accusamus maxime
          excepturi molestiae nesciunt, laborum corrupti quis asperiores!
        </p>
      </header>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/popular" element={<PopularList />} />
          <Route path="/other" element={<OtherList />} />
          <Route path="/candy" element={<CandyList />} />
        </Routes>
      </main>

      {/* Footer component */}

      <Footer />
    </>
  );
}

export default App;

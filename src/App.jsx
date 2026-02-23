import { Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";
import Home from "./pages/Home";
import Category from "./pages/Category";
import Guide from "./pages/Guide";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/category/:categoryId" element={<Category />} />
        <Route path="/category/:categoryId/:guideId" element={<Guide />} />
      </Routes>
    </Layout>
  );
}

export default App;
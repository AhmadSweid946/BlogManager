import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Compose from "./pages/Compose.jsx";
import Navbar from "./components/navbar.jsx";
import PostDetail from "./pages/PostDetail.jsx";
import EditPost from "./pages/EditPost.jsx";
import Login from "./pages/Login.jsx";
import { RequireAdmin } from "./auth.jsx";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/compose"
          element={
            <RequireAdmin>
              <Compose />
            </RequireAdmin>
          }
        />
        <Route path="/posts/:id" element={<PostDetail />} />
        <Route
          path="/posts/:id/edit"
          element={
            <RequireAdmin>
              <EditPost />
            </RequireAdmin>
          }
        />
      </Routes>
    </>
  );
}

export default App;

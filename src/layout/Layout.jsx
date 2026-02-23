import Header from "./Header";
import Sidebar from "./Sidebar";
import "./layout.css";

export default function Layout({ children }) {
  return (
    <div className="app">
      <Header />
      <div className="container">
        <Sidebar />
        <main className="main" tabIndex="-1">
          {children}
        </main>
      </div>
    </div>
  );
}
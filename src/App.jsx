import { Outlet } from "react-router-dom";
import './App.css'
import Header from "./components/layouts/Header";

function App() {
  return (
    <div>
      <Header />

      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default App
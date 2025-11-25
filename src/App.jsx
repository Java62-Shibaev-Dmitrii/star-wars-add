import './App.css'
import Header from "./components/Header.jsx";
import Main from "./components/Main.jsx";
import Footer from "./components/Footer.jsx";
import {useState} from "react";
import {navItems} from "./utils/constants.js";
import {MainContext} from "./utils/context.js";

function App() {
    const [page, setPage] = useState(navItems[0]);
  return (

      <div className="container-fluid">
          <MainContext value={{changePage: setPage}
          }>
          <Header/>
          <Main page={page}/>
          <Footer />
              </MainContext>
      </div>
  )
}

export default App

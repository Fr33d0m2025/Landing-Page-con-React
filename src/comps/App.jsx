import '/src/styles/App.css'
import { CardGrid } from "./CardGrid.jsx"
import { Footer } from "./Footer.jsx"
import { Jumbotron } from "./Jumbotron.jsx"
import { NavBar } from "./NavBar.jsx"

function App() {
  return (
    <div id="main">
      <NavBar />
      <div id="container">
        <div id="content" className="container-fluid p-0">
        <Jumbotron />
        <CardGrid />
        </div>
        <Footer />
      </div>
    </div>
  )
}

export default App
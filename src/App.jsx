import Sidebar from "./components/Sidebar"
import Card from "./components/Card"
import HeaderContent from "./components/HeaderContent"

function App() {
  return (
    <main>

      <Sidebar/>

      <div className="contenido">

        <HeaderContent/>

        <div className="cards">
          <Card/>
          <Card/>
        </div>

      </div>

    </main>
  )
}

export default App
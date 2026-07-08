// import { TbAB } from 'react-icons/tb'
// import './App.css'
import AddTaskform from './component/AddTaskform/AddTaskform'
import Filterfooter from './component/Filterfooter/Filterfooter'
import Footer from './component/Footer/Footer'
import Header from './component/Header/Header'
import Tasklist from './component/Tasklist/Tasklist'

function App() {

  return (
    <div>
      <Header />
      <AddTaskform />
      <Tasklist />
      <Filterfooter />
      <Footer />

    </div>
  )
}

export default App

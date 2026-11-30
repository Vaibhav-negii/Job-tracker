import { Routes,Route} from "react-router-dom";
import Listpage from "./pages/Listpage";
import Detailepage from"./pages/Detailepage";
export default function App(){
  return(
    <>
    <Routes>
  <Route path="/" element = {<Listpage/>}/>
  <Route path="/application/:id" element = {<Detailepage/>}/>
  </Routes>
  </>
  )
}

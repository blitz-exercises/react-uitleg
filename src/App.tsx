import {BrowserRouter, Route, Routes} from "react-router-dom";
import CounterPage from "./pages/CounterPage.tsx";


function App() {

  return (
        <BrowserRouter>
            <Routes>
                <Route path="/wallpage/counterpage" element={<CounterPage />} />
                <Route path="/counterpage" element={<CounterPage />} />
            </Routes>
        </BrowserRouter>
       //
  )
}

export default App

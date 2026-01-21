import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Faculty_List from './pages/Faculty_List'
import Faculty_Detail from './pages/Faculty_Detail'
import Add_Faculty from './pages/Add_Edit_Faculty'
import Home from './pages/Home'
import Layout from './Layout'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/faculty" element={<Faculty_List />} />
        <Route path="/faculty/:id" element={<Faculty_Detail />} />
        <Route path="/faculty/add" element={<Add_Faculty />} />
        <Route path="/faculty/update/:id" element={<Add_Faculty />} />
      </Route>
    </Routes>
  </BrowserRouter>
)

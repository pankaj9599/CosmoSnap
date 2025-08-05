
import { Route, Routes } from 'react-router-dom'
import Cart from '../Components/Cart'

function Navbar() {
  return (
    <div>
      <Routes>
        <Route  path='/save' element={<Cart/>}/>
      </Routes>
    </div>
  )
}

export default Navbar

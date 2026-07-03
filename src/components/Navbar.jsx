import {Link} from "react-router-dom"

function Navbar(){

return(

<div className="navbar">

<div></div>

<div className="nav-links">

<Link to="/login">
Sign In
</Link>

<Link to="/register">
Sign Up
</Link>

</div>

</div>

)

}

export default Navbar
import { Link,useLocation } from "react-router-dom"
function About(){
    const location = useLocation();
    return(
        <>
        <div className="head">
        <Link to="/">Main</Link> 
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <br></br>
        <h1>This is the contact page u know!!!!</h1>
        <p>Im belongs to ---{location.state?.course}</p>
        </div>        
        </>
    )
}

export default About
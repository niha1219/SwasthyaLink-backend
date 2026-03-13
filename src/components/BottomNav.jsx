import { Link } from "react-router-dom"

function BottomNav(){

  return(

    <div style={{
      position:"fixed",
      bottom:"0",
      width:"100%",
      background:"#fff",
      display:"flex",
      justifyContent:"space-around",
      padding:"10px",
      borderTop:"1px solid #ddd"
    }}>

      <Link to="/">Home</Link>
      <Link to="/health">Health</Link>
      <Link to="/emergency">Emergency</Link>
      <Link to="/profile">Profile</Link>

    </div>

  )

}

export default BottomNav
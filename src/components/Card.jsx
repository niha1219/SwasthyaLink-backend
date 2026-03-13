function Card({title, children}) {

  return (

    <div style={{
      background:"white",
      padding:"20px",
      borderRadius:"12px",
      marginBottom:"15px",
      boxShadow:"0 2px 10px rgba(0,0,0,0.1)"
    }}>

      <h3>{title}</h3>

      {children}

    </div>

  )

}

export default Card
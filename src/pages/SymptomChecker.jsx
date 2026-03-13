import { useState } from "react"

function SymptomChecker(){

  const [symptom,setSymptom] = useState("")
  const [result,setResult] = useState("")

  function checkSymptom(){

    if(symptom === "fever"){
      setResult("Possible cold or viral infection. Drink fluids and rest.")
    }else{
      setResult("Please consult a doctor if symptoms persist.")
    }

  }

  return(

    <div style={{padding:"20px"}}>

      <h2>Symptom Checker</h2>

      <input
        placeholder="Enter symptom"
        onChange={(e)=>setSymptom(e.target.value)}
      />

      <button onClick={checkSymptom}>
        Check
      </button>

      <p>{result}</p>

    </div>

  )

}

export default SymptomChecker
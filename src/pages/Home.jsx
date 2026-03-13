import Card from "../components/Card"

function Home(){

  return(

    <div style={{padding:"20px"}}>

      <h2>Hello 👋</h2>

      <Card title="Quick Actions">

        <p>🏥 Nearby Hospitals</p>
        <p>💊 Medicine Reminder</p>
        <p>❤️ First Aid Guide</p>

      </Card>

      <Card title="Health Tip">

        <p>Drink at least 2-3 liters of water daily.</p>

      </Card>

    </div>

  )

}

export default Home
import Header from './components/Header'
import Footer from './components/Footer'
import Content  from './components/content'
import CounterApp from './components/CounterApp'

function App() {

  let user = "PragadeesT"

  return (
    <div className='App'>    
      <Header user = {user}/>
      <Footer user1 = "Murugesan"/>
      <Content/>
      <CounterApp/>
    </div>
  )
}

export default App

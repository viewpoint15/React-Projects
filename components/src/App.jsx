import Header from './components/Header'
import Footer from './components/Footer'
import Content  from './components/content'
import CounterApp from './components/CounterApp'
import ConditionalRendering from './components/ConditionalRendering'

function App() {

  let user = "PragadeesT"

  return (
    <div className='App'>    
      <Header user = {user}/>
      <Footer user1 = "Murugesan"/>
      <Content/>
      <CounterApp/>
      <ConditionalRendering/>
    </div>
  )
}

export default App

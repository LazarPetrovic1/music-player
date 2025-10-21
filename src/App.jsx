import { HashRouter as Router , Routes as Switch, Route } from 'react-router-dom';
import LocalPlayer from './pages/LocalPlayer';
import Radio from './pages/Radio';
import Nav from './components/Nav'
import { AlertsContextProvider } from './AlertsContext';
import { AlertContainer } from './components/Alert';

function App() {
  return (
    <AlertsContextProvider>
      <Router>
        <Nav />
        <Switch>
          <Route path='/' element={<LocalPlayer />} />
          <Route path='/radio' element={<Radio />} />
        </Switch>
      </Router>
      <AlertContainer />
    </AlertsContextProvider>
  )
}

export default App;
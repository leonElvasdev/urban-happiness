import './App.css';
import Contador from './components/Contador';
import LikeInstagram from './components/LikeInstagram';
import MostrarOcultar from './components/MostrarOcultar';
import TrocaCor from './components/TrocaCor';
import CampoNome from './components/CampoNome';
import EfeitosContadorEConsole from './components/EfeitosContadorEConsole';
import SimularCarregamento from './components/SimularCarregamento';

function App() {
  return (
    <body>
      
    
    <div style={{ fontFamily: 'sans-serif', padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Minhas Atividades de React</h1>
      
      <h2>Exercícios de useState</h2>
      <Contador />
      <LikeInstagram />
      <MostrarOcultar />
      <TrocaCor />
      <CampoNome />

      <hr style={{ margin: '40px 0' }} />

      <h2>Exercícios de useEffect</h2>
      <EfeitosContadorEConsole/>
      <SimularCarregamento />
    </div>
    </body>
  );
}

export default App;
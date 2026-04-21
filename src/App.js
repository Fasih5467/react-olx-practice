
import './App.css';
import Router from './config/router';
import { Provider } from 'react-redux';
import Store from './store';

function App() {
  return (
    <>
      <div>
       <Provider store={Store}>
        <Router />
       </Provider>

      </div>
      
    </>

  );
}

export default App;

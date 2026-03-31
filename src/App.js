import logo from './logo.svg';
import './App.css';
import Ex from './Ex';
import Header from './Header';
import Footer from './Footer';

function App() {
  return (
    <div className="App">
      <Header />
        <main>
          <Ex />
        </main>
      {/* <Footer /> */}
    </div>
  );
}

export default App;

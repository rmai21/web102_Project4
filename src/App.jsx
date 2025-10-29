import { useState } from 'react';
import './App.css';
import { TheCatAPI } from "@thatapicompany/thecatapi";
import RandomCat from './randomCat.jsx';
import BanList from './banList.jsx';

function App() {
  const theCatAPI = new TheCatAPI("live_i346o5rRqH0YKMTb7ht6a110Qg7fjDbc3ErNSEIRdEIe29HfeNIvEM1QkbsFdAAL");
  const [banList, setBanList] = useState([]);
  const [discoveredCats, setDiscoveredCats] = useState([]);
  return (
    <>
    <div className="container">
      
      <div className="left-side">
        <h2>Cat Finder App</h2>
        </div>
       <div className="central">
         <RandomCat
            banList={banList}
            setBanList={setBanList}
            setDiscoveredCats={setDiscoveredCats}
          />
       </div>

      <div className="right-side">
        <BanList banList={banList} setBanList={setBanList} />
      </div>

    </div>
    </>
  )
}

export default App

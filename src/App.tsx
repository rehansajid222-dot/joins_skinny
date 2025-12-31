import ProductSelector from './card/ProductSelector';
import './App.css';
// importing images
import Injectable_Semaglutide from "./assets/Injectable_Semaglutide.png";
import Injectable_Tirzepatide from './assets/Injectable_Tirzepatide.png';
import Oral_Semaglutide from './assets/Round_bottle_Oral_Semaglutide.png';
import Oral_Tirzepatide from './assets/Round_bottle_Oral_Tirzepatide.png'

function App() {
  return (
    <div className="app">
      <div className="app__container">
        <ProductSelector
          image1={Injectable_Tirzepatide}
          image2={Injectable_Semaglutide}
          image3={Oral_Tirzepatide}
          image4={Oral_Semaglutide}
        />
      </div>
    </div>
  );
}

export default App;

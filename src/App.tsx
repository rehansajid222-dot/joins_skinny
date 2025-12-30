import  { useState } from 'react';
import ProductSelector from './card/ProductSelector';
import './App.css';
// importing images
import Injectable_Semaglutide from "./assets/Injectable_Semaglutide.png";
import Injectable_Tirzepatide from './assets/Injectable_Tirzepatide.png';
import Oral_Semaglutide from './assets/Round_bottle_Oral_Semaglutide.png';
import Oral_Tirzepatide from './assets/Round_bottle_Oral_Tirzepatide.png'

// Sample product data based on the image
const sampleProducts = [
  {
    id: 'tirzepatide-injection',
    title: 'Tirzepatide Injection',
    description: 'Once-weekly injectable therapy promoting significant weight loss, improved metabolic health, and appetite reduction.',
    price: 299,
    image: Injectable_Tirzepatide,
    isBestseller: true
  },
  {
    id: 'semaglutide-injection',
    title: 'Semaglutide Injection',
    description: 'Once-weekly injectable GLP-1 treatment for meaningful and lasting weight loss results.',
    price: 199,
    image: Injectable_Semaglutide,
    isBestseller: false
  },
  {
    id: 'tirzepatide-tablets',
    title: 'Tirzepatide Oral Tablets',
    description: 'Convenient once-daily tablets supporting appetite regulation and sustainable weight management without injections.',
    price: 299,
    image: Oral_Tirzepatide,
    isBestseller: false
  },
  {
    id: 'semaglutide-tablets',
    title: 'Semaglutide Oral Tablets',
    description: 'Easy-to-take GLP-1 therapy that curbs hunger, slows digestion, and supports long-term weight loss.',
    price: 199,
    image: Oral_Semaglutide,
    isBestseller: false
  }
];

function App() {

  const [selectedProductId, setSelectedProductId] = useState(sampleProducts[0].id);
  const handleSelectionChange = (productid: string) => {
    setSelectedProductId(productid);
  };

  return (
    <div className="app">
      <div className="app__container">
        <ProductSelector
          products={sampleProducts}
          selectedId={selectedProductId}
          onSelectionChange={handleSelectionChange}
          title="Choose Your Treatment"
        />
      </div>
    </div>
  );
}

export default App;

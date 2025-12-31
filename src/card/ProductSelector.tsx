import { useState } from 'react';
import type { Product } from '../types';
import './Card.css';

const ProductSelector = ({
    image1,
    image2,
    image3,
    image4
}: {
    image1: string;
    image2: string;
    image3: string;
    image4: string;
}) => {
    const sampleProducts: Product[] = [
        {
            id: 'tirzepatide-injection',
            title: 'Tirzepatide Injection',
            description: 'Once-weekly injectable therapy promoting significant weight loss, improved metabolic health, and appetite reduction.',
            price: 299,
            image: image1,
            isBestseller: true
        },
        {
            id: 'semaglutide-injection',
            title: 'Semaglutide Injection',
            description: 'Once-weekly injectable GLP-1 treatment for meaningful and lasting weight loss results.',
            price: 199,
            image: image2,
            isBestseller: false
        },
        {
            id: 'tirzepatide-tablets',
            title: 'Tirzepatide Oral Tablets',
            description: 'Convenient once-daily tablets supporting appetite regulation and sustainable weight management without injections.',
            price: 299,
            image: image3,
            isBestseller: false
        },
        {
            id: 'semaglutide-tablets',
            title: 'Semaglutide Oral Tablets',
            description: 'Easy-to-take GLP-1 therapy that curbs hunger, slows digestion, and supports long-term weight loss.',
            price: 199,
            image: image4,
            isBestseller: false
        }
    ];
    const [selectedProductId, setSelectedProductId] = useState(sampleProducts[0].id);

    const handleSelectionChange = (productid: string) => {
        setSelectedProductId(productid);
    };

    if (!sampleProducts || sampleProducts.length === 0) {
        return null;
    }

    // const formatPrice = (priceValue: number): string => {
    //     return `As low as $${priceValue}/month`;
    // };


    return (
        <div className="product-selector">
            <h2 className="product-selector__title">Choose Your Treatment</h2>
            <div className="product-selector__list">
                {sampleProducts.map((product: Product) => {
                    const { id, title, description, price, image, isBestseller } = product;
                    const isSelected = product.id === selectedProductId;

                    return (
                        <div
                            key={id}
                            className={`selection-card ${isSelected ? 'selection-card--selected' : ''}`}
                            onClick={() => handleSelectionChange(id)}
                            role="button"
                            tabIndex={0}
                        >
                            {/* Radio Button Visual */}
                            <div className='selection-card__radio_height'>
                                <div className="selection-card__radio">
                                    <div className="selection-card__radio-outer">
                                        {isSelected && <div className="selection-card__radio-inner" />}
                                    </div>
                                </div>
                            </div>

                            <div className='selection-card__right'>

                                {/* Product Image */}
                                <div className={"selection-card__image-container"}>
                                    <div className='selection-card__image_bg' />
                                    <img
                                        src={image}
                                        alt={title}
                                        className="selection-card__image"
                                    />
                                </div>

                                {/* Text Content */}
                                <div className="selection-card__content">
                                    {isBestseller && (
                                        <span className="selection-card__badge">
                                            🔥 BESTSELLER
                                        </span>
                                    )}
                                    <div className="selection-card__header">
                                        <h3 className="selection-card__title">{title}</h3>
                                    </div>

                                    <p className="selection-card__description">{description}</p>
                                    <p className="selection-card__price">As low as $${price}/month</p>
                                </div>
                            </div>



                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ProductSelector;
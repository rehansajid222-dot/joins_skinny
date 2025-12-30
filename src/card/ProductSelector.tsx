import type { Product } from '../types';
import './Card.css';

const ProductSelector = ({
    products,
    selectedId,
    onSelectionChange,
    title = "Choose Your Treatment"
}: {
    products: Product[];
    selectedId: string;
    onSelectionChange: (id: string) => void;
    title?: string;
}) => {
    if (!products || products.length === 0) {
        return null;
    }

    // const formatPrice = (priceValue: number): string => {
    //     return `As low as $${priceValue}/month`;
    // };

    return (
        <div className="product-selector">
            <h2 className="product-selector__title">{title}</h2>
            <div className="product-selector__list">
                {products.map((product) => {
                    const { id, title, description, price, image, isBestseller } = product;
                    const isSelected = product.id === selectedId;

                    return (
                        <div
                            key={id}
                            className={`selection-card ${isSelected ? 'selection-card--selected' : ''}`}
                            onClick={() => onSelectionChange(id)}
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
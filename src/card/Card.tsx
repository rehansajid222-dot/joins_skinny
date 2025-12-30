import "../App.css";
import "./Card.css"

interface CardProps {
    description: string,
    title: string,
    price: number,
    image_url: string,
    visibility: boolean,
    isSelected: boolean,
    onClick: () => void
}

function Card({ description = "Description ", image_url, isSelected, onClick, title = "Title", visibility = true, price = 1234 }: CardProps) {

    return (
        <div className={`selection_card ${isSelected ? "selected_active" : ""}`}
            onClick={onClick} >
            <div className="radio_container">
                <div className={`radio_circle ${isSelected ? 'radio_filled' : ''}`}>
                </div>
            </div>

            <div className="image_sequence">
                <img src={image_url} alt={title} className="selection_image" />
            </div>

            <div className="content">
                {visibility && (
                    <div className="content_tag" >
                        <div>
                            <h5 className="selection_tag">🔥BEST SELLER</h5>
                        </div>
                    </div>
                )}

                {/* Content */}
                <h2 className="selection_title">{title}</h2>
                <h5 className="selection_description">{description}</h5>
                <h3 className="selection_price">As low as {price}/month</h3>

            </div>

        </div>
    );

}

export default Card;
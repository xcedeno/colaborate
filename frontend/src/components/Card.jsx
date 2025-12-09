import React from 'react';

const Card = ({ card }) => {
    return (
        <div className="card">
            {card.content}
        </div>
    );
};

export default Card;
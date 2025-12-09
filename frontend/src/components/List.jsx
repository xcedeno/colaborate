import React from 'react';
import Card from './Card';

const List = ({ list }) => {
  return (
    <div className="list-container">
      <div className="list-header">{list.title}</div>
      <div style={{ overflowY: 'auto', flexGrow: 1 }}>
        {list.cards.map(card => (
          <Card key={card.id} card={card} />
        ))}
      </div>
    </div>
  );
};

export default List;
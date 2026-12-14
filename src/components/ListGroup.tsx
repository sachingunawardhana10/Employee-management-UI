import React, { useState } from 'react';

interface ListGroupProps {
  heading: string;
  items: string[];
  onItemClick?: (item: string) => void;
}

const ListGroup: React.FC<ListGroupProps> = ({
  heading,
  items,
  onItemClick
}) => {

  const [selectedIndex, setSelectedIndex] =
    useState<number | null>(null);

  return (
    <>
      <h3>{heading}</h3>

      {items.length === 0 ? (
        <p>No cities available.</p>
      ) : (
        <ul className="list-group">
          {items.map((item, index) => (
            <li
              key={index}
              className={`list-group-item ${
                selectedIndex === index ? 'active' : ''
              }`}
              onClick={() => {
                setSelectedIndex(index);
                onItemClick?.(item);
              }}
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </>
  );
};

export default ListGroup;
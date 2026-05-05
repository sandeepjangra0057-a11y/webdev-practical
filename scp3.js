import React from 'react';

// Child Component
const ChildComponent = ({ name, age }) => {
  return (
    <div>
      <h3>Child Component</h3>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
    </div>
  );
};

// Parent Component
const ParentComponent = () => {
  const name = "John Doe";
  const age = 25;

  return (
    <div style={{ padding: '20px' }}>
      <h2>Parent Component</h2>
      <ChildComponent name={name} age={age} />
    </div>
  );
};

export default ParentComponent;
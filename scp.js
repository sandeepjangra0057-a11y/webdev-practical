import React from 'react';
import ChildComponent from './ChildComponent';

const ParentComponent = () => {
  
  const name = "John Doe";
  const age = 25;

  return (
    <div style={{ padding: '20px', border: '1px solid black' }}>
      <h2>Parent Component</h2>
      {/* 2. Passing values to the child component using props */}
      <ChildComponent name={name} age={age} />
    </div>
  );
};

export default ParentComponent;
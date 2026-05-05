import React from 'react';


const ChildComponent = (props) => {
  return (
    <div style={{ marginTop: '10px', padding: '10px', backgroundColor: '#f0f0f0' }}>
      <h3>Child Component</h3>
      {/* Displaying the values */}
      <p><strong>Name:</strong> {props.name}</p>
      <p><strong>Age:</strong> {props.age}</p>
    </div>
  );
};

export default ChildComponent;
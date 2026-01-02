import React from 'react';

const Children = React.memo((props) => {
    console.log("function call ")
    return (
      <button>{props.buttonName}</button>
    );
}
);

export default Children;
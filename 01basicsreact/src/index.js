import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import Something2 from "./exx"

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <> (/* fragments */)
    <Something2/>
    <App />
    </>
);


// here we have to make the first letter capital for execution.
//and also use fragments. 
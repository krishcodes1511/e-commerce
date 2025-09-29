import { StrictMode } from 'react';
import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import MyState from './context/data/myState.jsx';
import { Provider } from 'react-redux';
import { store } from './redux/Store.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <MyState>
        <App />
      </MyState>
    </Provider>
  </React.StrictMode>
);


import React from 'react';

import {
  BrowserRouter as Router,
  Routes,
  Route
} from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';

import ListEmployeeComponent from './components/ListEmployeeComponent';
import AddEmployeeComponent from './components/AddEmployeeComponent';

const App: React.FC = () => {

  return (
    <Router>

      <div>

        <Header />

        <Routes>

          <Route
            path="/"
            element={<ListEmployeeComponent />}
          />

          <Route
            path="/add-employee"
            element={<AddEmployeeComponent />}
          />

          <Route
            path="/update-employee/:id"
            element={<AddEmployeeComponent />}
          />

        </Routes>

        <Footer />

      </div>

    </Router>
  );
};

export default App;
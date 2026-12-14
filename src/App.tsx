
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';

import EmployeeListPage from './pages/EmployeeListPage';
import EmployeeFormPage from './pages/EmployeeFormPage';

function App() {
    return (
        <BrowserRouter>
            <Header />

            <Routes>
                <Route path="/" element={<EmployeeListPage />} />

                <Route
                    path="/add-employee"
                    element={<EmployeeFormPage />}
                />

                <Route
                    path="/update-employee/:id"
                    element={<EmployeeFormPage />}
                />
            </Routes>

            <Footer />
        </BrowserRouter>
    );
}

export default App;

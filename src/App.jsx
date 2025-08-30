import { Fragment, useState } from 'react'
import Tile from './components/Tile'
import Header from './components/Header'
import Resume from './components/Resume'
import './App.css'

function App() {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [formData, setFormData] = useState({});

    const handleFormSubmit = (data) => {
        setFormData(data);
        setIsSubmitted(true);
    }

    const handleFormEdit = () => {
        setIsSubmitted(false);
    }

    const renderFormView = () => {
        return (
            <>
                <Header></Header>
                <Tile onSubmit={handleFormSubmit} form={formData}></Tile>
            </>
        )
    }

    const renderResumeView = () => {
        return (
            <>
                <Resume onEdit={handleFormEdit} formData={formData}></Resume>
            </>
        )
    }

    return <Fragment>{isSubmitted ? renderResumeView() : renderFormView()}</Fragment>;
}

export default App

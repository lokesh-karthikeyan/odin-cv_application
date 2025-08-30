import { useState } from 'react';
import TabGroup from './TabGroup';
import ButtonGroup from './ButtonGroup';
import styles from '../styles/Tile.module.css';
import GeneralForm from './GeneralForm';
import EducationForm from './EducationForm';
import WorkForm from './WorkForm';

function Tile({ onSubmit, form }) {
    const tabs = ['general', 'education', 'work']
    const [activeTab, setActiveTab] = useState('general')
    const activeIndex = tabs.indexOf(activeTab)
    const defaultForm = {
        general: { name: '', email: '', phoneNumber: '' },
        education: { "1": { instituteName: '', subject: '', completionDate: '' }, },
        work: { "1": { companyName: '', position: '', responsibilities: '', from: '', to: '' }, }
    }
    const [formData, setFormData] = useState(form && Object.keys(form).length ? form : defaultForm);
    const [errors, setErrors] = useState([]);
    let isSubmitClicked = false;

    const handleTabChange = (tabName) => {
        setActiveTab(tabName);
    }

    const handleInputChange = (event) => {
        const { name, value } = event.target;

        if (activeTab === 'general') {
            setFormData((prev) => ({
                ...prev,
                [activeTab]: {
                    ...prev[activeTab],
                    [name]: value,
                },
            }));
        } else {
            const [index, field] = name.split('-');
            setFormData((prev) => ({
                ...prev,
                [activeTab]: {
                    ...prev[activeTab],
                    [index]: {
                        ...prev[activeTab][index],
                        [field]: value,
                    }
                }
            }));
        }
        setErrors(validateFormData());
    }

    const validateFormData = () => {
        const generalTabForm = formData.general
        const educationTabForm = formData.education
        const formErrors = [];

        if (!generalTabForm.name.trim()) {
            formErrors.push('Name is required');
        }

        if (!generalTabForm.email.trim()) {
            formErrors.push('Email is required');
        } else if (!/\S+@\S+\.\S+/.test(generalTabForm.email)) {
            formErrors.push('Enter valid format. Eg: "john@example.com"');
        }

        for (let outerKey in educationTabForm) {
            let innerHash = educationTabForm[outerKey];

            if (!innerHash.instituteName.trim()) {
                formErrors.push('University / Institute name is required');
            }

            if (!innerHash.subject.trim()) {
                formErrors.push('Subject field is required');
            }
        }

        return [...new Set(formErrors)];
    }

    const handleFormSubmit = (event) => {
        event.preventDefault();
        isSubmitClicked = true;
        const validationErrors = validateFormData();

        if (validationErrors.length > 0) {
            setErrors(validationErrors);
            return;
        }
        onSubmit(formData);
    }

    const addNewField = () => {
        setFormData((prev) => {
            const currentTabData = prev[activeTab];
            const nextIndex = String(Object.keys(currentTabData).length + 1);

            const templateHash = (activeTab === 'education')
                ? { instituteName: '', subject: '', completionDate: '' }
                : { companyName: '', position: '', responsibilities: '', from: '', to: '' }

            return {
                ...prev,
                [activeTab]: {
                    ...currentTabData,
                    [nextIndex]: templateHash,
                }
            }
        })
    }

    const removeField = () => {
        setFormData((prev) => {
            const currentTabData = prev[activeTab];
            const keys = Object.keys(currentTabData).sort((a, b) => Number(a) - Number(b));
            const hashLength = keys.length;
            const lastKey = keys[keys.length - 1]
            const isSingleField = hashLength <= 1

            if (isSingleField) {
                return prev;
            }

            const updatedTabData = { ...currentTabData };
            delete updatedTabData[lastKey]

            return ({
                ...prev,
                [activeTab]: updatedTabData,
            })
        })
    }

    const formComponents = {
        general: GeneralForm,
        education: EducationForm,
        work: WorkForm
    }

    const commonProps = {
        formData: formData[activeTab],
        onInputChange: handleInputChange,
        onFormSubmit: handleFormSubmit
    }

    const educationProps = (activeTab === 'education')
        ? { addNewField: addNewField, removeField: removeField }
        : {};

    const workProps = (activeTab === 'work')
        ? { isSubmitted: isSubmitClicked, errors: errors, addNewField: addNewField, removeField: removeField }
        : {};

    const ActiveForm = formComponents[activeTab];

    return (
        <div className='outerTileContainer'>
            <div className={styles.innerTileContainer}>
                <TabGroup tabs={tabs} onTabChange={handleTabChange} activeTab={activeTab}>
                </TabGroup>
                <ActiveForm {...commonProps} {...educationProps} {...workProps}></ActiveForm>
                <ButtonGroup tabs={tabs} activeIndex={activeIndex} onTabChange={handleTabChange} onSubmit={handleFormSubmit}></ButtonGroup>
            </div>
        </div>
    )
}

export default Tile

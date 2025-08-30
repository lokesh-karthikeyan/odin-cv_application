import FormFields from "./FormFields";
import styles from "../styles/Form.module.css"

const GeneralForm = ({ formData, onInputChange, onFormSubmit }) => {
    return (
        <div>
            <form id="cv-application--form" className={styles.cvApplicationForm} onSubmit={onFormSubmit}>
                <div className={styles.fieldWrapper}>
                    <FormFields.Text label="Name" fieldName="name" value={formData['name']} onChange={onInputChange}></FormFields.Text>
                    <FormFields.Email label="Email" fieldName="email" value={formData['email']} onChange={onInputChange}></FormFields.Email>
                    <FormFields.Phone label="Phone number" fieldName="phoneNumber" value={formData['phoneNumber']} onChange={onInputChange}></FormFields.Phone>
                </div>
            </form>
        </div>
    )
}

export default GeneralForm;

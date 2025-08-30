import FormFields from "./FormFields";
import styles from "../styles/Form.module.css"

const EducationForm = ({ formData, onInputChange, onFormSubmit, addNewField, removeField }) => {
    const fieldGroupSize = Object.keys(formData).length;
    const Button = ({ textContent, onClick, className }) => {
        return (
            <button onClick={onClick} className={`${styles.buttonElem} ${styles[className]}`}>{textContent}</button>
        )
    }

    return (
        <div>
            <form id="cv-application--form" className={styles.cvApplicationForm} onSubmit={onFormSubmit}>
                {Array.from({ length: fieldGroupSize }).map((_, idx) => {
                    const index = String(idx + 1);
                    const item = formData[index];
                    const currentKey = `${index}-educationForm`
                    return (
                        <div className={styles.fieldWrapper} key={currentKey}>
                            <FormFields.Text label="College / University name" fieldName={`${index}-instituteName`} value={item['instituteName']} onChange={onInputChange}></FormFields.Text>
                            <FormFields.Text label="Field of study" fieldName={`${index}-subject`} value={item['subject']} onChange={onInputChange}></FormFields.Text>
                            <FormFields.Date label="Date of completion" fieldName={`${index}-completionDate`} value={item['completionDate']} onChange={onInputChange}></FormFields.Date>
                            <hr className={styles.divider} />
                        </div>
                    )
                })}
            </form>
            <div className={styles.buttonWrapper}>
                <Button textContent={'+'} onClick={addNewField} className={'add'}></Button>
                <Button textContent={'-'} onClick={removeField} className={'remove'}></Button>
            </div>
        </div>
    )
}

export default EducationForm;

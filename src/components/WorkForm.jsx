import FormFields from "./FormFields";
import styles from "../styles/Form.module.css"

const WorkForm = ({ formData, onInputChange, onFormSubmit, addNewField, removeField, errors }) => {
    const fieldGroupSize = Object.keys(formData).length;
    const Button = ({ textContent, onClick, className }) => {
        return (
            <button onClick={onClick} className={`${styles.buttonElem} ${styles[className]}`}>{textContent}</button>
        )
    }

    const Errors = () => {
        return (
            <ul className={styles.listElem}>
                {errors.map((error, index) => {
                    return (<li key={index} className={styles.listItem}>{error}</li>)
                })}
            </ul>
        )
    }

    return (
        <div>
            <form id="cv-application--form" className={styles.cvApplicationForm} onSubmit={onFormSubmit}>
                {Array.from({ length: fieldGroupSize }).map((_, idx) => {
                    const index = String(idx + 1);
                    const item = formData[index];
                    const currentKey = `${index}-workForm`;
                    return (
                        <div className={styles.fieldWrapper} key={currentKey}>
                            <FormFields.Text label="Company Name" fieldName={`${index}-companyName`} value={item['companyName']} onChange={onInputChange}></FormFields.Text>
                            <FormFields.Text label="Position" fieldName={`${index}-position`} value={item['position']} onChange={onInputChange}></FormFields.Text>
                            <FormFields.TextArea label="Responsibilities" fieldName={`${index}-responsibilities`} value={item['responsibilities']} onChange={onInputChange}></FormFields.TextArea>
                            <FormFields.Date label="From" fieldName={`${index}-from`} value={item['from']} onChange={onInputChange}></FormFields.Date>
                            <FormFields.Date label="To" fieldName={`${index}-to`} value={item['to']} onChange={onInputChange}></FormFields.Date>
                            <hr className={styles.divider} />
                        </div>
                    )
                })}
            </form>
            <div className={styles.buttonWrapper}>
                <Button textContent={'+'} onClick={addNewField} className={'add'}></Button>
                <Button textContent={'-'} onClick={removeField} className={'remove'}></Button>
            </div>
            <div className={styles.listWrapper}>
                <Errors></Errors>
            </div>
        </div>
    )
}

export default WorkForm;

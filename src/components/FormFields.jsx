import styles from '../styles/FormFields.module.css'

const FormFields = (() => {
    const Text = ({ label, fieldName, value, onChange }) => {
        return (
            <div className={styles.formGroup}>
                <label htmlFor={fieldName}>{label}</label>
                <input type="text" name={fieldName} value={value} onChange={onChange} id={fieldName} className={styles.inputField} />
            </div>
        )
    }

    const Email = ({ label, fieldName, value, onChange }) => {
        return (
            <div className={styles.formGroup}>
                <label htmlFor={fieldName}>{label}</label>
                <input type="email" name={fieldName} value={value} onChange={onChange} id={fieldName} className={styles.inputField} />
            </div>
        )
    }

    const Phone = ({ label, fieldName, value, onChange }) => {
        return (
            <div className={styles.formGroup}>
                <label htmlFor={fieldName}>{label}</label>
                <input type="tel" name={fieldName} value={value} onChange={onChange} id={fieldName} className={styles.inputField} />
            </div>
        )
    }

    const Date = ({ label, fieldName, value, onChange }) => {
        return (
            <div className={styles.formGroup}>
                <label htmlFor={fieldName}>{label}</label>
                <input type="date" name={fieldName} value={value} onChange={onChange} id={fieldName} className={styles.inputField} />
            </div>
        )
    }

    const TextArea = ({ label, fieldName, value, onChange }) => {
        return (
            <div className={styles.formGroup}>
                <label htmlFor={fieldName}>{label}</label>
                <textarea name={fieldName} value={value} onChange={onChange} id={fieldName} className={styles.inputField}></textarea>
            </div>
        )
    }

    return { Text, Email, Phone, Date, TextArea }
})();

export default FormFields;

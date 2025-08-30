import styles from '../styles/Resume.module.css';

const Resume = ({ onEdit, formData }) => {
    const readableDate = (date) => {
        const parsedDate = new Date(date);
        if (isNaN(parsedDate.getTime())) return 'Invalid date';

        return parsedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    }

    const RenderGeneralDetails = () => {
        const generalDetails = formData['general'];
        const isPhoneNumberPresent = !!generalDetails['phoneNumber']
        const phoneNumber = isPhoneNumberPresent ? ` | ${generalDetails['phoneNumber']}` : ''
        const additionalDetails = `${generalDetails.email}${phoneNumber}`

        return (
            <>
                <div className={styles.headerTextWrapper}>
                    <div>
                        <p className={styles.headerText}>{generalDetails.name}</p>
                        <p><small>{additionalDetails}</small></p>
                    </div>
                    <button className={styles.editBtn} onClick={onEdit}> ✏️ </button>
                </div>
            </>
        )
    }

    const RenderEducationDetails = () => {
        const educationDetails = formData['education'];
        const getInstituteName = (value) => value['instituteName'] ?? '-';
        const getSubject = (value) => value['subject'] ?? '-';
        const getCompletionDate = (value) => {
            const isDatePresent = !!value['completionDate']
            return isDatePresent ? readableDate(value['completionDate']) : 'N/A'
        }

        return (
            <>
                <p className={styles.headerText}>Education</p>
                {Object.entries(educationDetails).map(([key, value]) => {
                    return (
                        <div className={styles.educationDetailsWrapper} key={key}>
                            <p><small>{getInstituteName(value)}</small></p>
                            <p><small>{getSubject(value)}</small></p>
                            <p className={styles.textRight}><small>{getCompletionDate(value)}</small></p>
                        </div>
                    )
                })}
            </>
        )
    }

    const RenderWorkDetails = () => {
        const workDetails = formData['work'];
        const getCompanyName = (value) => value['companyName'] ?? 'N/A';
        const getFromDate = (value) => {
            const isFromDatePresent = !!value['from'];
            return isFromDatePresent ? readableDate(value['from']) : 'N/A'
        }
        const getToDate = (value) => {
            const isFromDatePresent = !!value['to'];
            return isFromDatePresent ? readableDate(value['to']) : 'N/A'
        }
        const getPosition = (value) => value['position'] ?? 'N/A';
        const getResponsibilities = (value) => value['responsibilities'] ?? '';
        const hasValidWorkExp = Object.values(workDetails).some((entry) => {
            return (
                entry['companyName'] ||
                entry['position'] ||
                entry['responsibilities'] ||
                entry['from'] ||
                entry['to']
            )
        });
        if (!hasValidWorkExp) return null;

        return (
            <>
                <p className={styles.headerText}>Work Experience</p>
                {Object.entries(workDetails).map(([key, value]) => {
                    return (
                        <div className={styles.workDetailsWrapper} key={key}>
                            <div className={styles.companyNameWrapper}>
                                <p><small>{getPosition(value)} ({getCompanyName(value)})</small></p>
                                <p className={styles.textRight}><small>{getFromDate(value)} to {getToDate(value)}</small></p>
                            </div>
                            <p><small>{getResponsibilities(value)}</small></p>
                        </div>
                    )
                })}
            </>
        )
    }

    return (
        <div id='resumeView' className={styles.resumeView}>
            <section className={styles.sectionWrapper}>
                <RenderGeneralDetails></RenderGeneralDetails>
            </section>
            <span className={styles.divider}></span>
            <section className={styles.sectionWrapper}>
                <RenderEducationDetails></RenderEducationDetails>
            </section>
            <span className={styles.divider}></span>
            <section className={styles.sectionWrapper}>
                <RenderWorkDetails></RenderWorkDetails>
            </section>
        </div>
    )
}

export default Resume

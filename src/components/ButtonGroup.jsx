import styles from '../styles/ButtonGroup.module.css'

function ButtonGroup({ tabs, activeIndex, onTabChange, onSubmit }) {
    const handleTabChange = (tabName, event) => {
        if (tabName === 'none') return;

        if (tabName === 'submit') {
            onSubmit(event);
            return;
        }

        onTabChange(tabName);
    }

    const Button = ({ className, content, isDisabled, type }) => {
        const clickBehaviour = (event) => handleTabChange(type, event)

        return (<button className={className} disabled={isDisabled} onClick={clickBehaviour}>{content}</button>)
    }

    const ButtonRow = ({ index }) => {
        const isFirstTab = index === 0
        const isLastTab = index === (tabs.length - 1)

        if (isFirstTab) {
            return (
                <>
                    <Button className={styles.previous} content={'⬅ '} isDisabled={true} type={'none'}></Button>
                    <Button className={styles.next} content={'➡ '} isDisabled={false} type={tabs[index + 1]}></Button>
                </>
            )
        }

        if (isLastTab) {
            return (
                <>
                    <Button className={styles.previous} content={'⬅ '} isDisabled={false} type={tabs[index - 1]}></Button>
                    <Button className={styles.submit} content={'Submit'} isDisabled={false} type={'submit'}></Button>

                </>
            )
        }

        return (
            <>
                <Button className={styles.previous} content={'⬅ '} isDisabled={false} type={tabs[index - 1]}></Button>
                <Button className={styles.next} content={'➡ '} isDisabled={false} type={tabs[index + 1]}></Button>
            </>
        )
    }

    return (
        <div className={styles.buttonContainer}>
            <ButtonRow index={activeIndex}></ButtonRow>
        </div>
    )
}

export default ButtonGroup;

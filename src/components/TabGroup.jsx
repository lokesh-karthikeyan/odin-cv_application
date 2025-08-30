import tabGroupStyles from '../styles/TabGroup.module.css'
import tabStyles from '../styles/Tab.module.css'

function TabGroup({ tabs, onTabChange, activeTab }) {
    const Tab = ({ tabName }) => {
        const isActive = activeTab === tabName;
        const className = isActive ? `${tabStyles.tab} ${tabStyles.active}` : tabStyles.tab;

        return (
            <>
                <button onClick={() => onTabChange(tabName)} className={className}>{tabName}</button>
            </>
        )
    }

    return (
        <div className={tabGroupStyles.tabContainer}>
            {
                tabs.map((tab) => {
                    return (<Tab key={tab} tabName={tab}></Tab>)
                })
            }
        </div>
    )
}

export default TabGroup

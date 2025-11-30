
const { useSelector } = ReactRedux

export function AppFooter() {
    const todos = useSelector((storeState) => storeState.todos)
    const loggedinUser = useSelector((storeState) => storeState.loggedinUser)
    const doneTodosPercent = useSelector((storeState) => storeState.doneTodosPercent)

    function getStyleByUser() {
        const pref = {
            color: '',
            backgroundColor: ''
        }

        if (loggedinUser && loggedinUser.pref) {
            pref.color = loggedinUser.pref.color
            pref.backgroundColor = loggedinUser.pref.bgColor
        }

        return pref
    }

    return (
        <footer style={getStyleByUser()} className='full'>
        </footer>
    )
}

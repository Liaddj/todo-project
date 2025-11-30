const { Routes, Route } = ReactRouterDOM
const { useEffect } = React

const Router = ReactRouterDOM.HashRouter
const { Provider } = ReactRedux;

import { store } from "./store/store.js";


import { AppHeader } from "./cmps/AppHeader.jsx"
import { Home } from "./pages/Home.jsx"
import { TodoIndex } from "./pages/TodoIndex.jsx"
import { TodoDetails } from "./pages/TodoDetails.jsx"
import { TodoEdit } from "./pages/TodoEdit.jsx"
import { Dashboard } from "./pages/Dashboard.jsx"
import { UserDetails } from './pages/UserDetails.jsx'
import { AppFooter } from './cmps/AppFooter.jsx'

export function RootCmp() {

    return (
        <Provider store={store}>
            <Router>
                <section className="app main-layout">
                    <AppHeader />
                    <main>
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/todo/:todoId" element={<TodoDetails />} />
                            <Route path="/todo/edit/:todoId" element={<TodoEdit />} />
                            <Route path="/todo/edit" element={<TodoEdit />} />
                            <Route path="/todo" element={<TodoIndex />} />
                            <Route path={'/user'} element={<UserDetails />} />
                        </Routes>
                    </main>
                    <AppFooter />
                </section>
            </Router>
        </Provider>
    )
}
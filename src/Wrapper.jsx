import { createContext, useState } from "react"

export const todocontext = createContext()

export const Wrapper = (props) => {
    const [todo, settodo] = useState([{ id: 1, title: "do at least something", isCompleted: false }])

    return (<todocontext.Provider value={[todo,settodo]}>
        {props.children}
    </todocontext.Provider>
    )
}

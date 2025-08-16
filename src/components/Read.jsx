import { useContext } from "react"
import { toast } from "react-toastify"
import { todocontext } from "../Wrapper"

const Read = () => {
    
const [todo, settodo] =useContext(todocontext)
    const deletehandeler = (id) => {
        const filtered = todo.filter(todo => todo.id != id)
        settodo(filtered)
        toast.error('Todo deleted')
    }

    const rendertodo = todo.map((todo) => {
        return <li
            className="text-[1.6rem] rounded-[20px] flex justify-between px-5 py-3 mb-5  bg-zinc-900"
            key={todo.id}> {todo.title} <span onClick={() => deletehandeler(todo.id)}>DELETE</span></li>
    })

    return (
        <div className="w-[35%] p-10 font-thin ml-[5%] border rounded-[10px] text-center ">

            <h1 className="text-[4rem] "><span className="text-red-400">Todo</span> list</h1>
            <ol>
                {rendertodo}
            </ol>
        </div>
    )
}

export default Read
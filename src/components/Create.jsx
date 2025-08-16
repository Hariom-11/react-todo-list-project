import { nanoid } from "nanoid";
import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { todocontext } from "../Wrapper";
const Create = (prps) => {
    const [todo, settodo] = useContext(todocontext)
    const { register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm()


    const submithandeler = (data) => {
        data.iscompleted = false
        data.id = nanoid()
        const copytodo = [...todo]
        copytodo.push(data)
        settodo(copytodo)
        toast.success('Todo created')
        reset()
        // settodo([...todo,newtodo])----> another copy method
        // settodo('')
    }
    return (
        <div className=" border rounded-[10px] w-[60%] p-10  " >
            <h1 className=" mb-10 text-[4rem] font-thin ">create <span className="text-red-400">Todo</span> from here</h1>
            <form onSubmit={handleSubmit(submithandeler)}>
                <input
                    {...register("title", { required: "title cant be empty" })}
                    className="mb-5 text-pink-400 font-thin border-b text-[2rem] w-full outline-0"

                    placeholder="todo"
                    type="text" />
                <small>{errors?.title?.message}</small>
                <br />

                <button
                    className=" text-start bg-red-400  rounded-[10px] text-black px-10 py-3  text-[1.5rem]"
                >submit</button>

            </form>
        </div>
    )
}

export default Create
import React from "react";
import "./Todo.css";
import { useEffect, useState } from "react";
import { MdCheck, MdDeleteForever, MdEdit, MdSearch } from "react-icons/md";

const ShoppingPlanner = () => {
    const [editId, setEditId] = useState(null);

    const [inputValue, setInputValue] = useState({ id: "", content: "", checked: false });
    const [task, setTask] = useState(() => {
        const rawTodos = localStorage.getItem("shoppingPlanner");
        if (!rawTodos) {
            return [];
        }
        return JSON.parse(rawTodos)
    })
    // const [dateTime, setDateTime] = useState("");
    const [dateTime, setDateTime] = useState("");

    // const currentTime=()=>{
    //     return new Date().toLocaleString();

    // };
    // setInterval(()=>{
    //     const dateAndTime=new Date().toLocaleString();
    //     setDateTime(`${dateAndTime}`)
    // },1000);

    // //OR

    useEffect(() => {
        console.log("hey alok");

        const interval = setInterval(() => {
            const date = new Date().toLocaleDateString();
            const time = new Date().toLocaleTimeString();

            setDateTime(`${date} - ${time}`);
        }, 1000);

        return () => clearInterval(interval); // cleanup

    }, []);


    const handleInputChange = (value) => {
        setInputValue({ id: value, content: value, checked: false });
    };

    const handleFormSubmit = (event) => {
        event.preventDefault();

        const { id, content, checked } = inputValue;

        // empty check
        if (!content) return;

        if (editId) {
            const updateTask = task.map((t) => {
                return t.id === editId ? { ...t, content } : t
            })
            setTask(updateTask);
            setEditId(null);
        }

        else {
            // ---- ADD mode: duplicate check ----
            const ifTodoContentMatched = task.find((curTask) => curTask.content === content);
            if (ifTodoContentMatched) {
                setInputValue({ id: "", content: "", checked: false });
                return;
            }

            // ---- Unique ID generate karo ----
            setTask((prevTask) => [
                ...prevTask,
                { id: Date.now(), content, checked: false }
            ]);
        }

        setInputValue({ id: "", content: "", checked: false });
    };

    // Add Data to local Storage
    useEffect(() => {
        localStorage.setItem("shoppingPlanner", JSON.stringify(task))
    }, [task]);

    // date-time effect
    useEffect(() => {
        const interval = setInterval(() => {
            const date = new Date().toLocaleDateString();
            const time = new Date().toLocaleTimeString();
            setDateTime(`${date} - ${time}`);
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    // delete
    const handleDeleteTodo = (value) => {
        const updateTask = task.filter((currElem) => currElem.content !== value);
        setTask(updateTask);
    };

    // clear all
    const handleClearTodoData = () => {
        setTask([]);
    };

    // check/uncheck
    const handleCheckedTodo = (content) => {
        const updatedTask = task.map((curTask) => {
            if (curTask.content === content) {
                return { ...curTask, checked: !curTask.checked };
            } else {
                return curTask;
            }
        });
        setTask(updatedTask);
    };

    const handleEditTodo = (taskToEdit) => {
        setInputValue({ id: taskToEdit.id, content: taskToEdit.content, checked: taskToEdit.checked });
        setEditId(taskToEdit.id);
    }

    const handleFindProduct = (itemName) => {

        const searchQuery = encodeURIComponent(itemName);

        window.location.href = `/products.html?search=${searchQuery}`;

    };

    return (
        <section className="todo_container">
            <header>
                <h2 className="date_time">{dateTime}</h2>
            </header>

            {/* form */}
            <section className="form">
                <form onSubmit={handleFormSubmit}>
                    <div>
                        <input
                            type="text"
                            className="todo_input"
                            autoComplete="off"
                            value={inputValue.content}
                            onChange={(event) => handleInputChange(event.target.value)}
                        />
                    </div>
                    <button type="submit" className="todo_btn">
                        Add Item
                    </button>
                </form>
            </section>

            {/* list */}
            <section className="myUnOrdList">
                <ul className="todo_list">
                    {task.map((currElem) => {
                        return (
                            <li key={currElem.id} className="todo_item" style={{ display: "flex" }}>
                                <span className={currElem.checked ? "checkList" : "notCheckList"}>
                                    {currElem.content}
                                </span>
                                <button
                                    className="check_btn"
                                    onClick={() => handleCheckedTodo(currElem.content)}
                                >
                                    <MdCheck />
                                </button>
                                <button
                                    className="delete_btn"
                                    onClick={() => handleDeleteTodo(currElem.content)}
                                >
                                    <MdDeleteForever />
                                </button>
                                <button
                                    className="edit_btn"
                                    onClick={() => handleEditTodo(currElem)}
                                >
                                    <MdEdit />
                                </button>

                                <button
                                    className="search_btn"
                                    onClick={() => handleFindProduct(currElem.content)}
                                >
                                    <MdSearch />
                                </button>

                            </li>
                        );
                    })}
                </ul>
            </section>

            <section>
                <button className="clear_btn" onClick={handleClearTodoData}>
                    Clear All
                </button>
            </section>
        </section>
    );
};

export default ShoppingPlanner;

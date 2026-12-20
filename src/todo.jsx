
import { useState } from 'react'

function Todo() {
    const [NewTodo, SetNewTodo] = useState('');
    const [Todos, SetTodos] = useState([]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (NewTodo) {
            SetTodos([...Todos, { text: NewTodo, completed: false }])
            SetNewTodo('');
        }
    }

    const handleComplete = (index) => {
        const newTodos = [...Todos];
        newTodos[index].completed = !newTodos[index].completed
        SetTodos(newTodos);
    }

    const handleDelete = (index) => {
        const newTodos = Todos.filter((todo, i) => i !== index);
        SetTodos(newTodos);
    }

    return (
        <div style={{
            width: '400px',
            margin: '60px auto',
            padding: '30px',
            backgroundColor: '#ffffff',
            borderRadius: '12px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.15)',
            fontFamily: 'Arial'
        }}>

            <h1 style={{
                textAlign: 'center',
                color: '#2563eb'
            }}>
                Todo App
            </h1>

            <form onSubmit={handleSubmit} style={{
                display: 'flex',
                gap: '10px'
            }}>
                <input
                    type="text"
                    placeholder="Add New Todo"
                    value={NewTodo}
                    onChange={(e) => SetNewTodo(e.target.value)}
                    style={{
                        flex: 1,
                        padding: '12px',
                        border: '1px solid #ccc',
                        borderRadius: '6px',
                        outline: 'none'
                    }}
                />

                <button type="submit" style={{
                    padding: '10px 15px',
                    backgroundColor: '#2563eb',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer'
                }}>
                    Add
                </button>
            </form>

            <ul style={{
                padding: 0,
                marginTop: '25px'
            }}>
                {Todos.map((todo, index) => (
                    <li key={index} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '12px',
                        marginBottom: '10px',
                        backgroundColor: '#f3f4f6',
                        borderRadius: '6px',
                        listStyle: 'none'
                    }}>

                        <span style={{
                            textDecoration: todo.completed ? 'line-through' : 'none',
                            color: todo.completed ? 'gray' : '#333'
                        }}>
                            {todo.text}
                        </span>

                        <div style={{ display: 'flex', gap: '8px' }}>
                            <button
                                onClick={() => handleComplete(index)}
                                style={{
                                    backgroundColor: '#16a34a',
                                    color: 'white',
                                    padding: '7px 10px',
                                    border: 'none',
                                    borderRadius: '5px',
                                    cursor: 'pointer'
                                }}>
                                {todo.completed ? 'Undo' : 'Done'}
                            </button>

                            <button
                                onClick={() => handleDelete(index)}
                                style={{
                                    backgroundColor: '#dc2626',
                                    color: 'white',
                                    padding: '7px 10px',
                                    border: 'none',
                                    borderRadius: '5px',
                                    cursor: 'pointer'
                                }}>
                                Delete
                            </button>
                        </div>

                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Todo

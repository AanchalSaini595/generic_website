import React,{useState,useEffect} from 'react';

export default function Todo() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState('');
    const [toDo, setToDo] = useState([]);
    const [comp, setComp] = useState([]);
    const [isVisible,setVisible]=useState('');
    const [isCvisibile,setCisvisible]=useState('');

    useEffect(() => {
        const savedTodos = JSON.parse(localStorage.getItem('todos')) || [];
        setToDo(savedTodos);
        const completedTodos = JSON.parse(localStorage.getItem('comp')) || [];
        setComp(completedTodos);
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        const newTodo = { title, description, date };
        const updatedTodo = [...toDo, newTodo];
        setToDo(updatedTodo);
        localStorage.setItem('todos', JSON.stringify(updatedTodo));
        setTitle('');
        setDescription('');
        setDate('');
        setVisible(true);
    };

    const DeleteItem = (index) => {
        const savedTodos = JSON.parse(localStorage.getItem('todos')) || [];
        const updatedTodos = savedTodos.filter((_, i) => i !== index);
        localStorage.setItem('todos', JSON.stringify(updatedTodos));
        setToDo(updatedTodos);
    };

    const completedTask = (index) => {
        const savedTodos = JSON.parse(localStorage.getItem('todos')) || [];
        const notCompleted = savedTodos.filter((_, i) => i !== index);
        setToDo(notCompleted);
        localStorage.setItem('todos', JSON.stringify(notCompleted));

        const completed = savedTodos.find((_, i) => i === index);
        const updatedComp = [...comp, completed];
        setComp(updatedComp);
        localStorage.setItem('comp', JSON.stringify(updatedComp));
        setCisvisible(true);
    };
    const DeleteCompletedItem = (index) => {
        const savedTodos = JSON.parse(localStorage.getItem('comp')) || [];
        const updatedTodos = savedTodos.filter((_, i) => i !== index);
        localStorage.setItem('comp', JSON.stringify(updatedTodos));
        setComp(updatedTodos);
    };
    return (
        <>
            <div className='container text-white mt-5' style={{ display: 'flex', justifyContent: 'center' }}>
                <form onSubmit={handleSubmit} className="card-body p-2" style={{ border: '2px solid black',backgroundColor: 'black', display: 'flex', flexDirection: 'column', width: "500px" }}>
                    <label htmlFor="title">Title</label>
                    <input
                        style={{ color: 'black' }}
                        id="title"
                        className='card-title'
                        type='text'
                        value={title}
                        placeholder='Enter Work Title'
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                    <label htmlFor="description" className='card-description'>Description</label>
                    <textarea
                        id="description"
                        className='card-d'
                        style={{ height: '100px' }}
                        value={description}
                        placeholder='What you want to do today?'
                        onChange={(e) => setDescription(e.target.value)}
                        required
                    />
                    <label htmlFor="date" className='card-date'>Date</label>
                    <input
                        id="date"
                        type='date'
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                        style={{ width: '300px',marginBottom:'10px' }}
                    />
                    <button type="submit" className="btn btn-danger">Submit</button>
                </form>
            </div>
            <div className='container mt-5 p-3'  id ='taskList'style={{ border: '5px solid white', fontFamily: 'sans-serif ',display: 'flex', flexDirection: 'column', height: 'auto', width: '50vw',backgroundColor:'grey' ,visibility: isVisible ? 'visible' : 'hidden'}}>
                <h1>Your Todos</h1>
                <ul>
                    {toDo.map((todo, index) => (
                        <li key={index} style={{ marginBottom: '10px' }}>
                            <h3>{todo.title}</h3>
                            <p>{todo.description}</p>
                            <small>{todo.date}</small>
                            <button className='p-3' id='colorButton' style={{ marginLeft: '10px', backgroundColor: 'red', fontFamily: 'sans-serif' }} onClick={() => DeleteItem(index)}>Delete</button>
                            <input
                                style={{ marginLeft: '10px' }}
                                type='checkbox'
                                onChange={() => completedTask(index)}
                            />
                            <label style={{ marginLeft: '5px' }}>Mark as Completed</label>
                        </li>
                    ))}
                </ul>
            </div>
            <div className='container mt-5 p-3' id='completedTask' style={{ display: 'flex',fontFamily: 'sans-serif', flexDirection: 'column', height: 'auto', width: '50vw',visibility: isCvisibile ? 'visible' : 'hidden'}}>
                <h1>Your Completed Tasks List</h1>
                <ul>
                    {comp.map((todo, index) => (
                        todo ? (
                            <li key={index} style={{ marginBottom: '10px' }}>
                              <h3>{todo.title || "No Title"}</h3>
                              <p>{todo.description || "No Description"}</p>
                              <small>{todo.date || "No Date"}</small>
                              <button className='p-3' id='colorButton' style={{ marginLeft: '10px', backgroundColor: 'red', fontFamily: 'sans-serif' }} onClick={() => DeleteCompletedItem(index)}>Delete</button>
                            </li>
                          ) : (
                            <li key={index} style={{ marginBottom: '10px' }}>
                              <h3>No Title</h3>
                              <p>No Description</p>
                              <small>No Date</small>
                            </li>
                          )
                    ))}
                </ul>
            </div>
        </>
    );
}


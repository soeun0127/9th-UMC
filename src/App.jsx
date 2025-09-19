import { useState } from "react"

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const handleChange = (e) => {
    setTask(e.target.value);
  };

  const addTask = (e) => {
    if (task.trim() === "") return; //빈 값, .trim 문자열의 앞뒤 공백을 잘라냄
    setTasks([...tasks, task]);
    setTask("");

  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div style={{textAlign: "center", marginTop: "50px"}}>
      <h1>To Do List</h1>
      <h2>당신의 오늘 할 일을 작성하세요!</h2>

      <input type="text" value={task} onChange={handleChange} placeholder="할 일을 입력하세요"/>

      <button onClick={addTask}>추가</button>

      <ul style={{listStyle: "none", padding: 0}}>
        {tasks.map((t, index) => (
          <li key={index}>
            {t}{" "}
            <button onClick={() => deleteTask(index)}>삭제</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App

import TaskCard from "./TaskCard";
import { Link } from "react-router-dom";
const RecentTasks = ({tasks}) => {

  return (
    <div className='w-full min-w-0 rounded-lg bg-white p-4 sm:p-6 mt-5'>
      <div className="flex justify-between items-center gap-2 px-1.5 md:px-5 py-2">
        <h2 className="font-bold text-lg md:text-2xl">Recent Tasks</h2>
        <Link to={"/add-task"} className="shrink-0 p-2 md:p-2.5 bg-indigo-500 rounded-2xl text-white text-sm md:text-base" >+ Add Task</Link>
      </div>
      <div className="w-full min-w-0">
       {tasks.map((task)=>(
        <TaskCard key={task.id} task={task}/>
       ))}
      </div>
    </div>
  )
}

export default RecentTasks
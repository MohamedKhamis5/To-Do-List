
const TaskCard = ({task}) => {
    const {title,description,completed}=task
  return (
    <div className='bg-slate-200 py-3 px-4 sm:py-4 sm:px-6 rounded-xl my-4 sm:my-6 flex items-center justify-between gap-3 w-full min-w-0'>
        <div className="flex-1 min-w-0">
            <h2 className="font-bold text-base sm:text-[18px] wrap-anywhere">{title}</h2>
            <p className="text-sm sm:text-base text-gray-400 line-clamp-1 wrap-anywhere">{description}</p>
        </div>
        <div className={`shrink-0 ${completed ? "bg-green-100 py-1.5 px-3 sm:py-2 rounded-full text-green-600" : "bg-orange-100 py-1.5 px-3 sm:py-2 rounded-full text-orange-600"}`}>
            <h3 className="font-semibold text-xs sm:text-sm">{completed ? "Completed" : "Pending"}</h3>
        </div>
    </div>
  )
}

export default TaskCard
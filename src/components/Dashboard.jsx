import DashHead from "./DashHead";
import Card from "./Card";
import RecentTasks from "./RecentTasks";

const Dashboard = ({ tasks }) => {
  const completedTasks = tasks.filter((task) => task.completed).length;
  const completionPercentage =
    tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0;

  return (
    <div className="bg-slate-50 min-h-screen p-4 ">
      <DashHead
        head={"Dashboard"}
        quote={"Welcome Back ! Here Is Your Task Overview"}
      />
      <div className="grid grid-cols-2 gap-5 w-full p-6 lg:grid-cols-4">
        <Card title={"Total Tasks"} number={tasks.length} color={"blue"} />
        <Card title={"Completed"} number={completedTasks} color={"green"} />
        <Card
          title={"Pending"}
          number={tasks.filter((t) => !t.completed).length}
          color={"orange"}
        />
        <Card
          title={"Completion"}
          number={`${completionPercentage}%`}
          color={"purple"}
        />
      </div>
      <RecentTasks tasks={tasks} />
    </div>
  );
};

export default Dashboard;

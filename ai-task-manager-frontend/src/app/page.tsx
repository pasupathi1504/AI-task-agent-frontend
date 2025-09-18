import Chat from "@/components/Chat";
import TaskList from "@/components/TaskList";
import DarkModeToggle from "@/components/DarkModeToggle";

export default function Home() {
  return (
    <div className="h-screen flex bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white">
      <DarkModeToggle />
      <div className="w-1/2 border-r border-gray-300 dark:border-gray-700">
        <Chat />
      </div>
      <div className="w-1/2">
        <TaskList />
      </div>
    </div>
  );
}

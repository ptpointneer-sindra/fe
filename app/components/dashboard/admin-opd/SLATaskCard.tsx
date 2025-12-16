import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card"
import { Badge } from "~/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar"
import { Clock } from "lucide-react" // Import ikon jam

// Definisikan tipe untuk data tugas
interface Task {
  title: string;
  description: string;
  dueDate: string;
  priority: 'High' | 'Medium' | 'Low';
  assignees: { initial: string; src?: string }[];
}

interface TaskCardProps {
  task: Task;
}

const getPriorityColor = (priority: Task['priority']) => {
  switch (priority) {
    case 'High':
      return 'bg-red-100 text-red-800 hover:bg-red-100/80'; // Sesuaikan dengan warna High pada gambar
    case 'Medium':
      return 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100/80'; // Sesuaikan dengan warna Medium pada gambar
    default:
      return 'bg-gray-100 text-gray-800 hover:bg-gray-100/80';
  }
}

const SLATaskCard: React.FC<TaskCardProps> = ({ task }) => {
  const priorityColorClass = getPriorityColor(task.priority);

  return (
    <Card className="shadow-md">
      <CardHeader className="flex flex-row items-start justify-between p-4 pb-2">
        <CardTitle className="text-lg font-semibold">{task.title}</CardTitle>
        <Badge 
          className={priorityColorClass}
          variant="secondary"
        >
          {task.priority}
        </Badge>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <CardDescription className="text-sm text-gray-600 mb-3">
          {task.description}
        </CardDescription>
        <div className="flex items-center justify-between text-sm text-gray-500">
          {/* Due Date */}
          <div className="flex items-center space-x-1 font-medium text-red-600">
            <Clock className="w-4 h-4" />
            <span>{task.dueDate}</span>
          </div>

          {/* Assignees Avatars */}
          <div className="flex -space-x-2 overflow-hidden">
            {task.assignees.map((assignee, index) => (
              <Avatar key={index} className="w-6 h-6 border-2 border-white">
                <AvatarImage src={assignee.src} alt={assignee.initial} />
                <AvatarFallback className="text-xs bg-gray-200">{assignee.initial}</AvatarFallback>
              </Avatar>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default SLATaskCard
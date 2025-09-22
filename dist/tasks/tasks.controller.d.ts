import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
export declare class TasksController {
    private tasksService;
    constructor(tasksService: TasksService);
    create(body: CreateTaskDto): Promise<import("./task.entity").Task>;
    findAll(): Promise<import("./task.entity").Task[]>;
    findOne(id: number): Promise<import("./task.entity").Task>;
    update(id: number, body: UpdateTaskDto): Promise<import("./task.entity").Task | null>;
    remove(id: number): Promise<{
        ok: boolean;
    }>;
}

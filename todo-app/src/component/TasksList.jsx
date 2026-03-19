import * as React from "react";
import { DataGrid } from "@mui/x-data-grid";

const columns = [
    { field: "title", headerName: "title", flex: 1 },
    {
        field: "status",
        headerName: "status",
        flex: 2,
    },
];

const tasksList = [
    {
        id: 1,
        title: "Morning Workout",
        status: "in_progress",
    },
    {
        id: 2,
        title: "Reply to Important Emails",
        status: "not_started",
    },
    {
        id: 3,
        title: "Finish Project Report",
        status: "in_progress",
    },
    {
        id: 4,
        title: "Schedule Doctor Appointment",
        status: "not_started",
    },
    {
        id: 5,
        title: "Buy Groceries",
        status: "done",
    },
    {
        id: 6,
        title: "Clean Workspace",
        status: "not_started",
    },
    {
        id: 7,
        title: "Read 20 Pages of a Book",
        status: "in_progress",
    },
    {
        id: 8,
        title: "Plan Weekend Activities",
        status: "not_started",
    },
    {
        id: 9,
        title: "Backup Computer Files",
        status: "done",
    },
    {
        id: 10,
        title: "Call Family Member",
        status: "not_started",
    },
];

export default function TasksList() {
    const [tasks, setTasks] = React.useState(tasksList);

    return (
        <DataGrid
            rows={tasks}
            columns={columns}
            initialState={{
                pagination: {
                    paginationModel: {
                        pageSize: 5,
                    },
                },
            }}
            pageSizeOptions={[5]}
            disableRowSelectionOnClick
        />
    );
}

import * as React from "react";
import { DataGrid } from "@mui/x-data-grid";

const columns = [
    { field: "title", headerName: "title" },
    {
        field: "status",
        headerName: "status",
    },
];

const tasksList = [
    {
        id: 1,
        title: "wake up",
        status: false,
    },
    {
        id: 2,
        title: "eat breakfast",
        status: true,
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
            autosizeOptions={{
                includeHeaders: true,
                includeOutliers: true,
                expand: true,
            }}
        />
    );
}

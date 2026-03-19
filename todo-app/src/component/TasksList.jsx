import * as React from "react";
import { DataGrid } from "@mui/x-data-grid";
import { darken, lighten, styled } from "@mui/material/styles";

const columns = [
    { field: "title", headerName: "Title", flex: 1 },
    {
        field: "status",
        headerName: "Status",
        flex: 2,
        editable: true,
        type: "singleSelect",
        valueOptions: ["Not started", "In progress", "Done"],
    },
];

const tasksList = [
    {
        id: 1,
        title: "Morning Workout",
        status: "In progress",
    },
    {
        id: 2,
        title: "Reply to Important Emails",
        status: "Not started",
    },
    {
        id: 3,
        title: "Finish Project Report",
        status: "In progress",
    },
    {
        id: 4,
        title: "Schedule Doctor Appointment",
        status: "Not started",
    },
    {
        id: 5,
        title: "Buy Groceries",
        status: "Done",
    },
    {
        id: 6,
        title: "Clean Workspace",
        status: "Not started",
    },
    {
        id: 7,
        title: "Read 20 Pages of a Book",
        status: "In progress",
    },
    {
        id: 8,
        title: "Plan Weekend Activities",
        status: "Not started",
    },
    {
        id: 9,
        title: "Backup Computer Files",
        status: "Done",
    },
    {
        id: 10,
        title: "Call Family Member",
        status: "Not started",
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
            getRowClassName={(params) =>
                `super-app-theme--${params.row.status.trim()}`
            }
            sx={{
                "& .MuiDataGrid-columnHeaderTitle": {
                    fontWeight: "bold",
                },
                "& .super-app-theme--Done": {
                    backgroundColor: "#2ad95e",
                },
                "& .super-app-theme--In.progress": {
                    backgroundColor: "#d9cd2a",
                },
                "& .super-app-theme--Not.started": {
                    backgroundColor: "#2ab6d9",
                },
            }}
        />
    );
}

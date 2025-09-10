import React, { useMemo, useRef, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import StatusCell from "./StatusCell";
import ActionsCell from "./ActionsCell";

export default function AGGridTable({ rowData }) {
  const gridRef = useRef();
  const [quickFilter, setQuickFilter] = useState("");

  const defaultColDef = useMemo(() => ({
    sortable: true,
    filter: true,
    resizable: true,
    minWidth: 120,
  }), []);

  const components = useMemo(() => ({
    statusCell: (props) => <StatusCell value={props.value} />,
    actionsCell: (props) => <ActionsCell data={props.data} />,
  }), []);

  const columnDefs = useMemo(() => ([
    { field: "project", headerName: "Project", pinned: "left", minWidth: 200 },
    { field: "q1_budget", headerName: "Q1 Budget", valueFormatter: p => p.value!=null ? `$${p.value.toLocaleString()}` : 'N/A' },
    { field: "q1_status", headerName: "Q1 Status", cellRenderer: 'statusCell' },
    { field: "q2_budget", headerName: "Q2 Budget", valueFormatter: p => p.value!=null ? `$${p.value.toLocaleString()}` : 'N/A' },
    { field: "q2_status", headerName: "Q2 Status", cellRenderer: 'statusCell' },
    { field: "q3_budget", headerName: "Q3 Budget", valueFormatter: p => p.value!=null ? `$${p.value.toLocaleString()}` : 'N/A' },
    { field: "q3_status", headerName: "Q3 Status", cellRenderer: 'statusCell' },
    { field: "q4_budget", headerName: "Q4 Budget", valueFormatter: p => p.value!=null ? `$${p.value.toLocaleString()}` : 'N/A' },
    { field: "q4_status", headerName: "Q4 Status", cellRenderer: 'statusCell' },
    { headerName: "Actions", field: "actions", cellRenderer: "actionsCell", minWidth: 180, pinned: "right" }
  ]), []);

  function exportCSV(){
    gridRef.current.api.exportDataAsCsv({ fileName: 'projects.csv' });
  }

  return (
    <div>
      <div className="flex gap-3 items-center mb-3">
        <input
          value={quickFilter}
          onChange={e => { setQuickFilter(e.target.value); gridRef.current && gridRef.current.api.setQuickFilter(e.target.value); }}
          placeholder="Search projects, statuses..."
          className="border px-3 py-2 rounded w-full md:w-1/3"
        />
        <button onClick={exportCSV} className="px-3 py-2 bg-gray-200 rounded">Export CSV</button>
      </div>

      <div className="ag-theme-alpine h-[420px] w-full rounded">
        <AgGridReact
          ref={gridRef}
          rowData={rowData}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          components={components}
          pagination
          paginationPageSize={8}
          suppressRowClickSelection
          rowSelection="single"
        />
      </div>
    </div>
  );
}


import type { ReactNode } from "react";

// <T> – TypeScript generic (placeholder for a type.). It allows our table to work with different data types.
// keyof T – Allows us to access properties that actually exist in the data type.
type TableColumn<T> = {
  header: string;
//   id , title, status
  accessor: keyof T; 
  render?: (value: T[keyof T], row: T) => ReactNode;
};

type TableProps<T> = {
  columns: TableColumn<T>[];
  data: T[];
  keyExtractor: (row: T) => string | number;
};

const Table = <T,>({
  columns,
  data,
  keyExtractor,
}: TableProps<T>) => {
  return (
    <div className="w-full overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            {columns.map((column) => (
              <th
                key={String(column.accessor)}
                className="px-5 py-3 font-medium"
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-border">
          {data.length > 0 ? (
            data.map((row) => (
              <tr
                key={keyExtractor(row)}
                className="transition hover:bg-slate-50"
              >
                {columns.map((column) => {
                  const value = row[column.accessor];

                  return (
                    <td
                      key={String(column.accessor)}
                      className="px-5 py-4 text-slate-700"
                    >
                      {column.render
                        ? column.render(value, row)
                        : String(value ?? "—")}
                    </td>
                  );
                })}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={columns.length}
                className="px-5 py-8 text-center text-slate-400"
              >
                No data available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;

import type { ReactNode } from "react";
import classNames from "classnames";

export interface TableColumn<T> {
  key: string;
  header: ReactNode;
  render?: (row: T, index: number) => ReactNode;
  className?: string;
}

interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  rowKey: (row: T, index: number) => string | number;
  emptyText?: string;
  className?: string;
}

const Table = <T,>({ columns, data, rowKey, emptyText = "No records found", className }: TableProps<T>) => (
  <div className={classNames("w-full overflow-x-auto rounded-lg border border-gray-200 scrollBar", className)}>
    <table className="min-w-full divide-y divide-gray-200 text-sm">
      <thead className="bg-gray-50">
        <tr>
          {columns.map((c) => (
            <th key={c.key} className={classNames("px-4 py-3 text-left font-semibold text-gray-700", c.className)}>
              {c.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-100 bg-white">
        {data.length === 0 ? (
          <tr>
            <td colSpan={columns.length} className="px-4 py-8 text-center text-gray-500">{emptyText}</td>
          </tr>
        ) : (
          data.map((row, i) => (
            <tr key={rowKey(row, i)} className="hover:bg-gray-50">
              {columns.map((c) => (
                <td key={c.key} className={classNames("px-4 py-3 text-gray-800", c.className)}>
                  {c.render ? c.render(row, i) : String((row as Record<string, unknown>)[c.key] ?? "")}
                </td>
              ))}
            </tr>
          ))
        )}
      </tbody>
    </table>
  </div>
);

export default Table;

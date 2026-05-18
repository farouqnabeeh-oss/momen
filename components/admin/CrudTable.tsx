'use strict';
'use client';

import React from 'react';
import { Plus, Edit3, Trash2 } from 'lucide-react';

interface Column {
  key: string;
  header: string;
  render?: (row: any) => React.ReactNode;
}

interface CrudTableProps {
  title: string;
  columns: Column[];
  data: any[];
  onAdd?: () => void;
  onEdit: (row: any) => void;
  onDelete?: (row: any) => void;
}

export default function CrudTable({ title, columns, data, onAdd, onEdit, onDelete }: CrudTableProps) {
  return (
    <div className="bg-dark-gray/40 border border-gold/10 p-6 md:p-8 flex flex-col gap-6 relative">
      {/* Table Action Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-gold/10 pb-6">
        <div>
          <h2 className="font-serif text-2xl md:text-3xl text-foreground font-light tracking-wide">
            {title}
          </h2>
          <p className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase mt-1">
            Manage {data.length} registered item{data.length !== 1 ? 's' : ''}
          </p>
        </div>

        {onAdd && (
          <button
            onClick={onAdd}
            className="self-start sm:self-auto flex items-center gap-2 bg-gold hover:bg-gold-hover text-background font-mono text-[11px] tracking-wider uppercase font-semibold px-4 py-2.5 transition-colors duration-300 rounded-none border border-gold"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add New</span>
          </button>
        )}
      </div>

      {/* Table Element */}
      <div className="overflow-x-auto">
        <table className="w-full text-start border-collapse">
          <thead>
            <tr className="border-b border-gold/5 font-mono text-[10px] tracking-widest text-gold uppercase">
              {columns.map((col, idx) => (
                <th key={idx} className="pb-4 px-4 font-semibold">
                  {col.header}
                </th>
              ))}
              <th className="pb-4 px-4 text-end font-semibold">Actions</th>
            </tr>
          </thead>
          
          <tbody className="divide-y divide-gold/5 font-sans text-xs tracking-wide">
            {data.length > 0 ? (
              data.map((row, rowIdx) => (
                <tr key={row.id || rowIdx} className="hover:bg-gold/5 transition-colors duration-200">
                  {columns.map((col, colIdx) => (
                    <td key={colIdx} className="py-4 px-4 text-foreground/80 font-light max-w-xs truncate">
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                  
                  {/* Action Buttons Row */}
                  <td className="py-4 px-4 text-end">
                    <div className="flex justify-end gap-2.5">
                      <button
                        onClick={() => onEdit(row)}
                        className="p-2 border border-gold/10 hover:border-gold hover:bg-gold/10 text-gold transition-all duration-300"
                        title="Edit Item"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      {onDelete && (
                        <button
                          onClick={() => onDelete(row)}
                          className="p-2 border border-red-500/10 hover:border-red-500 hover:bg-red-500/10 text-red-500/80 hover:text-red-400 transition-all duration-300"
                          title="Delete Item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length + 1} className="py-8 text-center text-foreground/40 font-mono text-xs uppercase tracking-widest">
                  No records registered. {onAdd ? 'Click "Add New" to get started.' : ''}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import React from "react";
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Table2,
  Link2,
  Image,
  Type,
} from "lucide-react";

function ToolBtn({ children }: { children: React.ReactNode }) {
  return (
    <button
      type="button"
      className="h-9 w-9 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-600"
    >
      {children}
    </button>
  );
}

export default function RichToolbar() {
  return (
    <div className="border-y border-slate-200 bg-white">
      <div className="px-4 sm:px-5 py-2 flex items-center gap-1 overflow-x-auto">
        <ToolBtn><Bold size={16} /></ToolBtn>
        <ToolBtn><Italic size={16} /></ToolBtn>
        <div className="w-px h-6 bg-slate-200 mx-2 shrink-0" />
        <ToolBtn><List size={16} /></ToolBtn>
        <ToolBtn><ListOrdered size={16} /></ToolBtn>
        <div className="w-px h-6 bg-slate-200 mx-2 shrink-0" />
        <ToolBtn><Table2 size={16} /></ToolBtn>
        <ToolBtn><Link2 size={16} /></ToolBtn>
        <ToolBtn><Image size={16} /></ToolBtn>

        <div className="w-px h-6 bg-slate-200 mx-2 shrink-0" />
        <button
          type="button"
          className="h-9 px-3 rounded-lg border border-slate-200 bg-white text-slate-600 font-semibold flex items-center gap-2"
        >
          <Type size={16} />
          Heading 2
        </button>
      </div>
    </div>
  );
}

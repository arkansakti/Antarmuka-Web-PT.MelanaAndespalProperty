import React from "react";

export function AlertDialog({
  open,
  children
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      {children}
    </div>
  );
}

export function AlertDialogContent({
  children
}) {
  return (
    <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl">
      {children}
    </div>
  );
}

export function AlertDialogHeader({ children }) {
  return <div className="mb-4">{children}</div>;
}

export function AlertDialogTitle({ children }) {
  return (
    <h2 className="text-xl font-bold">
      {children}
    </h2>
  );
}

export function AlertDialogDescription({
  children
}) {
  return (
    <p className="text-gray-600 mt-2">
      {children}
    </p>
  );
}

export function AlertDialogFooter({
  children
}) {
  return (
    <div className="flex justify-end gap-2 mt-6">
      {children}
    </div>
  );
}

export function AlertDialogAction(props) {
  return (
    <button
      className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
      {...props}
    />
  );
}

export function AlertDialogCancel(props) {
  return (
    <button
      className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
      {...props}
    />
  );
}
import React from 'react';
import { User } from 'lucide-react';

export default function ContactCard({ contact }) {
  return (
    <div className="p-4 border border-stone-100 rounded-xl hover:bg-stone-50 transition-colors">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <User className="w-4 h-4 text-[#ac000e]" />
          <span className="font-semibold text-stone-900">{contact.name}</span>
          <span className="text-xs text-stone-400">({contact.email})</span>
        </div>
        <span className="text-xs text-stone-400">{contact.date}</span>
      </div>
      <p className="text-sm text-stone-700 mb-2">{contact.message}</p>
      <div className="flex items-center justify-between text-xs text-stone-500">
        <span>Tertarik pada: <strong className="text-stone-700">{contact.property}</strong></span>
        <span>No HP: {contact.phone}</span>
      </div>
    </div>
  );
}
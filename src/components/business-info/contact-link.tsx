'use client'

import { Mail, Phone } from 'lucide-react';
import React from 'react';
import Link from 'next/link';
import { useSettingsStore } from '@/stores/settings-store';
import formatPhoneNumber from '@/helpers/formatPhoneNumber';

export const ContactButtons = ({ className = '' }) => {
  const { settings } = useSettingsStore();
  
  if (!settings) return null;
  
  return (
    <div className={`flex flex-wrap gap-3 justify-center ${className}`}>
      
      {settings.contactPhone && (
        <Link
          href={`tel:${settings.contactPhone}`}
          className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded-md transition-colors flex items-center gap-2"
        >
          <Phone size={18} />
          <span>Hotline: {formatPhoneNumber(settings.contactPhone)}</span>
        </Link>
      )}
      
      {settings.contactEmail && (
        <Link
          href={`mailto:${settings.contactEmail}`}
          className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-md transition-colors flex items-center gap-2"
        >
          <Mail size={18} />
          <span>Email: {settings.contactEmail}</span>
        </Link>
      )}
    </div>
  );
};
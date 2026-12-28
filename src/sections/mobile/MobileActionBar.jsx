import React from 'react';
import { businessData } from '../../data/business';
import { createWhatsAppURL } from '../../utils/whatsapp';
import { CallIcon, WhatsAppIcon } from '../../components/icons/Icons';

export function MobileActionBar() {
  return (
    <nav className="mobile-action-bar" aria-label="Quick contact">
      <div className="mobile-action-grid">
        <a className="mobile-action-btn" href={`tel:${businessData.phoneTel}`}><CallIcon size={18} />Call</a>
        <a className="mobile-action-btn" href={createWhatsAppURL()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={18} />WhatsApp</a>
      </div>
    </nav>
  );
}

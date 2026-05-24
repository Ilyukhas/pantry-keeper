import React from 'react';
import { FaTimes } from 'react-icons/fa';

const Modal = ({ title, subtitle, children, onClose }) => (
    <div className="modal-backdrop" onMouseDown={onClose}>
        <section className="modal-card" onMouseDown={(event) => event.stopPropagation()}>
            <div className="modal-header">
                <div>
                    <h3>{title}</h3>
                    {subtitle && <p>{subtitle}</p>}
                </div>
                <button className="icon-btn ghost" type="button" onClick={onClose} aria-label="Закрыть">
                    <FaTimes />
                </button>
            </div>
            {children}
        </section>
    </div>
);

export default Modal;

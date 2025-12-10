import React from "react";
import type { PropsWithChildren } from "react";
import ReactDOM from "react-dom";
import styles from "./Modal.module.css";

interface ModalProps extends PropsWithChildren {
  isOpen: boolean;
  onClose: () => void;
}

const Modal: React.FC<ModalProps> & {
  Header: React.FC<PropsWithChildren>;
  Body: React.FC<PropsWithChildren>;
  Footer: React.FC<PropsWithChildren>;
} = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.content} onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>,
    document.body
  );
};

Modal.Header = ({ children }) => (
  <div className={styles.header}>{children}</div>
);

Modal.Body = ({ children }) => <div className={styles.body}>{children}</div>;

Modal.Footer = ({ children }) => (
  <div className={styles.footer}>{children}</div>
);

export { Modal };

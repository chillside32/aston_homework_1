import type { PropsWithChildren, MouseEventHandler, FC } from "react";
import { createPortal } from "react-dom";
import styles from "./Modal.module.css";

type ModalProps = PropsWithChildren<{
  isOpen: boolean;
  onClose: () => void;
}>;

type ModalComponent = FC<ModalProps> & {
  Header: FC<PropsWithChildren>;
  Body: FC<PropsWithChildren>;
  Footer: FC<PropsWithChildren>;
};

export const Modal: ModalComponent = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  const handleOverlayClick: MouseEventHandler<HTMLDivElement> = () => {
    onClose();
  };

  const handleContentClick: MouseEventHandler<HTMLDivElement> = (e) => {
    e.stopPropagation();
  };

  return createPortal(
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={styles.content} onClick={handleContentClick}>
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

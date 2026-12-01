import classNames from "classnames";
import Modal from "./Modal";
import Button from "../Button";

interface AlertDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  destructive?: boolean;
}

const AlertDialog = ({
  open, onClose, onConfirm, title, description, confirmText = "Confirm", cancelText = "Cancel", destructive = false,
}: AlertDialogProps) => (
  <Modal data={open} onClose={onClose} closeBtn={false} className="max-w-sm">
    <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
    {description && <p className="mt-2 text-sm text-gray-600">{description}</p>}
    <div className="mt-6 flex justify-end gap-2">
      <Button variant="outline" onClick={onClose}>{cancelText}</Button>
      <Button
        onClick={onConfirm}
        className={classNames(destructive && "!bg-red-600 hover:!bg-red-700")}
      >
        {confirmText}
      </Button>
    </div>
  </Modal>
);

export default AlertDialog;

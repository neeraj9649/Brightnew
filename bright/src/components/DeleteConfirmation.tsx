import AlertDialog from "./ui/Dialog/AlertDialog";

interface DeleteConfirmationProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  itemName?: string;
}

const DeleteConfirmation = ({ open, onClose, onConfirm, itemName = "this item" }: DeleteConfirmationProps) => (
  <AlertDialog
    open={open}
    onClose={onClose}
    onConfirm={onConfirm}
    title="Delete confirmation"
    description={`Are you sure you want to delete ${itemName}? This action cannot be undone.`}
    confirmText="Delete"
    destructive
  />
);

export default DeleteConfirmation;

import {
  Button, Dialog, DialogActions, DialogBody, DialogContent, DialogSurface, DialogTitle,
  MessageBar, MessageBarBody,
} from "@fluentui/react-components";
import { useState } from "react";
import { deleteProduct, type Product } from "./api";

interface Props {
  product: Product | null;
  onClose: () => void;
  onDeleted: () => void;
}

export function DeleteDialog({ product, onClose, onDeleted }: Props) {
  const [failed, setFailed] = useState(false);

  const confirm = async () => {
    if (!product) return;
    setFailed(false);
    try {
      await deleteProduct(product.id);
      onDeleted();
    } catch {
      setFailed(true);
    }
  };

  return (
    <Dialog modalType="alert" open={product !== null}>
      <DialogSurface>
        <DialogBody>
          <DialogTitle>Delete product</DialogTitle>
          <DialogContent>
            {failed && <MessageBar intent="error"><MessageBarBody>The product could not be deleted. Try again.</MessageBarBody></MessageBar>}
            Delete "{product?.name}"? This cannot be undone.
          </DialogContent>
          <DialogActions>
            <Button onClick={onClose}>Cancel</Button>
            <Button appearance="primary" onClick={confirm}>Delete</Button>
          </DialogActions>
        </DialogBody>
      </DialogSurface>
    </Dialog>
  );
}

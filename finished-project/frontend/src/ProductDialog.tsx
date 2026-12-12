import {
  Button, Dialog, DialogActions, DialogBody, DialogContent, DialogSurface, DialogTitle,
  Field, Input, makeStyles, MessageBar, MessageBarBody, tokens,
} from "@fluentui/react-components";
import { useState, type FormEvent } from "react";
import { createProduct, updateProduct, ValidationError, type FieldErrors, type Product } from "./api";

const useStyles = makeStyles({
  fields: { display: "flex", flexDirection: "column", gap: tokens.spacingVerticalM },
});

interface FormProps {
  product: Product | null;
  onClose: () => void;
  onSaved: () => void;
}

// Stays mounted and toggles `open`. Unmounting an open Fluent UI dialog leaves
// the page hidden from screen readers.
export function ProductDialog({ open, ...form }: FormProps & { open: boolean }) {
  return (
    <Dialog open={open} onOpenChange={(_, data) => !data.open && form.onClose()}>
      <DialogSurface>
        <ProductForm {...form} />
      </DialogSurface>
    </Dialog>
  );
}

// Creates when `product` is null, edits otherwise.
function ProductForm({ product, onClose, onSaved }: FormProps) {
  const styles = useStyles();
  const [errors, setErrors] = useState<FieldErrors>({});
  const [failure, setFailure] = useState("");
  const [saving, setSaving] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const input = {
      name: String(form.get("name")),
      category: String(form.get("category")),
      price: Number(form.get("price")),
      stock: Number(form.get("stock")),
    };

    setSaving(true);
    setErrors({});
    setFailure("");
    try {
      await (product ? updateProduct(product.id, input) : createProduct(input));
      onSaved();
    } catch (error) {
      if (error instanceof ValidationError) setErrors(error.fields);
      else setFailure("The product could not be saved. Try again.");
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} noValidate>
      <DialogBody>
        <DialogTitle>{product ? "Edit product" : "New product"}</DialogTitle>
        <DialogContent className={styles.fields}>
          {failure && <MessageBar intent="error"><MessageBarBody>{failure}</MessageBarBody></MessageBar>}
          <Field label="Name" required validationMessage={errors.name}>
            <Input name="name" defaultValue={product?.name} />
          </Field>
          <Field label="Category" required validationMessage={errors.category}>
            <Input name="category" defaultValue={product?.category} />
          </Field>
          <Field label="Price" required validationMessage={errors.price}>
            <Input name="price" type="number" step="0.01" min="0.01" contentBefore="$" defaultValue={product?.price.toString()} />
          </Field>
          <Field label="Stock" required validationMessage={errors.stock}>
            <Input name="stock" type="number" step="1" min="0" defaultValue={product?.stock.toString() ?? "0"} />
          </Field>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" appearance="primary" disabled={saving}>{saving ? "Saving" : "Save"}</Button>
        </DialogActions>
      </DialogBody>
    </form>
  );
}

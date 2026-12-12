import {
  Badge, Button, makeStyles, MessageBar, MessageBarActions, MessageBarBody, SearchBox, Spinner,
  Table, TableBody, TableCell, TableHeader, TableHeaderCell, TableRow, Text, Title2, tokens,
} from "@fluentui/react-components";
import { AddRegular, DeleteRegular, EditRegular } from "@fluentui/react-icons";
import { useCallback, useEffect, useState } from "react";
import { getProducts, type Product } from "./api";
import { DeleteDialog } from "./DeleteDialog";
import { ProductDialog } from "./ProductDialog";

const SEARCH_DELAY_MS = 250;
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

const useStyles = makeStyles({
  page: { maxWidth: "1040px", margin: "0 auto", padding: tokens.spacingHorizontalXXL, display: "flex", flexDirection: "column", gap: tokens.spacingVerticalXL },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: tokens.spacingHorizontalL, flexWrap: "wrap" },
  table: { overflowX: "auto", borderRadius: tokens.borderRadiusLarge, boxShadow: tokens.shadow4, padding: tokens.spacingHorizontalM },
  empty: { textAlign: "center", padding: tokens.spacingVerticalXXXL },
});

type Editor = { open: boolean; product: Product | null };

export function App() {
  const styles = useStyles();
  const [products, setProducts] = useState<Product[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [search, setSearch] = useState("");
  const [version, setVersion] = useState(0);
  const [editor, setEditor] = useState<Editor>({ open: false, product: null });
  const [deleting, setDeleting] = useState<Product | null>(null);

  const reload = useCallback(() => setVersion((v) => v + 1), []);
  const closeEditor = () => setEditor((current) => ({ ...current, open: false }));

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        setProducts(await getProducts(search, controller.signal));
        setFailed(false);
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      }
    }, search ? SEARCH_DELAY_MS : 0);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search, version]);

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Title2 as="h1">Product catalog</Title2>
        <Button appearance="primary" icon={<AddRegular />} onClick={() => setEditor({ open: true, product: null })}>New product</Button>
      </header>

      <SearchBox aria-label="Search products" placeholder="Search by name or category" value={search} onChange={(_, data) => setSearch(data.value)} />

      {failed && (
        <MessageBar intent="error">
          <MessageBarBody>The products could not be loaded.</MessageBarBody>
          <MessageBarActions><Button onClick={reload}>Retry</Button></MessageBarActions>
        </MessageBar>
      )}

      {!products && !failed && <Spinner label="Loading products" />}

      {products?.length === 0 && <Text className={styles.empty}>No products found</Text>}

      {products && products.length > 0 && (
        <div className={styles.table}>
          <Table aria-label="Products">
            <TableHeader>
              <TableRow>
                {["Name", "Category", "Price", "Stock", "Actions"].map((name) => <TableHeaderCell key={name}>{name}</TableHeaderCell>)}
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell><Text weight="semibold">{product.name}</Text></TableCell>
                  <TableCell><Badge appearance="tint">{product.category}</Badge></TableCell>
                  <TableCell>{currency.format(product.price)}</TableCell>
                  <TableCell>{product.stock}</TableCell>
                  <TableCell>
                    <Button appearance="subtle" icon={<EditRegular />} aria-label={`Edit ${product.name}`} onClick={() => setEditor({ open: true, product })} />
                    <Button appearance="subtle" icon={<DeleteRegular />} aria-label={`Delete ${product.name}`} onClick={() => setDeleting(product)} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <ProductDialog {...editor} onClose={closeEditor} onSaved={() => { closeEditor(); reload(); }} />
      <DeleteDialog product={deleting} onClose={() => setDeleting(null)} onDeleted={() => { setDeleting(null); reload(); }} />
    </main>
  );
}

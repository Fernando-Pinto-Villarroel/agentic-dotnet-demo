export interface ProductInput {
  name: string;
  category: string;
  price: number;
  stock: number;
}

export interface Product extends ProductInput {
  id: number;
}

export type FieldErrors = Partial<Record<keyof ProductInput, string>>;

// Raised on a 400 response so the form can show each message next to its field.
export class ValidationError extends Error {
  readonly fields: FieldErrors;

  constructor(fields: FieldErrors) {
    super("Validation failed");
    this.fields = fields;
  }
}

async function request(path: string, init?: RequestInit): Promise<Response> {
  const response = await fetch(`/api/products${path}`, {
    ...init,
    headers: init?.body ? { "Content-Type": "application/json" } : undefined,
  });

  if (response.status === 400) {
    const problem = (await response.json()) as { errors?: Record<string, string[]> };
    const fields = Object.entries(problem.errors ?? {}).map(([key, messages]) => [key.toLowerCase(), messages[0]]);
    throw new ValidationError(Object.fromEntries(fields) as FieldErrors);
  }
  if (!response.ok) {
    throw new Error(`The server answered with status ${response.status}.`);
  }
  return response;
}

export async function getProducts(search: string, signal: AbortSignal): Promise<Product[]> {
  const query = search.trim() ? `?search=${encodeURIComponent(search.trim())}` : "";
  return (await request(query, { signal })).json() as Promise<Product[]>;
}

export const createProduct = (input: ProductInput) =>
  request("", { method: "POST", body: JSON.stringify(input) });

export const updateProduct = (id: number, input: ProductInput) =>
  request(`/${id}`, { method: "PUT", body: JSON.stringify(input) });

export const deleteProduct = (id: number) => request(`/${id}`, { method: "DELETE" });

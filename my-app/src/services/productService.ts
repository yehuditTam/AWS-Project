export interface Product {
  CategoryCode: string;
  ProductId: string;
  Name: string;
  Price: number;
}

export interface ProductSummary {
  ProductId: string;
  Name: string;
  Price: number;
}

const LAMBDA_GET_BY_CATEGORY = "https://my8juy1bj0.execute-api.us-east-1.amazonaws.com/prod/products";
const LAMBDA_GET_PRODUCT     = "https://my8juy1bj0.execute-api.us-east-1.amazonaws.com/prod/product";

export async function getProductsByCategory(categoryCode: string): Promise<ProductSummary[]> {
  const res = await fetch(`${LAMBDA_GET_BY_CATEGORY}?CategoryCode=${encodeURIComponent(categoryCode)}`);
  if (!res.ok) throw new Error("Failed to fetch products");
  const data: Product[] = await res.json();
  return data.map(({ ProductId, Name, Price }) => ({ ProductId, Name, Price }));
}

export async function getProductDetails(categoryCode: string, productId: string): Promise<Product> {
  const res = await fetch(
    `${LAMBDA_GET_PRODUCT}?CategoryCode=${encodeURIComponent(categoryCode)}&ProductId=${encodeURIComponent(productId)}`
  );
  if (!res.ok) throw new Error("Product not found");
  return res.json();
}

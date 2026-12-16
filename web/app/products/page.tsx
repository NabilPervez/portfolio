
import { pageMeta } from "@/lib/seo";
import ProductsContent from "@/components/products/ProductsContent";
import { Metadata } from "next";

export const metadata: Metadata = pageMeta("/products", "Apps I Build After Hours", "35+ apps built and shipped by product manager Nabil Pervez: Halal Passport on Google Play, Lift More, Chess Roguelite, Islamic apps for the Ummah and more.");

export default function ProductsPage() {
    return <ProductsContent />;
}

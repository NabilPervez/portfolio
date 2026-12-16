
import { pageMeta } from "@/lib/seo";
import ProductsContent from "@/components/products/ProductsContent";
import { Metadata } from "next";

export const metadata: Metadata = pageMeta("/products", "Apps I Build After Hours", "35+ apps built and shipped by product manager Nabil Pervez: Halal Passport on Google Play, Quran Coach, MSA Coach Mobile, Jabber, Chess Roguelite and more.");

export default function ProductsPage() {
    return <ProductsContent />;
}

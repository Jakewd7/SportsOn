"use client";

import Button from "@/app/(landing)/Components/ui/button";
import { deleteProduct, getAllProducts } from "@/app/service/product.service";
import { Product } from "@/app/types";
import { useEffect, useState } from "react";
import { FiPlus } from "react-icons/fi";
import { toast } from "react-toastify";
import ProductTable from "../../components/products/products-table";
import ProductModal from "../../components/products/products-modal";
import DeleteModal from "../../components/ui/delete";



const ProductManagement = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [productToDeleteId, setProductToDeleteId] = useState("");

    const fetchProducts = async () => {
        try {
            const data = await getAllProducts();
            if (data) {
                setProducts(data);
            }
        } catch (error) {
            console.error("Failed to fetch products", error);
        }
    };

    const handleEdit = (product: Product) => {
        setSelectedProduct(product);
        setIsModalOpen(true);
    };

    const handleDelete = (id: string) => {
        setProductToDeleteId(id);
        setIsDeleteModalOpen(true);
    };

    const handleDeleteConfirm = async () => {
        if (!productToDeleteId) return;
        try {
            await deleteProduct(productToDeleteId);
            fetchProducts();
            toast.success("Product deleted successfully");
            setIsDeleteModalOpen(false);
            setProductToDeleteId("");
        } catch (error) {
            console.error("Failed to delete product", error);
            toast.error("Failed to delete product");
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedProduct(null);
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-10">
                <div>
                    <h1 className="font-bold text-2xl">Product Management</h1>
                    <p className="opacity-50">Manage your inventory, prices and stock.</p>
                </div>
                <Button className="rounded-lg" onClick={() => setIsModalOpen(true)}>
                    <FiPlus size={24} />
                    Add Product
                </Button>
            </div>
            <ProductTable
                products={products}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />
            <ProductModal
                product={selectedProduct}
                onSuccess={fetchProducts}
                isOpen={isModalOpen}
                onClose={handleCloseModal}
            />
            <DeleteModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={handleDeleteConfirm}
            />
        </div>
    );
};

export default ProductManagement;
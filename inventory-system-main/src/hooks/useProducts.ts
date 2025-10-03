import { useEffect, useState } from "react";
import { getProducts, updataProduct } from "../firebase/db";
import { useApp } from "../context/AppContext";

export const useProduct = () => {
  const [product, setProduct] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(false);
  // const { user } = useUser();
  const { user } = useApp();
  async function fetchProduct() {
    setIsLoading(true);
    try {
      const data = await getProducts("items", user.uid);
      setProduct(data);
      setIsLoading(false);
    } catch (error) {
      console.error(error);
      setIsLoading(false);
    } finally {
      setIsLoading(false);
    }
  }
  function updateProduct(id: string, data: any) {
    updataProduct(id, data);
  }
  function deleteProduct(id: string) {
    deleteProduct(id);
  }
  useEffect(() => {
    fetchProduct();
  }, []);
  return {
    product,
    isLoading,
    deleteProduct,
    updateProduct,
    fetchProduct,
  };
};

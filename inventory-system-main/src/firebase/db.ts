import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "./firebaseConfig";
import { Item } from "../types/Item";
import { sendEmail } from "../utils/sendEmail";

// add new product
export const addProduct = async (product: any) => {
  const docRef = await addDoc(collection(db, "items"), product);
  const docSnapshot = await getDoc(docRef);
  return docSnapshot; // Returns a DocumentSnapshot
};

// get the items
export const getProducts = async (collectionName: string, userId: string) => {
  const itemsColection = query(
    collection(db, collectionName),
    where("userId", "==", userId)
  );
  const snapShot = await getDocs(itemsColection);
  const productsData = snapShot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
  return productsData;
};
// getSingleProduct

export async function getSingleDoc(id: string, collectionName: string) {
  const docRef = doc(db, collectionName, id);
  const docSnapShot = await getDoc(docRef);
  if (docSnapShot.exists()) {
    return docSnapShot.data();
  }
  // handle the error later
}

// update the product
export const updataProduct = async (productId: string, productData: any) => {
  try {
    const productRef = doc(db, "items", productId);
    await updateDoc(productRef, productData);
    // alert("product updated Successfully!");
  } catch (error) {
    alert(error);
  }
};

// delete the product

export const deleteProduct = async (productId: string) => {
  try {
    const productRef = doc(db, "items", productId);
    await deleteDoc(productRef);
    alert("Product deleted successfully");
  } catch (error) {
    console.error(error);
  }
};

// add the single Transaction

export const addTransaction = async (transaction: any) => {
  const batchUpdates = transaction.items.map(async (item: Item) => {
    const productData: Item | any = await getSingleDoc(item.id, "items");
    const newStockQuantity =
      Number(productData.stockQuntity) - Number(item.stockQuntity);
    await updataProduct(item.id, { stockQuntity: newStockQuantity });
    if (newStockQuantity <= productData.minQuantity) {
      const data = {
        product_name: productData.productName,
        current_quantity: newStockQuantity,
        min_quantity: productData.minQuantity,
      };
      sendEmail(data);
    }
  });
  await Promise.all(batchUpdates);
  return await addDoc(collection(db, "transactions"), transaction);
};

// add user from the setting

export const addUserSetting = async (user: any) => {
  return await addDoc(collection(db, "users"), user);
};

// update the user details
export const updataUser = async (userId: string, userData: any) => {
  try {
    const productRef = doc(db, "users", userId);
    await updateDoc(productRef, userData);
  } catch (error) {
    alert(error);
  }
};

// get the product that are being search by the user
export async function getSearchItem(userId: string, searchItem: string) {
  const productRef = collection(db, "items");
  const q = query(
    productRef,
    where("userId", "==", userId),
    where("productName", "==", searchItem)
    // where("productName", "<=", searchItem + "\uf8ff")
  );
  try {
    const itemSnapShot = await getDocs(q);
    const productsData = itemSnapShot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    return productsData;
  } catch (error) {
    alert(error);
  }
}

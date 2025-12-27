import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";

export const getProducts = async () => {
    try {
    const productosRef = collection(db, "productos"); 
    const snapshot = await getDocs(productosRef);     

    return snapshot.docs.map(doc => ({
        id: doc.id,        
        ...doc.data()      
    }));
    } catch (error) {
    console.error("Error trayendo productos:", error);
    throw error;
    }
};

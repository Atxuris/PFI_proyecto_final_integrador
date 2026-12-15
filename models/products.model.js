import { db } from "../config/firebase.js";

const productsCollection = db.collection("products");

export const findAll = async () => {
    const snapshot = await productsCollection.get();

    return snapshot.docs.map((document) => ({
        ...document.data(),
        id: document.id,
    }));
};

export const findById = async (id) => {
    const document = await productsCollection.doc(id).get();

    if (!document.exists) {
        return null;
    }

    return {
        ...document.data(),
        id: document.id,
    };
};

export const create = async (productData) => {
    const document = await productsCollection.add(productData);

    return {
        ...productData,
        id: document.id,
    };
};

export const updateById = async (id, productData) => {
    const productRef = productsCollection.doc(id);
    const document = await productRef.get();

    if (!document.exists) {
        return null;
    }

    await productRef.set(productData);

    return {
        ...productData,
        id: document.id,
    };
};

export const deleteById = async (id) => {
    const productRef = productsCollection.doc(id);
    const document = await productRef.get();

    if (!document.exists) {
        return false;
    }

    await productRef.delete();
    return true;
};
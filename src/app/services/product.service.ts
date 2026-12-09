import { Product } from '../model/product';
import { Injectable } from '@angular/core';
import {
  Firestore,
  addDoc,
  collection,
  collectionData,
  deleteDoc,
  doc,
  docData,
  updateDoc
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private firestore: Firestore) {
  }
  getProducts() {
    const productsRef = collection(this.firestore, 'Produtos');
    return collectionData(productsRef, { idField: 'id' }) as Observable<Product[]>;
  }

  addProduct(product: Product) {
    return addDoc(collection(this.firestore, 'Produtos'), product);
  }

  getProduct(id: string) {
    return docData(doc(this.firestore, 'Produtos', id), { idField: 'id' }) as Observable<Product>;
  }

  updateProduct(id: string, product: Product) {
    return updateDoc(doc(this.firestore, 'Produtos', id), { ...product });
  }

  deleteProduct(id: string) {
    return deleteDoc(doc(this.firestore, 'Produtos', id));
  }

}

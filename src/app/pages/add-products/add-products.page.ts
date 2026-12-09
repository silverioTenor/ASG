import { Product } from './../../model/product';
import { Component, OnInit } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { NavController } from '@ionic/angular/lazy';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { BehaviorSubject, Observable, Subscription } from 'rxjs';
import { MessageService } from 'src/app/services/message.service';
import { AuthService } from 'src/app/services/auth.service';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-add-products',
  templateUrl: './add-products.page.html',
  styleUrls: ['./add-products.page.scss'],
  standalone: false
})
export class AddProductsPage implements OnInit {

  public uploadPercent: Observable<number>;
  public downloadUrl: Observable<string>;
  private uploadPercentSubject = new BehaviorSubject<number>(0);
  private downloadUrlSubject = new BehaviorSubject<string>('');
  private product: Product = {};
  private productId: string | null = null;
  private productSubscription?: Subscription;

  constructor(
    private afStorage: Storage,
    private msg: MessageService,
    private afService: AuthService,
    private activeRoute: ActivatedRoute,
    private productService: ProductService,
    private navCtrl: NavController
  ) {
    this.uploadPercent = this.uploadPercentSubject.asObservable();
    this.downloadUrl = this.downloadUrlSubject.asObservable();
    this.productId = this.activeRoute.snapshot.params['id'];

    if (this.productId) this.loadProduct();
  }

  ngOnInit() {
  }

  ngOnDestroy() {
    this.productSubscription?.unsubscribe();
  }

  loadProduct() {
    if (!this.productId) return;
    this.productSubscription = this.productService.getProduct(this.productId).subscribe(data => { this.product = data; })
  }

  async openGalery() {
    try {
      const photo = await Camera.getPhoto({
        quality: 90,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Photos,
        correctOrientation: true
      });
      if (photo.dataUrl) {
        this.uploadPicture(this.dataUrlToBlob(photo.dataUrl));
      }
    } catch (error) {
      console.error(error);
    }
  }

  private dataUrlToBlob(dataUrl: string): Blob {
    const parts = dataUrl.split(',');
    const byteString = atob(parts[1]);
    const mime = parts[0].match(/:(.*?);/)?.[1] || 'image/jpeg';
    const bytes = new Uint8Array(byteString.length);
    for (let index = 0; index < byteString.length; index++) {
      bytes[index] = byteString.charCodeAt(index);
    }
    return new Blob([bytes], { type: mime });
  }

  async uploadPicture(blob: Blob) {
    const fileName = `${Date.now()}-${this.product.name || 'produto'}.jpg`;
    const storageRef = ref(this.afStorage, `products/${fileName}`);
    const task = uploadBytesResumable(storageRef, blob);

    task.on('state_changed', snapshot => {
      this.uploadPercentSubject.next((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
    });

    await task;
    const downloadUrl = await getDownloadURL(storageRef);
    this.downloadUrlSubject.next(downloadUrl);
    this.product.picture = downloadUrl;
  }

  async saveProduct() {
    this.msg.presentLoading();

    const userId = await this.afService.getCurrentUserId();
    if (userId) this.product.userId = userId;

    if (this.productId) {
      try {
        await this.productService.updateProduct(this.productId, this.product);
        this.navCtrl.navigateBack('/products');
      } catch (error) {
        this.msg.presentToast('Erro ao atualizar!');
      } finally {
        this.msg.loading.dismiss();
      }
    } else {
      this.product.createAt = new Date().getTime();

      try {
        await this.productService.addProduct(this.product);

        this.navCtrl.navigateBack('/products');
      } catch (error) {
        this.msg.presentToast('Erro ao salvar!');
      } finally {
        this.msg.loading.dismiss();
      }
    }
  }
}

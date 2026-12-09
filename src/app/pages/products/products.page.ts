import { Component, OnDestroy, OnInit } from '@angular/core';
import { firstValueFrom, Subscription, take } from 'rxjs';
import { Product } from '../../model/product';
import { MessageService } from '../../services/message.service';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.page.html',
  styleUrls: ['./products.page.scss'],
  standalone: false
})
export class ProductsPage implements OnInit, OnDestroy {
  products: Product[] = [];
  private productsSubscription?: Subscription;

  constructor(
    private productService: ProductService,
    private messageService: MessageService
  ) { }

  ngOnInit() {
    this.productsSubscription = this.productService.getProducts().subscribe({
      next: products => this.products = products,
      error: () => this.messageService.presentToast('Erro ao carregar produtos!')
    });
  }

  ngOnDestroy() {
    this.productsSubscription?.unsubscribe();
  }

  async doRefresh(event: { target: { complete: () => void } }) {
    try {
      this.products = await firstValueFrom(this.productService.getProducts().pipe(take(1)));
    } catch (error) {
      this.messageService.presentToast('Erro ao atualizar produtos!');
      console.error(error);
    } finally {
      event.target.complete();
    }
  }

}

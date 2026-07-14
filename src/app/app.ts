import { Component } from '@angular/core';
import { ProductPage } from './ui/product-page';

@Component({
  selector: 'app-root',
  imports: [ProductPage],
  template: '<app-product-page />',
})
export class App {}

import {Component, OnInit, inject, signal} from '@angular/core';
import { TableModule } from 'primeng/table';
import { ProductService } from './product.service';
import { Product } from './product';

@Component({
  template: `
        The table below is rendering fine with oxc-angular-compiler version 0.0.19 as it's excluded in the vite.config.js like

        <code>
          <pre>
            optimizeDeps: {{ '{' }}
                exclude: ['primeng'],
            {{ '}' }},
          </pre>
        </code>

        <div class="card">
            <p-table [value]="products()" [tableStyle]="{ 'min-width': '50rem' }">
                <ng-template #header>
                    <tr>
                        <th>Code</th>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Quantity</th>
                    </tr>
                </ng-template>
                <ng-template #body let-product>
                    <tr>
                        <td>{{ product.code }}</td>
                        <td>{{ product.name }}</td>
                        <td>{{ product.category }}</td>
                        <td>{{ product.quantity }}</td>
                    </tr>
                </ng-template>
            </p-table>
        </div>

        <br><br><br>
        for newer versions (>= 0.0.20) it's broken. The table won't render and tt will show the next in the console:
        <code>
          <pre>
          primeng-table.page.ts:57 NG0303: Can't bind to 'ngIf' since it isn't a known property of 'div' (used in the
          'Table' component template).
          If the 'ngIf' is an Angular control flow directive, please make sure that either the 'NgIf' directive or the
          'CommonModule' is a part of an @NgModule where this component is declared.
          setTimeout
          TableBasicDemo_Template  @  primeng-table.page.ts:57
          Promise.then
          (anonymous)  @  main.ts:6
          </pre>
        </code>
  `,
  standalone: true,
  imports: [TableModule],
  providers: [ProductService]
})
export default class TableBasicDemo implements OnInit {
  private productService = inject(ProductService);
  products = signal<Product[]>([]);

  ngOnInit() {
    this.productService.getProductsMini().then((data) => {
      this.products.set(data);
    });
  }
}

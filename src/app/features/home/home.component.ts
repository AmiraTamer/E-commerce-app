import { Component } from '@angular/core';
import { SliderComponent } from './components/slider/slider.component';
import { CategoryHomeComponent } from './components/category-home/category-home.component';
import { ProductComponent } from './components/product/product.component';
import { HomeAddsComponent } from "./components/home-adds/home-adds.component";
import { FasterShoppingComponent } from "./components/faster-shopping/faster-shopping.component";

@Component({
  selector: 'app-home',
  imports: [SliderComponent, CategoryHomeComponent, ProductComponent, HomeAddsComponent, FasterShoppingComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {}

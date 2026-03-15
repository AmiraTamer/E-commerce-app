import { Component } from '@angular/core';
import { SliderComponent } from './components/slider/slider.component';
import { CategoryHomeComponent } from './components/category-home/category-home.component';
import { ProductComponent } from './components/product/product.component';
import { BenefitsComponent } from './components/benefits/benefits.component';
import { HomeAddsComponent } from "./components/home-adds/home-adds.component";
import { FasterShoppingComponent } from "./components/faster-shopping/faster-shopping.component";
import { GreenBenefetsComponent } from "./components/green-benefets/green-benefets.component";

@Component({
  selector: 'app-home',
  imports: [SliderComponent, CategoryHomeComponent, ProductComponent, BenefitsComponent, HomeAddsComponent, FasterShoppingComponent, GreenBenefetsComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {}

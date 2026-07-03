import { Component, OnInit } from '@angular/core';
import { TestService } from '../services/test.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit {
  myData: any[] = [];

  constructor(
    private testService: TestService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.getData();
  }

  getData() {
    this.testService.getPosts().subscribe({
      next: (response: any) => {
        this.myData = response.products;
        console.log(this.myData);
      },

      error: (err) => {
        console.log(err);
      },

      complete: () => {
        console.log('Completed');
      },
    });
  }


  //This is for testing in console

  // goToDetails(id: number) {
  //   console.log('Button Clicked');
  //   console.log(id);
  // }

  goToDetails(id: number) {

  console.log(id);

  this.router.navigate(['/product-details', id]);

}
}

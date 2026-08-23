import { Component, ElementRef, inject, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { UserService } from '../users/services/user.service';

@Component({
  selector: 'app-jobs',
  imports: [],
  templateUrl: './jobs.html',
  styleUrl: './jobs.scss',
})
export class Jobs {

  @ViewChild('keshava') keshavaRef!: ElementRef
  @ViewChildren('item') items!: QueryList<ElementRef>;
  userservice = inject(UserService);



  ngOnInit() {
    const result = this.userservice.getCurrentUser().subscribe({
      next: (data)=>{console.log(data)},
      error: ()=>{},
      complete:()=>{}
    })
    // console.log("result", result);
    
  }

  // ngAfterViewInit() {
  //   this.items.forEach(item => {
  //     console.log(item.nativeElement.innerText);
  //   });
  // }


}
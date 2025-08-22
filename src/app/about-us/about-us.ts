import { isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-about-us',
  imports: [],
  templateUrl: './about-us.html',
  styles: ``
})
export class AboutUs {
  constructor(@Inject(PLATFORM_ID) platformId: object) {

    if (isPlatformBrowser(platformId)) {
      const title = localStorage.getItem('title');
      console.log(title);
    }

  }
}

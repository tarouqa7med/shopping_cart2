import { Directive, ElementRef } from '@angular/core';

@Directive({
        selector: '[appHeader]',
        host: {
                "class": "head text-center p-4",
                "[class.w-100]": "true",
                "[class.fs-2]": "true",
        }
})
export class HeaderDirective {
        constructor(private Element: ElementRef) {
                Element.nativeElement.style.color = "white";
                Element.nativeElement.style.filter = "drop-shadow(0 0 5px #0f0c29)";
        }
}

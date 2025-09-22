import { Directive, ElementRef, HostBinding, HostListener, Input, input } from '@angular/core';

@Directive({
  selector: '[appHighlightShadow]'
})
export class HighlightShadow {

  constructor(private elem:ElementRef) { }

  @Input() overColor :string ='#3c1053'
  @Input() outColor :string ='white'

  ngOnChanges(){
    this.elem.nativeElement.style.transition = 'all 0.3s ease';
  }

  @HostListener('mouseover') over(){
     this.elem.nativeElement.style.boxShadow = `0 4px 8px 0 ${this.overColor}`;
     this.elem.nativeElement.style.transform = 'scale(1.15)';
     this.elem.nativeElement.style.borderRadius = '30px';
  }

  @HostListener('mouseout') out(){
     this.elem.nativeElement.style.boxShadow = `0 4px 8px 0 ${this.outColor}`;
     this.elem.nativeElement.style.transform = 'scale(1)';
     this.elem.nativeElement.style.borderRadius = '0';
  }


}

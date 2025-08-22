import { CommonModule } from '@angular/common';
import { Component, HostBinding, input } from '@angular/core';
type ButtonVariant = 'solid' | 'outline';
type ButtonColor = 'primary' | 'secondary' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';
type ButtonShape = 'normal' | 'rounded' | 'pill';

@Component({
  selector: 'ox-button',
  imports: [CommonModule],
  template: `
    <button 
    [ngClass]="buttonClasses" 
    [disabled]="disabled()">
    @if(icon() && iconPosition() === 'left'){
      <span class="mr-2" [class]="icon()"></span>
    }
    <span class="flex-shrink-0">
      <ng-content></ng-content>
    </span>
    @if(icon() && iconPosition() === 'right'){
      <span class="ml-2" [class]="icon()"></span>
    }

    </button>
  `,
  styles: ``
})
export class Button {
  variant = input<ButtonVariant>('solid');
  color = input<ButtonColor>('primary');
  size = input<ButtonSize>('md');
  shape = input<ButtonShape>('rounded');
  disabled = input<boolean>(false);

  icon =  input<string>(''); 
  iconPosition = input<'left' | 'right'>('left');
  
  @HostBinding('class.disabled') get isDisabled() { return this.disabled; }


  get buttonClasses(): string[] {
    const classes = [
      'inline-flex',
      'items-center',
      'justify-center',
      'font-semibold',
      'border',
      'transition-colors',
      'duration-200',
      'focus:outline-none',
      'focus:ring-2',
      'focus:ring-offset-2',
    ];

    // --- Mapeo de Estilos ---
    const sizeMap = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-base',
      lg: 'px-6 py-3 text-lg',
    };

    const shapeMap = {
      normal: 'rounded-none',
      rounded: 'rounded-md',
      pill: 'rounded-full',
    };
    
    // El mapeo más complejo: Variante y Color
    const variantColorMap = {
      solid: {
        primary: 'bg-blue-600 text-white border-transparent hover:bg-blue-700 focus:ring-blue-500',
        secondary: 'bg-gray-600 text-white border-transparent hover:bg-gray-700 focus:ring-gray-500',
        danger: 'bg-red-600 text-white border-transparent hover:bg-red-700 focus:ring-red-500',
      },
      outline: {
        primary: 'text-blue-600 border-blue-600 bg-transparent hover:bg-blue-50',
        secondary: 'text-gray-600 border-gray-600 bg-transparent hover:bg-gray-50',
        danger: 'text-red-600 border-red-600 bg-transparent hover:bg-red-50',
      }
    };

    // --- Aplicar Clases ---
    classes.push(sizeMap[this.size()]);
    classes.push(shapeMap[this.shape()]);
    classes.push(variantColorMap[this.variant()][this.color()]);

    if (this.disabled()) {
      classes.push('opacity-50', 'cursor-not-allowed');
    }

    return classes;
  }


}

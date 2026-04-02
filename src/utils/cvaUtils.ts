import { cva } from 'class-variance-authority';

export const buttonVariants = cva(
  'py-2 px-4 font-semibold rounded-lg transition-colors',
  {
    variants: {
      variant: {
        primary: 'bg-[#24E478] text-white hover:bg-green-500',
        secondary: 'bg-gray-200 text-black hover:bg-gray-300',
      },
      size: {
        small: 'text-sm',
        medium: 'text-base',
        large: 'text-lg',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'medium',
    },
  }
);
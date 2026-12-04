import forms from '@tailwindcss/forms'
import containerQueries from '@tailwindcss/container-queries'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#FFFFFF',
        'surface-card': '#FCFCFF',
        'soft-pale-blue': '#EAF3FA',
        'muted-medical-blue': '#527FA8',
        'muted-medical-blue-hover': '#336289',
        'dusty-pastel-red': '#D98282',
        'dusty-pastel-red-dark': '#924849',
        'very-light-blush-pink': '#F5DCDD',
        'on-surface': '#0B1C30',
        'on-surface-muted': '#505F76',
        'on-primary': '#FFFFFF',
        'primary-dark': '#164A70',
        'primary-tint': '#CEE5FF',
        outline: '#8292AA',
        'outline-variant': '#DEE3EB',
      },
      borderRadius: {
        sm: '6px',
        DEFAULT: '10px',
        md: '12px',
        lg: '16px',
        xl: '20px',
        full: '9999px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        section: '40px',
        'page-margin': '24px',
      },
      fontFamily: {
        display: ['"Archivo"', 'sans-serif'],
        headline: ['"Archivo"', 'sans-serif'],
        body: ['"Lato"', 'sans-serif'],
        label: ['"Lato"', 'sans-serif'],
        mono: ['"Spline Sans Mono"', 'monospace'],
      },
      fontSize: {
        'display-lg': ['36px', { lineHeight: '44px', letterSpacing: '-0.5px', fontWeight: '700' }],
        'display-lg-mobile': ['28px', { lineHeight: '36px', letterSpacing: '-0.25px', fontWeight: '700' }],
        'headline-lg': ['24px', { lineHeight: '32px', letterSpacing: '-0.2px', fontWeight: '600' }],
        'headline-md': ['18px', { lineHeight: '26px', letterSpacing: '0px', fontWeight: '600' }],
        'body-lg': ['16px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '400' }],
        'body-md': ['14px', { lineHeight: '22px', letterSpacing: '0px', fontWeight: '400' }],
        'label-lg': ['14px', { lineHeight: '20px', letterSpacing: '0.1px', fontWeight: '700' }],
        'label-sm': ['12px', { lineHeight: '16px', letterSpacing: '0.2px', fontWeight: '700' }],
        'mono-md': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '500' }],
      },
      transitionDuration: { 'state-change': '150ms', 'surface-enter': '250ms' },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'surface-enter': 'cubic-bezier(0.2, 0, 0, 1)',
      },
    },
  },
  plugins: [forms, containerQueries],
}

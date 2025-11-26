/// <reference types="react-scripts" />

declare namespace NodeJS {
  interface ProcessEnv {
    NODE_ENV: 'development' | 'production' | 'test';
    PUBLIC_URL: string;
    REACT_APP_API_URL?: string;
  }
}

declare module 'react-slick';
declare module 'slick-carousel/slick/slick.css';
declare module 'slick-carousel/slick/slick-theme.css';

import * as React from 'react';

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'neural-core': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
      'neural-particles': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
    }
  }
}

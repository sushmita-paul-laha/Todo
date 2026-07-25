import React, { useState } from 'react';
import Todo from './Todo';
import 'prismjs/components/prism-clike';
import 'prismjs/components/prism-javascript';
import 'prismjs/themes/prism.css';

export default function App() {
  return (
    <div>
      <Todo />
    </div>
  );
}

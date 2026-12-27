import { useState } from 'react';

interface TodoFormProps {
  onAdd: (text: string) => void;
  disabled?: boolean;
}

export default function TodoForm({ onAdd, disabled }: TodoFormProps) {
  const [text, setText] = useState('');

  const submit = () => {
    if (disabled) return;
    onAdd(text);
    setText('');
  };

  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="输入任务"
        disabled={disabled}
      />
      <button onClick={submit} disabled={disabled}>
        添加
      </button>
    </div>
  );
}
import { useState, useRef, useEffect } from 'react';

interface EditableTextProps {
  initialText: string;
  onChange: (text: string) => void;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
}

export function EditableText({ 
  initialText, 
  onChange, 
  className = '', 
  as: Component = 'p' 
}: EditableTextProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(initialText);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsEditing(true);
  };

  const handleBlur = () => {
    setIsEditing(false);
    onChange(text);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      setIsEditing(false);
      onChange(text);
    }
    if (e.key === 'Escape') {
      setIsEditing(false);
      setText(initialText);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  if (isEditing) {
    return (
      <textarea
        ref={inputRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        onMouseDown={handleMouseDown}
        className={`${className} bg-transparent border-2 border-primary resize-none overflow-hidden w-full`}
        rows={1}
        style={{ minHeight: '1.5em' }}
      />
    );
  }

  return (
    <Component
      className={`${className} cursor-text hover:outline hover:outline-2 hover:outline-primary/30 rounded px-1 -mx-1`}
      onClick={handleClick}
      onMouseDown={handleMouseDown}
    >
      {text}
    </Component>
  );
}

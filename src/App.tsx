import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { useCallback, useState } from 'react';

export default function App() {
  const [value, setValue] = useState("console.log('hello world!');");
  const onChange = useCallback((val: string) => {
    setValue(val);
  }, []);
  return <Box><CodeMirror value={value} extensions={[javascript({ jsx: true })]} onChange={onChange} /></Box>;
}
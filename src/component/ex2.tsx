import { useSelector, useDispatch } from 'react-redux';
import { generateList } from '../slice/ex2';
import type { RootState } from "../store";
function NumberList() {
  const list = useSelector((state: RootState) => state.numbers.list);
  const dispatch = useDispatch();
  return (
    <div>
      <h2>List: {list.join(', ')}</h2>
      <button onClick={() => dispatch(generateList())}>Random</button>
    </div>
  );
};

export default NumberList;
import { useSelector, useDispatch } from "react-redux";
import { toggleView } from "../slice/ex4";
import type { RootState } from "../store";
function Grid() {
  const mode = useSelector((state: RootState) => state.view.mode);
  const dispatch = useDispatch();

  const items = ["1", "2", "3", "4"];

  return (
    <div>
      <button onClick={() => dispatch(toggleView())}>
        {mode === "list" ? "List mode" : "Grid mode"}
      </button>
      <div
        style={{
          display: "flex",
          flexDirection: mode === "list" ? "column" : "row",
          gap: "10px",
          padding: "20px",
        }}
      >
        {items.map((item) => (
          <div
            key={item}
            style={{
              backgroundColor: "red",
              color: "white",
              padding: "20px",
              textAlign: "center",
              width: mode === "list" ? "100%" : "60px",
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Grid;

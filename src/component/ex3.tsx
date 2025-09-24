import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "../slice/ex3";
import type { RootState } from "../store";
function Theme() {
  const mode = useSelector((state: RootState) => state.theme.mode);
  const dispatch = useDispatch();

  return (
    <div
      style={{
        backgroundColor: mode === "light" ? "#fff" : "#333",
        color: mode === "light" ? "#000" : "#fff",
        padding: "20px",
        textAlign: "center",
      }}
    >
      <h2>{mode === "light" ? "Giao diện sáng" : "Giao diện tối"}</h2>
      <button onClick={() => dispatch(toggleTheme())}>
        {mode === "light" ? "Light" : "Dark"}
      </button>
    </div>
  );
};

export default Theme;

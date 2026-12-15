import { ClassicMode } from "./modes/ClassicMode";

/** Working title, see PLAN.md "Open questions". */
export const APP_NAME = "Scripture Guess";

export function App() {
  return (
    <main>
      <h1>{APP_NAME}</h1>
      <ClassicMode appName={APP_NAME} />
    </main>
  );
}

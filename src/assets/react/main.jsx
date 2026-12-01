// React island: only the package dialog (Radix Dialog) runs on React.
import { createRoot } from "react-dom/client";
import PackageDialog from "./PackageDialog.jsx";

const root = document.getElementById("package-dialog-root");
if (root) createRoot(root).render(<PackageDialog />);

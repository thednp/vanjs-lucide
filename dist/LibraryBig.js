import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/LibraryBig.ts
const LibraryBig = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "8",
		height: "18",
		x: "3",
		y: "3",
		rx: "1"
	}), path({ d: "M7 3v18" }), path({ d: "M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z" }));
};
export { LibraryBig };

//# sourceMappingURL=LibraryBig.js.map
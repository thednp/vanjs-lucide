import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/ClipboardCopy.ts
const ClipboardCopy = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "8",
		height: "4",
		x: "8",
		y: "2",
		rx: "1",
		ry: "1"
	}), path({ d: "M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" }), path({ d: "M16 4h2a2 2 0 0 1 2 2v4" }), path({ d: "M21 14H11" }), path({ d: "m15 10-4 4 4 4" }));
};
export { ClipboardCopy };

//# sourceMappingURL=ClipboardCopy.js.map
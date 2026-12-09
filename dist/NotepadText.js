import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/NotepadText.ts
const NotepadText = (props = {}) => {
	const { path, rect } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M8 2v4" }), path({ d: "M12 2v4" }), path({ d: "M16 2v4" }), rect({
		width: "16",
		height: "18",
		x: "4",
		y: "4",
		rx: "2"
	}), path({ d: "M8 10h6" }), path({ d: "M8 14h8" }), path({ d: "M8 18h5" }));
};
export { NotepadText };

//# sourceMappingURL=NotepadText.js.map
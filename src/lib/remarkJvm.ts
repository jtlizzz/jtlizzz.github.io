import type { PhrasingContent, Root, RootContent } from "mdast";
import type { Plugin } from "unified";

// MAT uses angle brackets for the JVM loader name. Markdown treats it as an HTML tag.
const remarkJvm: Plugin<[], Root> = () => {
	function visit(parent: { children: (RootContent | PhrasingContent)[] }) {
		parent.children.forEach((node, index) => {
			if (node.type === "html" && node.value === "<system class loader>") {
				parent.children[index] = { type: "text", value: node.value };
			} else if ("children" in node) {
				visit(node);
			}
		});
	}
	return visit;
};

export default remarkJvm;
